import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import './styles.css';
import { SoundEngine } from './audio/SoundEngine';
import { captureCanvasPhoto, FlightReplaySystem, VideoRecorder } from './camera/CameraTools';
import { CinematicCoach, CinematicLessonId } from './course/CinematicCoach';
import { CourseManager } from './course/CourseManager';
import {
  buildShareableCourseUrl,
  CustomCourseItem,
  CustomItemKind,
  decodeCustomCourse,
} from './course/CustomCourseBuilder';
import { GhostPacer } from './course/GhostPacer';
import { ControllerManager } from './input/ControllerManager';
import { DronePhysics } from './physics/DronePhysics';
import { DRONE_PROFILES } from './physics/DroneProfiles';
import { CameraMode, EnvironmentSettings, FlightMode, NdFilterType, ScenarioId } from './types';
import { CalibrationModal } from './ui/CalibrationModal';
import { CineAcademyModal } from './ui/CineAcademyModal';
import { HudController } from './ui/HudController';
import { DroneModel } from './world/DroneModel';
import { MovingVehicles, TrackableTarget } from './world/MovingVehicles';
import { ParticleEffects } from './world/ParticleEffects';
import { PeopleSystem } from './world/PeopleSystem';
import { BuiltScenario, SceneBuilder } from './world/SceneBuilder';
import {
  computeCameraExposure,
  ND_LABELS,
  RainSystem,
  SnowSystem,
  WEATHER_LABELS,
} from './world/WeatherAndOptics';

const ENV_STORAGE_KEY = 'dji_drone_sim_env_v8';

function loadEnvSettings(): EnvironmentSettings {
  const defaults: EnvironmentSettings = {
    droneProfile: 'avata',
    timeOfDay: 'golden',
    weather: 'partly_cloudy',
    ambientTempC: 21,
    ndFilter: 'nd8',
    windSpeed: 2.0,
    windDirectionDeg: 45,
    windGusts: true,
    fpvCameraTiltDeg: 20,
    batterySimulation: true,
    requireCscArm: true,
    showArtificialHorizon: true,
    showRuleOfThirds: true,
    showStickOverlay: true,
    showFlightTrail: false,
    showMiniMap: true,
    showHistogram: true,
    showZebras: true,
    soundEnabled: true,
    soundVolume: 0.65,
  };
  try {
    const raw = localStorage.getItem(ENV_STORAGE_KEY);
    if (raw) return { ...defaults, ...(JSON.parse(raw) as Partial<EnvironmentSettings>) };
  } catch {
    // Ignore
  }
  return defaults;
}

class DroneSimulatorApp {
  private readonly canvas: HTMLCanvasElement;
  private readonly renderer: THREE.WebGLRenderer;
  private readonly scene: THREE.Scene;
  private readonly camera: THREE.PerspectiveCamera;
  private readonly sceneBuilder: SceneBuilder;
  private readonly droneModel: DroneModel;
  private readonly particles: ParticleEffects;
  private readonly people: PeopleSystem;
  private readonly vehicles: MovingVehicles;
  private readonly ghost: GhostPacer;
  private readonly replay: FlightReplaySystem;
  private readonly videoRecorder: VideoRecorder;
  private readonly rain: RainSystem;
  private readonly snow: SnowSystem;
  private readonly physics: DronePhysics;
  private readonly controller: ControllerManager;
  private readonly course: CourseManager;
  private readonly cineCoach: CinematicCoach;
  private readonly sound: SoundEngine;
  private readonly hud: HudController;
  private readonly calModal: CalibrationModal;
  private readonly cineModal: CineAcademyModal;

  private env: EnvironmentSettings;
  private cameraMode: CameraMode = 'chase';
  private paused = false;
  private activeScenario!: BuiltScenario;
  private customItems: CustomCourseItem[] = [];
  private activeTrackTargetId: string | null = null;
  private pendingPhotoCapture = false;

  private chaseCamPos = new THREE.Vector3(0, 2.2, 4.0);
  private chaseLookTarget = new THREE.Vector3(0, 0.5, 0);
  private smoothYaw = 0;

  private lastTime = performance.now();
  private elapsedSec = 0;
  private wasPeopleTooClose = false;
  private wasPeopleWaving = false;

  private readonly tmpVec = new THREE.Vector3();
  private readonly tmpEuler = new THREE.Euler(0, 0, 0, 'YXZ');
  private readonly tmpQuat = new THREE.Quaternion();
  private readonly tmpTiltQuat = new THREE.Quaternion();
  private readonly tmpProj = new THREE.Vector3();

  constructor() {
    const canvas = document.getElementById('sim-canvas') as HTMLCanvasElement;
    this.canvas = canvas;
    const hudRoot = document.getElementById('hud-root') as HTMLElement;
    const modalRoot = document.getElementById('modal-root') as HTMLElement;

    this.env = loadEnvSettings();

    this.renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    this.renderer.setSize(window.innerWidth, window.innerHeight);
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.08;

    this.scene = new THREE.Scene();
    // Procedural PBR environment map for crisp metallic, glass & carbon reflections!
    const pmrem = new THREE.PMREMGenerator(this.renderer);
    this.scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
    this.scene.environmentIntensity = 0.68;
    pmrem.dispose();

    this.camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.08, 950);

    this.sceneBuilder = new SceneBuilder(this.scene, this.env.timeOfDay, this.env.weather);
    this.droneModel = new DroneModel(
      this.scene,
      this.sceneBuilder.getTextures().carbonMap,
      this.env.droneProfile
    );
    this.particles = new ParticleEffects(this.scene);
    this.people = new PeopleSystem(this.scene);
    this.vehicles = new MovingVehicles(this.scene);
    this.ghost = new GhostPacer(this.scene);
    this.replay = new FlightReplaySystem();
    this.videoRecorder = new VideoRecorder();
    this.rain = new RainSystem(this.scene);
    this.snow = new SnowSystem(this.scene);
    this.physics = new DronePhysics(undefined, this.env.droneProfile);
    this.controller = new ControllerManager();
    this.course = new CourseManager();
    this.cineCoach = new CinematicCoach(this.scene);
    this.sound = new SoundEngine();
    this.calModal = new CalibrationModal(modalRoot, this.controller);
    this.cineModal = new CineAcademyModal(modalRoot, {
      onSelectLesson: (id) => this.startCinematicLesson(id),
      onStopLesson: () => {
        this.cineCoach.stop();
        this.hud.showToast('FREE FLIGHT', 'Exited Cinematic Shot Coach');
      },
    });

    this.hud = new HudController(hudRoot, this.env, {
      onFlightMode: (mode) => this.setFlightMode(mode),
      onCameraMode: (cam) => this.setCameraMode(cam),
      onScenario: (sc) => this.loadScenario(sc),
      onToggleRTH: () => {
        const started = this.physics.toggleRTH();
        if (started) {
          this.hud.showToast('RETURN TO HOME', 'Climbing to safe altitude (26m)');
        }
      },
      onReset: () => this.resetDrone(),
      onArmMotors: () => {
        this.sound.unlock();
        if (this.physics.armMotors()) {
          this.sound.playArmChime();
          this.hud.showToast('MOTORS STARTED', 'Push Left Stick UP to take off & climb');
        }
      },
      onTurtleFlip: () => {
        if (this.physics.turtleFlip()) {
          this.hud.showToast('TURTLE MODE', 'Flipped upright — ready to fly!');
        }
      },
      onQuickFlip: () => {
        if (this.physics.triggerQuickTrick('frontflip')) {
          this.hud.showToast('360° FLIP!', 'Switch to ACRO (4) for free manual flips on sticks');
        } else {
          this.hud.showToast('CLIMB HIGHER TO FLIP', 'Climb above 2m (or switch to ACRO mode for free flips)');
        }
      },
      onDrift180: () => {
        if (this.physics.triggerQuickTrick('drift_180')) {
          this.hud.showToast('180° DRIFT!', 'Avata 2 Easy-ACRO drift · Fly past a subject & spin 180°');
        } else {
          this.hud.showToast('TAKE OFF TO DRIFT', 'Fly above 0.7m first, then press B or 180° Drift');
        }
      },
      onTogglePause: () => {
        this.paused = !this.paused;
      },
      onOpenCalibration: () => {
        if (this.cineModal.getIsOpen()) this.cineModal.close();
        this.calModal.open();
      },
      onOpenCineAcademy: () => {
        if (this.calModal.getIsOpen()) this.calModal.close();
        this.cineModal.open(this.cineCoach.getState());
      },
      onRestartCineLesson: () => {
        const active = this.cineCoach.getActiveLesson();
        if (active) this.startCinematicLesson(active.id);
      },
      onNextCineLesson: () => {
        const nextId = this.cineCoach.getNextLessonId();
        if (nextId) this.startCinematicLesson(nextId);
      },
      onExitCineLesson: () => {
        this.cineCoach.stop();
        this.hud.showToast('FREE FLIGHT', 'Exited Cinematic Shot Coach');
      },
      onBuilderPlace: (kind) => this.placeCustomCourseItem(kind),
      onBuilderUndo: () => this.undoCustomCourseItem(),
      onBuilderClear: () => this.clearCustomCourseItems(),
      onBuilderShare: () => this.copyCustomCourseShareUrl(),
      onToggleRecordVideo: () => {
        const res = this.videoRecorder.toggle(this.canvas);
        if (!res.supported) {
          this.hud.showToast('VIDEO REC UNAVAILABLE', 'Use Chrome or Edge to record .webm clips');
        } else if (res.started) {
          this.hud.showToast('● RECORDING STARTED', 'Click REC again to save .webm flight video');
        } else {
          this.hud.showToast('VIDEO SAVED (.webm)', 'Downloaded to your browser Downloads folder');
        }
      },
      onCapturePhoto: () => {
        this.sound.unlock();
        this.sound.playShutterClick();
        this.hud.triggerShutterFlash();
        this.pendingPhotoCapture = true;
        this.hud.showToast('PHOTO CAPTURED', 'Saved drone camera snapshot (.png)');
      },
      onToggleReplay: () => {
        if (this.replay.isActive()) {
          this.replay.stopReplay();
          this.hud.showToast('LIVE FLIGHT RESUMED', 'Exited Instant Replay');
        } else if (this.replay.startReplay()) {
          this.hud.showToast('INSTANT 30s REPLAY', 'Orbiting director camera · Toggle 0.5× for Slow-Mo');
        } else {
          this.hud.showToast('FLY FIRST TO REPLAY', 'Take off for a few seconds to record replay frames');
        }
      },
      onToggleReplaySlowMo: () => {
        const slow = this.replay.toggleSlowMo();
        this.hud.showToast(slow ? 'SLOW-MO 0.5×' : 'NORMAL SPEED 1.0×', 'Instant Replay speed updated');
      },
      onToggleActiveTrack: () => this.toggleActiveTrack(),
      onEnvChanged: (nextEnv) => {
        const todOrWeatherChanged =
          nextEnv.timeOfDay !== this.env.timeOfDay || nextEnv.weather !== this.env.weather;
        const weatherChanged = nextEnv.weather !== this.env.weather;
        const ndChanged = nextEnv.ndFilter !== this.env.ndFilter;
        const profileChanged = nextEnv.droneProfile !== this.env.droneProfile;
        this.env = nextEnv;
        if (todOrWeatherChanged) {
          this.sceneBuilder.setTimeOfDay(this.env.timeOfDay, this.env.weather);
        }
        if (weatherChanged) {
          // Bump wind naturally in rain, calm slightly in sunny weather if default
          const exp = computeCameraExposure(this.env.weather, this.env.ndFilter);
          this.hud.showToast(
            WEATHER_LABELS[this.env.weather],
            `Recommended filter: ${ND_LABELS[exp.recommendedNd]} · Current: ${exp.evLabel}`
          );
        } else if (ndChanged) {
          const exp = computeCameraExposure(this.env.weather, this.env.ndFilter);
          this.hud.showToast(
            `FILTER: ${exp.ndLabel}`,
            `${exp.evLabel} · Shutter ${exp.shutterLabel}`
          );
        }
        if (profileChanged) {
          this.physics.setProfile(this.env.droneProfile);
          this.droneModel.setProfile(this.env.droneProfile);
          const spec = DRONE_PROFILES[this.env.droneProfile];
          this.hud.showToast(spec.name, spec.summary);
        }
        try {
          localStorage.setItem(ENV_STORAGE_KEY, JSON.stringify(this.env));
        } catch {
          // Ignore
        }
      },
    });

    this.loadScenario('park');
    this.applyUrlParams();

    // Unlock Web Audio on first user gesture
    const unlockAudio = () => this.sound.unlock();
    window.addEventListener('pointerdown', unlockAudio, { once: true });
    window.addEventListener('keydown', unlockAudio, { once: true });
    window.addEventListener('resize', () => this.onResize());

    this.animate();
  }

  private applyUrlParams(): void {
    const q = new URLSearchParams(window.location.search);
    const weather = q.get('weather');
    if (
      weather === 'bright_sun' ||
      weather === 'partly_cloudy' ||
      weather === 'overcast' ||
      weather === 'rain' ||
      weather === 'snow'
    ) {
      this.env.weather = weather;
      const defaultTemps = { snow: -5, rain: 8, overcast: 14, partly_cloudy: 21, bright_sun: 36 };
      this.env.ambientTempC = defaultTemps[weather];
      this.sceneBuilder.setTimeOfDay(this.env.timeOfDay, weather);
    }

    const nd = q.get('nd');
    if (nd === 'none' || nd === 'nd8' || nd === 'nd16' || nd === 'nd32' || nd === 'nd64') {
      this.env.ndFilter = nd;
    }

    const scenario = q.get('scenario');
    if (
      scenario === 'park' ||
      scenario === 'racing' ||
      scenario === 'technical' ||
      scenario === 'bando' ||
      scenario === 'mountain' ||
      scenario === 'night_city' ||
      scenario === 'cinematic'
    ) {
      this.loadScenario(scenario);
    }

    const customEncoded = q.get('custom');
    if (customEncoded) {
      const decoded = decodeCustomCourse(customEncoded);
      if (decoded.length > 0) {
        this.customItems = decoded;
        this.rebuildActiveScenarioWithCustomItems(false);
        this.hud.showToast(
          `CUSTOM COURSE LOADED`,
          `${decoded.length} custom gates / rings / pads placed!`
        );
      }
    }

    const cine = q.get('cine');
    if (
      cine === 'dronie' ||
      cine === 'parallax_slide' ||
      cine === 'tilt_reveal' ||
      cine === 'orbit' ||
      cine === 'arch_crane'
    ) {
      this.startCinematicLesson(cine);
    }

    const cam = q.get('cam');
    if (cam === 'fpv' || cam === 'chase' || cam === 'los') {
      this.cameraMode = cam;
    }

    const profileParam = q.get('profile');
    if (
      profileParam === 'avata' ||
      profileParam === 'avata2' ||
      profileParam === 'neo' ||
      profileParam === 'mini4pro' ||
      profileParam === 'fpv5'
    ) {
      this.env.droneProfile = profileParam;
      this.physics.setProfile(profileParam);
      this.droneModel.setProfile(profileParam);
    }

    const alt = parseFloat(q.get('alt') ?? '');
    if (!Number.isNaN(alt) && alt > 0.5) {
      const z = parseFloat(q.get('z') ?? '0') || 0;
      const x = parseFloat(q.get('x') ?? '0') || 0;
      const yawDeg = parseFloat(q.get('yaw') ?? '0') || 0;
      this.physics.teleportToPose(
        new THREE.Vector3(x, alt, z),
        THREE.MathUtils.degToRad(yawDeg),
        -6
      );
      this.smoothYaw = THREE.MathUtils.degToRad(yawDeg);
      this.chaseCamPos.set(x, alt + 0.85, z + 2.15);
      this.chaseLookTarget.set(x, alt, z - 2);
    }
  }

  private onResize(): void {
    this.camera.aspect = window.innerWidth / window.innerHeight;
    this.camera.updateProjectionMatrix();
    this.renderer.setSize(window.innerWidth, window.innerHeight);
  }

  private loadScenario(scenario: ScenarioId, keepCineLesson = false): void {
    if (!keepCineLesson && this.cineCoach.isActive()) {
      this.cineCoach.stop();
    }
    this.customItems = [];
    this.activeTrackTargetId = null;
    this.replay.clear();
    this.activeScenario = this.sceneBuilder.buildScenario(scenario);
    this.people.populateForScenario(scenario);
    this.vehicles.populateForScenario(scenario);
    this.ghost.setScenario(scenario);
    this.course.configure(scenario, this.activeScenario.gates, this.activeScenario.pads);
    this.resetDrone();

    const names: Record<ScenarioId, string> = {
      park: 'Training Park & Precision Pads',
      racing: 'FPV Racing Circuit (10 Gates)',
      technical: 'Pro 3D Technical Course (16 Gates · Up/Down/Sideways)',
      bando: 'Indoor Bando Warehouse (8 Cinewhoop Gates)',
      mountain: 'Mountain Ridge & 70m Waterfall Dive',
      night_city: 'Night City Skyline (Neon Canyon)',
      cinematic: 'Cinematic Orbit & Obstacle Alley',
    };
    if (!keepCineLesson) {
      this.hud.showToast(names[scenario], 'Ready for takeoff');
    }
  }

  private placeCustomCourseItem(kind: CustomItemKind): void {
    const s = this.physics.state;
    this.tmpEuler.setFromQuaternion(s.quaternion, 'YXZ');
    const yPos = kind === 'p' ? Math.max(0.08, s.position.y - 0.14) : Math.max(2.6, s.position.y);
    const item: CustomCourseItem = {
      k: kind,
      x: s.position.x,
      y: yPos,
      z: s.position.z,
      ry: this.tmpEuler.y,
    };
    this.customItems.push(item);
    this.rebuildActiveScenarioWithCustomItems(false);

    const labels: Record<CustomItemKind, string> = {
      g: 'CUSTOM GATE PLACED',
      r: 'CUSTOM DIVE RING PLACED',
      p: 'CUSTOM HELIPAD PLACED',
    };
    this.hud.showToast(labels[kind], `${this.customItems.length} custom objects · Click Copy Share URL to share!`);
  }

  private undoCustomCourseItem(): void {
    if (this.customItems.length === 0) return;
    this.customItems.pop();
    this.rebuildActiveScenarioWithCustomItems(false);
    this.hud.showToast('UNDO', `${this.customItems.length} custom objects remaining`);
  }

  private clearCustomCourseItems(): void {
    if (this.customItems.length === 0) return;
    this.customItems = [];
    this.rebuildActiveScenarioWithCustomItems(false);
    this.hud.showToast('CLEARED', 'Removed all custom course objects');
  }

  private copyCustomCourseShareUrl(): void {
    const url = buildShareableCourseUrl(this.activeScenario.scenario, this.customItems);
    if (navigator.clipboard && navigator.clipboard.writeText) {
      void navigator.clipboard.writeText(url);
      this.hud.showToast('SHARE URL COPIED!', `${this.customItems.length} custom objects encoded in link`);
    } else {
      window.prompt('Copy your shareable course URL:', url);
    }
  }

  private rebuildActiveScenarioWithCustomItems(resetPose: boolean): void {
    const scenario = this.activeScenario.scenario;
    this.activeScenario = this.sceneBuilder.buildScenario(scenario);
    this.customItems.forEach((it, idx) => {
      if (it.k === 'p') {
        this.sceneBuilder.addCustomPad(
          `custom-pad-${idx}`,
          `Custom Pad #${idx + 1}`,
          new THREE.Vector3(it.x, it.y, it.z),
          this.activeScenario.pads,
          this.activeScenario.obstacles
        );
      } else {
        this.sceneBuilder.addCustomGate(
          this.activeScenario.gates.length,
          new THREE.Vector3(it.x, it.y, it.z),
          it.ry,
          it.k === 'r',
          this.activeScenario.gates,
          this.activeScenario.obstacles
        );
      }
    });
    this.course.configure(scenario, this.activeScenario.gates, this.activeScenario.pads);
    if (resetPose) this.resetDrone();
  }

  private startCinematicLesson(lessonId: CinematicLessonId): void {
    if (this.activeScenario.scenario !== 'cinematic') {
      this.loadScenario('cinematic', true);
    }
    const lesson = this.cineCoach.startLesson(lessonId);
    this.physics.setFlightMode('cine');
    this.physics.teleportToPose(lesson.startPosition, lesson.startYawRad, lesson.startGimbalDeg);
    this.droneModel.clearTrail();
    this.cameraMode = 'fpv';
    this.env.showRuleOfThirds = true;
    this.smoothYaw = lesson.startYawRad;
    this.hud.showToast(lesson.title, lesson.stickTip);
  }

  private setFlightMode(mode: FlightMode): void {
    this.physics.setFlightMode(mode, this.env.fpvCameraTiltDeg);
    // When switching to Acro, FPV camera feels most natural; allow user to override anytime
    if (mode === 'acro' && this.cameraMode === 'los') {
      this.cameraMode = 'fpv';
    }
    const labels: Record<FlightMode, [string, string]> = {
      cine: ['CINE MODE', 'Ultra-smooth stabilized camera flight · Max 6 m/s'],
      normal: ['NORMAL MODE', 'GPS hover hold & smooth braking · Max 15 m/s'],
      sport: ['SPORT MODE', 'High-speed stabilized flight · Max 27 m/s'],
      acro: ['ACRO / MANUAL MODE', 'Full 6-DOF FPV manual rate control · No self-leveling'],
    };
    this.hud.showToast(labels[mode][0], labels[mode][1]);
  }

  private setCameraMode(cam: CameraMode): void {
    this.cameraMode = cam;
    const labels: Record<CameraMode, string> = {
      fpv: 'FPV / Drone Camera View',
      chase: '3rd-Person Chase View',
      los: 'Line-of-Sight Ground Pilot View',
    };
    this.hud.showToast(labels[cam], 'Press C anytime to cycle views');
  }

  private cycleCameraMode(): void {
    const order: CameraMode[] = ['fpv', 'chase', 'los'];
    const next = order[(order.indexOf(this.cameraMode) + 1) % order.length];
    this.setCameraMode(next);
  }

  private toggleActiveTrack(): void {
    if (this.activeTrackTargetId) {
      this.activeTrackTargetId = null;
      this.hud.showToast('ACTIVETRACK OFF', 'Manual yaw & gimbal control restored');
      return;
    }
    const target = this.vehicles.getNearestTarget(this.physics.state.position);
    if (!target) {
      this.hud.showToast('NO MOVING VEHICLES HERE', 'Try Park, Mountain, Night City, or Cinematic map');
      return;
    }
    this.activeTrackTargetId = target.id;
    if (this.physics.state.flightMode === 'acro') {
      this.physics.setFlightMode('cine');
    }
    this.hud.showToast(
      `ACTIVETRACK LOCKED: ${target.label.toUpperCase()}`,
      'Auto-yaw & gimbal tracking active · Fly freely around subject!'
    );
  }

  private resolveActiveTrackTarget(): TrackableTarget | null {
    if (!this.activeTrackTargetId) return null;
    return (
      this.vehicles.getTrackableTargets().find((t) => t.id === this.activeTrackTargetId) ?? null
    );
  }

  private resetDrone(): void {
    this.replay.stopReplay();
    this.ghost.resetCurrentLap();
    const activeLesson = this.cineCoach.getActiveLesson();
    if (activeLesson) {
      const lesson = this.cineCoach.startLesson(activeLesson.id);
      this.physics.teleportToPose(lesson.startPosition, lesson.startYawRad, lesson.startGimbalDeg);
      this.droneModel.clearTrail();
      this.smoothYaw = lesson.startYawRad;
      return;
    }

    this.physics.reset(this.activeScenario.homePosition, true, !this.env.requireCscArm);
    this.controller.resetKeyboardThrottle();
    this.droneModel.clearTrail();
    this.particles.clear();
    this.course.resetRun();
    this.smoothYaw = 0;
    this.chaseCamPos.set(
      this.activeScenario.homePosition.x,
      this.activeScenario.homePosition.y + 1.8,
      this.activeScenario.homePosition.z + 3.8
    );
    this.chaseLookTarget.copy(this.physics.state.position);
  }

  private updateCamera(dt: number): void {
    const s = this.physics.state;

    if (this.cameraMode === 'fpv') {
      const speed = s.velocity.length();
      const speedFovBoost =
        s.flightMode === 'acro'
          ? Math.min(14, speed * 0.42)
          : s.flightMode === 'sport'
            ? Math.min(7, speed * 0.22)
            : 0;
      const targetFov = (s.flightMode === 'acro' ? 94 : 76) + speedFovBoost;
      if (Math.abs(this.camera.fov - targetFov) > 0.15) {
        this.camera.fov = THREE.MathUtils.lerp(this.camera.fov, targetFov, Math.min(1, dt * 7));
        this.camera.updateProjectionMatrix();
      }

      // Mount camera at front nose/gimbal
      this.tmpVec.set(0, 0.01, -0.18).applyQuaternion(s.quaternion);
      this.camera.position.copy(s.position).add(this.tmpVec);

      if (s.flightMode === 'acro' || s.crashed || this.physics.isPerformingTrick()) {
        // Rigidly mounted FPV goggles camera with configured uptilt + realistic propwash micro-shake
        const shakeAmt =
          s.flightMode === 'acro' && !s.grounded
            ? this.physics.propwashIntensity * 0.014 + Math.min(0.005, speed * 0.00015)
            : 0;
        const shakePitch = shakeAmt * Math.sin(this.elapsedSec * 53);
        const shakeRoll = shakeAmt * Math.cos(this.elapsedSec * 47);
        this.tmpTiltQuat.setFromEuler(
          new THREE.Euler(
            THREE.MathUtils.degToRad(
              s.crashed || this.physics.isPerformingTrick() ? 0 : s.gimbalPitchDeg
            ) + shakePitch,
            0,
            shakeRoll,
            'YXZ'
          )
        );
        this.camera.quaternion.copy(s.quaternion).multiply(this.tmpTiltQuat);
      } else {
        // 3-axis stabilized DJI camera gimbal (horizon-locked, smooth yaw + gimbal pitch!)
        this.tmpEuler.setFromQuaternion(s.quaternion, 'YXZ');
        const gimbalPitchRad = THREE.MathUtils.degToRad(s.gimbalPitchDeg);
        this.tmpQuat.setFromEuler(new THREE.Euler(gimbalPitchRad, this.tmpEuler.y, 0, 'YXZ'));
        this.camera.quaternion.slerp(this.tmpQuat, 1 - Math.exp(-dt * 24));
      }
    } else if (this.cameraMode === 'chase') {
      const targetFov = 72;
      if (Math.abs(this.camera.fov - targetFov) > 0.2) {
        this.camera.fov = THREE.MathUtils.lerp(this.camera.fov, targetFov, Math.min(1, dt * 8));
        this.camera.updateProjectionMatrix();
      }

      // Follow behind horizontal heading smoothly — hold heading steady while flipping/inverted!
      const droneUp = new THREE.Vector3(0, 1, 0).applyQuaternion(s.quaternion);
      this.tmpVec.set(0, 0, -1).applyQuaternion(s.quaternion);
      const horizLen = Math.hypot(this.tmpVec.x, this.tmpVec.z);
      if (droneUp.y > 0.35 && horizLen > 0.45) {
        const heading = Math.atan2(-this.tmpVec.x, -this.tmpVec.z);
        const diff = Math.atan2(Math.sin(heading - this.smoothYaw), Math.cos(heading - this.smoothYaw));
        this.smoothYaw += diff * (1 - Math.exp(-dt * 7.5));
      }

      const backDist = s.flightMode === 'acro' ? 1.85 : 2.15;
      const desiredCamPos = new THREE.Vector3(
        s.position.x + Math.sin(this.smoothYaw) * backDist,
        Math.max(0.4, s.position.y + 0.85),
        s.position.z + Math.cos(this.smoothYaw) * backDist
      );
      this.chaseCamPos.lerp(desiredCamPos, 1 - Math.exp(-dt * 9.5));
      this.camera.position.copy(this.chaseCamPos);

      const lookAhead = new THREE.Vector3(
        s.position.x - Math.sin(this.smoothYaw) * 2.5,
        s.position.y + 0.15,
        s.position.z - Math.cos(this.smoothYaw) * 2.5
      );
      this.chaseLookTarget.lerp(lookAhead, 1 - Math.exp(-dt * 12));
      this.camera.lookAt(this.chaseLookTarget);
    } else {
      // LOS (Line-of-Sight) Ground Pilot standing 7.5m behind Home Pad
      const pilotPos = new THREE.Vector3(
        this.activeScenario.homePosition.x,
        1.75,
        this.activeScenario.homePosition.z + 7.5
      );
      this.camera.position.copy(pilotPos);
      this.camera.lookAt(s.position);

      // Gentle optical zoom when drone flies far away so LOS remains visible
      const dist = pilotPos.distanceTo(s.position);
      const targetFov = THREE.MathUtils.clamp(68 - (dist - 15) * 0.42, 26, 68);
      this.camera.fov = THREE.MathUtils.lerp(this.camera.fov, targetFov, Math.min(1, dt * 6));
      this.camera.updateProjectionMatrix();
    }
  }

  private computeCineSubjectScreenPos(): { x: number; y: number; visible: boolean } | null {
    const lesson = this.cineCoach.getActiveLesson();
    if (!lesson) return null;
    this.tmpProj.copy(lesson.subjectPosition).project(this.camera);
    if (this.tmpProj.z >= 1.0) return { x: 0, y: 0, visible: false };
    const x = (this.tmpProj.x * 0.5 + 0.5) * window.innerWidth;
    const y = (-this.tmpProj.y * 0.5 + 0.5) * window.innerHeight;
    const visible = x >= 0 && x <= window.innerWidth && y >= 0 && y <= window.innerHeight;
    return { x, y, visible };
  }

  private computeGateWaypoint(): {
    x: number;
    y: number;
    visible: boolean;
    distance: number;
    label: string;
  } | null {
    const gate = this.course.getActiveGate();
    if (!gate) return null;

    const dist = this.physics.state.position.distanceTo(gate.position);
    this.tmpProj.copy(gate.position);
    const isHoriz = Math.abs(gate.pitchX ?? 0) > 0.7;
    if (!isHoriz) {
      this.tmpProj.y += gate.height * 0.5 + 1.2;
    }
    this.tmpProj.project(this.camera);

    const inFront = this.tmpProj.z < 1.0;
    const w = window.innerWidth;
    const h = window.innerHeight;
    let sx = (this.tmpProj.x * 0.5 + 0.5) * w;
    let sy = (-this.tmpProj.y * 0.5 + 0.5) * h;

    if (!inFront) {
      sx = w - sx;
      sy = h - 70;
    }

    const pad = 42;
    sx = THREE.MathUtils.clamp(sx, pad, w - pad);
    sy = THREE.MathUtils.clamp(sy, 78, h - 108);

    const tagText = gate.tag ? ` ${gate.tag}` : '';
    return {
      x: sx,
      y: sy,
      visible: true,
      distance: dist,
      label: `G${gate.id + 1}${tagText}`,
    };
  }

  private animate = (): void => {
    requestAnimationFrame(this.animate);

    const now = performance.now();
    const dt = Math.min((now - this.lastTime) / 1000, 0.05);
    this.lastTime = now;

    // Poll controller / keyboard every frame
    const { input, actions, gamepad } = this.controller.poll(dt, this.physics.state.flightMode);

    // Unlock audio when a DJI controller stick moves
    if (gamepad.connected && Math.abs(input.throttleRaw) > 0.2) {
      this.sound.unlock();
    }

    // Update live calibration modal if open
    if (this.calModal.getIsOpen()) {
      this.calModal.updateLive(gamepad);
    }

    // Handle discrete actions
    if (actions.pause) this.paused = !this.paused;
    if (actions.reset) this.resetDrone();
    if (actions.armToggle && !this.physics.state.armed && !this.physics.state.crashed) {
      this.sound.unlock();
      if (this.physics.armMotors()) {
        this.sound.playArmChime();
        this.hud.showToast('MOTORS STARTED', 'Push Left Stick UP to take off & climb');
      }
    }
    if (actions.turtleFlip && this.physics.turtleFlip()) {
      this.hud.showToast('TURTLE MODE', 'Flipped upright — ready to fly!');
    }
    if (actions.quickFlip) {
      if (this.physics.triggerQuickTrick(actions.quickFlip)) {
        const names = {
          frontflip: 'FRONTFLIP!',
          backflip: 'BACKFLIP!',
          roll_left: 'BARREL ROLL LEFT!',
          roll_right: 'BARREL ROLL!',
          drift_180: '180° DRIFT!',
        };
        const sub =
          actions.quickFlip === 'drift_180'
            ? 'Avata 2 Easy-ACRO drift · Gliding 180° past subject'
            : 'Use ACRO (4) for free manual stick flips';
        this.hud.showToast(names[actions.quickFlip], sub);
      } else {
        this.hud.showToast(
          actions.quickFlip === 'drift_180' ? 'TAKE OFF TO DRIFT' : 'CLIMB ABOVE 2m TO FLIP',
          'Need altitude clearance first'
        );
      }
    }
    if (actions.rth) {
      const started = this.physics.toggleRTH();
      if (started) {
        this.hud.showToast('RETURN TO HOME ACTIVE', 'Ascending to 26m and flying back to Home Pad');
      } else if (this.physics.state.grounded && this.physics.state.position.distanceTo(this.physics.state.homePosition) < 2.5) {
        this.hud.showToast('ALREADY AT HOME PAD', 'Take off & fly away from pad to engage RTH');
      } else {
        this.hud.showToast('RTH CANCELLED', 'Manual pilot control resumed');
      }
    }
    if (actions.rthShortTap) {
      this.hud.showToast('EMERGENCY BRAKE / HOVER', 'Hold RTH button (~0.6s) to Return to Home');
    }
    if (actions.cameraToggle) this.cycleCameraMode();
    if (actions.gimbalSnap) {
      const deg = this.physics.snapGimbalAngle();
      this.hud.showToast(`CAMERA ANGLE ${deg > 0 ? '+' : ''}${deg}°`, 'Scroll Gimbal Dial or Q/E for fine tilt');
    }
    if (actions.cycleNdFilter) {
      const order: NdFilterType[] = ['none', 'nd8', 'nd16', 'nd32', 'nd64'];
      this.env.ndFilter = order[(order.indexOf(this.env.ndFilter) + 1) % order.length];
      const exp = computeCameraExposure(this.env.weather, this.env.ndFilter);
      this.hud.showToast(`FILTER: ${exp.ndLabel}`, `${exp.evLabel} · Shutter ${exp.shutterLabel}`);
    }
    if (actions.modeSelect) this.setFlightMode(actions.modeSelect);

    // Step physics & course when active (pause simulation during modals or Instant Replay)
    const inReplay = this.replay.isActive();
    const simRunning =
      !this.paused && !inReplay && !this.calModal.getIsOpen() && !this.cineModal.getIsOpen();

    if (simRunning) {
      this.elapsedSec += dt;
      this.vehicles.update(dt, this.elapsedSec);

      // DJI ActiveTrack auto-yaw & gimbal lock onto selected moving car or speedboat!
      const trackTarget = this.resolveActiveTrackTarget();
      if (trackTarget) {
        this.physics.aimGimbalAndYawAt(trackTarget.position, dt);
      }

      const stepRes = this.physics.step(
        dt,
        input,
        this.env,
        this.controller.getConfig().acroRates,
        this.activeScenario.obstacles,
        actions.brakePressed
      );

      this.replay.recordFrame(dt, this.physics.state);

      if (stepRes.justArmed) {
        this.sound.unlock();
        this.sound.playArmChime();
        this.hud.showToast('ROTORS ACTIVE', 'Push Left Stick UP to take off & climb');
      }
      if (stepRes.justDisarmed) {
        this.sound.playDisarmChime();
        this.hud.showToast('MOTORS STOPPED', 'Hold sticks DOWN & IN (↘ ↙) to restart');
      }
      if (stepRes.justCrashed) {
        this.sound.playCrash();
        this.particles.emitCrashBurst(this.physics.state.position);
      }

      const courseEvents = this.course.update(
        dt,
        this.physics.state.position,
        stepRes.justLanded,
        stepRes.landingVerticalSpeed
      );
      for (const ev of courseEvents) {
        this.hud.showToast(ev.title, ev.subtitle);
        if (ev.type === 'gate_passed') this.sound.playGateChime(ev.gateIndex ?? 1);
        else if (ev.type === 'lap_complete') {
          this.sound.playLapFanfare();
          const lapTime = ev.lapTimeSec ?? this.course.getStatus().bestLapTimeSec;
          const bestSaved = lapTime !== null ? this.ghost.onLapComplete(lapTime) : false;
          if (bestSaved) {
            this.hud.showToast('NEW GHOST SAVED!', 'Your 3D Best-Lap Ghost Drone will pace your next run');
          }
        } else if (ev.type === 'landing_scored') this.sound.playLandingSuccess(ev.score ?? 80);
      }
    }

    const courseStatus = this.course.getStatus();

    // Update 3D Ghost Pacer Drone
    const ghostRes = this.ghost.update(
      simRunning ? dt : 0,
      courseStatus.raceRunning,
      courseStatus.currentLapTimeSec,
      this.physics.state.position,
      this.physics.state.quaternion
    );

    // Update 3D drone model (from live physics OR from Instant 30s Replay buffer!)
    if (inReplay) {
      const sample = this.replay.sampleAndAdvance(dt);
      if (sample) {
        const replayState = {
          ...this.physics.state,
          position: sample.pos,
          quaternion: sample.quat,
          gimbalPitchDeg: sample.gimbalPitchDeg,
          motorRpms: sample.motorRpms,
        };
        this.droneModel.update(replayState, dt, true, true);
        // Smooth orbiting director camera around replayed drone!
        const angle = this.elapsedSec * 0.55;
        this.elapsedSec += dt;
        this.camera.position.set(
          sample.pos.x + Math.sin(angle) * 3.4,
          Math.max(0.6, sample.pos.y + 1.3),
          sample.pos.z + Math.cos(angle) * 3.4
        );
        this.camera.lookAt(sample.pos);
      }
    } else {
      this.droneModel.update(
        this.physics.state,
        simRunning ? dt : 0,
        this.env.showFlightTrail,
        this.cameraMode !== 'fpv'
      );
      this.updateCamera(dt);
    }

    this.sceneBuilder.updateVisuals(
      simRunning ? dt : 0,
      this.elapsedSec,
      courseStatus.activeGateIndex,
      this.physics.state.windVector
    );
    this.particles.update(simRunning ? dt : 0, this.physics.state);
    const peopleStatus = this.people.update(
      simRunning ? dt : 0,
      this.physics.state.position,
      this.physics.state.grounded
    );

    if (simRunning && !this.physics.state.crashed) {
      if (peopleStatus.hitPerson) {
        this.physics.forceCrash('Safety violation: Contact with pedestrian!');
        this.sound.playCrash();
        this.particles.emitCrashBurst(this.physics.state.position);
      } else if (peopleStatus.tooClose && !this.wasPeopleTooClose) {
        this.hud.showToast('⚠ SAFETY ALERT', 'Too close! Pedestrians are ducking & moving away');
      } else if (peopleStatus.wavingCount > 0 && !peopleStatus.tooClose && !this.wasPeopleWaving) {
        this.hud.showToast('👋 SUBJECT WAVING!', 'Great safe filming distance (4–12m)');
      }
      this.wasPeopleTooClose = peopleStatus.tooClose;
      this.wasPeopleWaving = peopleStatus.wavingCount > 0;
    }

    // Optical ND Filter & Weather exposure simulation
    const exposure = computeCameraExposure(this.env.weather, this.env.ndFilter);
    this.renderer.toneMappingExposure = exposure.toneMappingExposure;
    this.canvas.style.filter = exposure.cssFilter;
    this.rain.update(
      simRunning ? dt : 0,
      this.env.weather === 'rain',
      this.camera.position,
      this.physics.state.windVector
    );
    this.snow.update(
      simRunning ? dt : 0,
      this.elapsedSec,
      this.env.weather === 'snow',
      this.camera.position,
      this.physics.state.windVector
    );

    // Update Cinematic Shot Coach after camera orientation is computed
    const cineUpdate = simRunning
      ? this.cineCoach.update(dt, this.elapsedSec, this.physics.state, this.camera.quaternion, input)
      : { justCompleted: false, state: this.cineCoach.getState() };
    if (cineUpdate.justCompleted) {
      this.sound.playLapFanfare();
    }

    this.sound.update(
      this.physics.state,
      this.env,
      dt,
      !simRunning,
      this.physics.propwashIntensity
    );

    // Project ActiveTrack bounding box to screen coordinates
    const lockedTarget = this.resolveActiveTrackTarget();
    let activeTrackHud: {
      active: boolean;
      x: number;
      y: number;
      visible: boolean;
      label: string;
      distanceM: number;
    } | null = null;
    if (lockedTarget) {
      this.tmpProj.copy(lockedTarget.position).project(this.camera);
      const sx = (this.tmpProj.x * 0.5 + 0.5) * window.innerWidth;
      const sy = (-this.tmpProj.y * 0.5 + 0.5) * window.innerHeight;
      activeTrackHud = {
        active: true,
        x: sx,
        y: sy,
        visible: this.tmpProj.z < 1.0 && sx > 0 && sx < window.innerWidth && sy > 0 && sy < window.innerHeight,
        label: lockedTarget.label,
        distanceM: this.physics.state.position.distanceTo(lockedTarget.position),
      };
    }

    this.renderer.render(this.scene, this.camera);

    // Capture crisp photo right after WebGL render if requested
    if (this.pendingPhotoCapture) {
      this.pendingPhotoCapture = false;
      captureCanvasPhoto(this.canvas);
    }

    this.hud.update({
      state: this.physics.state,
      cameraMode: this.cameraMode,
      input,
      gamepad,
      stickMode: this.controller.getConfig().stickMode,
      course: courseStatus,
      env: this.env,
      paused: this.paused,
      activeGateScreenPos: this.cineCoach.isActive() ? null : this.computeGateWaypoint(),
      cineCoach: cineUpdate.state,
      cineSubjectScreenPos: this.computeCineSubjectScreenPos(),
      propwashIntensity: this.physics.propwashIntensity,
      armHoldProgress: this.physics.armHoldProgress,
      exposure,
      peopleTooClose: peopleStatus.tooClose,
      peopleWaving: peopleStatus.wavingCount > 0,
      gates: this.activeScenario.gates,
      pads: this.activeScenario.pads,
      peopleMarkers: this.people.getPeopleMarkers(),
      vehicleMarkers: this.vehicles.getRadarMarkers(),
      customItemCount: this.customItems.length,
      isRecordingVideo: this.videoRecorder.isRecording(),
      recordElapsedSec: this.videoRecorder.getElapsedSec(),
      replay: this.replay.getStatus(),
      ghostActive: ghostRes.ghostActive,
      ghostDistanceM: ghostRes.distanceDeltaM,
      activeTrack: activeTrackHud,
      sourceCanvas: this.canvas,
      dt,
    });
  };
}

new DroneSimulatorApp();
