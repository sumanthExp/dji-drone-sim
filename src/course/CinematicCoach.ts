import * as THREE from 'three';
import { ControlInput, DroneState } from '../types';

export type CinematicLessonId =
  | 'orbit'
  | 'dronie'
  | 'tilt_reveal'
  | 'arch_crane'
  | 'parallax_slide';

export interface CinematicLessonDef {
  id: CinematicLessonId;
  title: string;
  difficulty: 'Beginner' | 'Intermediate' | 'Pro';
  summary: string;
  stickTip: string;
  startPosition: THREE.Vector3;
  startYawRad: number;
  startGimbalDeg: number;
  subjectPosition: THREE.Vector3;
  waypoints: THREE.Vector3[];
  isOrbit?: boolean;
  orbitRadius?: number;
  orbitCenter?: THREE.Vector3;
  orbitAltitude?: number;
  gimbalTargetStartDeg?: number;
  gimbalTargetEndDeg?: number;
  corridorToleranceM: number;
}

export interface CinematicCoachState {
  active: boolean;
  lesson: CinematicLessonDef | null;
  progress: number; // 0..1
  framingScore: number; // 0..100
  smoothnessScore: number; // 0..100
  pathScore: number; // 0..100
  overallScore: number; // 0..100
  framingQuality: 'great' | 'ok' | 'off';
  liveTip: string;
  completed: boolean;
  grade: 'S' | 'A' | 'B' | 'C' | null;
  bestGrades: Partial<Record<CinematicLessonId, { grade: 'S' | 'A' | 'B' | 'C'; score: number }>>;
}

export const CINEMATIC_LESSONS: CinematicLessonDef[] = [
  {
    id: 'dronie',
    title: '1. Dronie Pull-Back Reveal',
    difficulty: 'Beginner',
    summary: 'Start near the Lighthouse and glide smoothly backward & upward to reveal the wide landscape.',
    stickTip: 'Left Stick slightly UP (climb) + Right Stick smoothly BACK (pull away). Keep Lighthouse centered!',
    startPosition: new THREE.Vector3(0, 14, -30),
    startYawRad: 0,
    startGimbalDeg: -5,
    subjectPosition: new THREE.Vector3(0, 22, -48),
    waypoints: [
      new THREE.Vector3(0, 14, -30),
      new THREE.Vector3(0, 20, -18),
      new THREE.Vector3(0, 27, -6),
      new THREE.Vector3(0, 34, 8),
    ],
    corridorToleranceM: 6.5,
  },
  {
    id: 'parallax_slide',
    title: '2. Lateral Parallax Slide',
    difficulty: 'Beginner',
    summary: 'Execute a silky sideways truck shot past the bridge arches while keeping the Lighthouse framed.',
    stickTip: 'Hold steady gentle Right Stick RIGHT (Roll) at constant altitude. Avoid jerky pitch or throttle!',
    startPosition: new THREE.Vector3(-28, 12, -16),
    startYawRad: 0,
    startGimbalDeg: -6,
    subjectPosition: new THREE.Vector3(0, 16, -48),
    waypoints: [
      new THREE.Vector3(-28, 12, -16),
      new THREE.Vector3(-10, 12, -16),
      new THREE.Vector3(10, 12, -16),
      new THREE.Vector3(28, 12, -16),
    ],
    corridorToleranceM: 5.5,
  },
  {
    id: 'tilt_reveal',
    title: '3. Top-Down Gimbal Reveal',
    difficulty: 'Intermediate',
    summary: 'Fly steadily forward at altitude while slowly tilting the camera gimbal from straight down (-80°) up to the horizon (0°).',
    stickTip: 'Push Right Stick gently FORWARD + slowly scroll Gimbal Dial UP (or hold E) from -80° to 0°.',
    startPosition: new THREE.Vector3(0, 26, -6),
    startYawRad: 0,
    startGimbalDeg: -80,
    subjectPosition: new THREE.Vector3(0, 24, -48),
    waypoints: [
      new THREE.Vector3(0, 26, -6),
      new THREE.Vector3(0, 26, -24),
      new THREE.Vector3(0, 26, -42),
      new THREE.Vector3(0, 26, -62),
    ],
    gimbalTargetStartDeg: -80,
    gimbalTargetEndDeg: 0,
    corridorToleranceM: 6.0,
  },
  {
    id: 'orbit',
    title: '4. 360° Lighthouse Orbit (POI)',
    difficulty: 'Intermediate',
    summary: 'Master the #1 DJI cinematic skill: fly a smooth 360° circle around the Lighthouse while keeping it dead-center.',
    stickTip: 'Roll RIGHT + counter Yaw LEFT simultaneously (or Roll LEFT + Yaw RIGHT). Feather both sticks smoothly!',
    startPosition: new THREE.Vector3(0, 17, -26),
    startYawRad: 0,
    startGimbalDeg: -10,
    subjectPosition: new THREE.Vector3(0, 20, -48),
    waypoints: [],
    isOrbit: true,
    orbitCenter: new THREE.Vector3(0, 17, -48),
    orbitRadius: 22,
    orbitAltitude: 17,
    corridorToleranceM: 6.5,
  },
  {
    id: 'arch_crane',
    title: '5. Arch Thread & Crane Rise',
    difficulty: 'Pro',
    summary: 'Glide low underneath the West Bridge Arch, then rise smoothly like a cinema crane while framing the Lighthouse.',
    stickTip: 'Thread straight under the arch (4.5m alt), then smoothly climb + Yaw RIGHT to reveal the Lighthouse.',
    startPosition: new THREE.Vector3(-34, 4.5, -10),
    startYawRad: 0,
    startGimbalDeg: 0,
    subjectPosition: new THREE.Vector3(0, 22, -48),
    waypoints: [
      new THREE.Vector3(-34, 4.5, -10),
      new THREE.Vector3(-34, 4.5, -28),
      new THREE.Vector3(-30, 9.0, -46),
      new THREE.Vector3(-20, 19.0, -54),
      new THREE.Vector3(-12, 26.0, -56),
    ],
    corridorToleranceM: 5.5,
  },
];

const BEST_STORAGE_KEY = 'dji_drone_sim_cine_grades_v1';

export class CinematicCoach {
  private readonly guideGroup = new THREE.Group();
  private pathCurve: THREE.CatmullRomCurve3 | null = null;
  private paceOrb: THREE.Mesh | null = null;
  private subjectRing: THREE.Mesh | null = null;

  private activeLesson: CinematicLessonDef | null = null;
  private progress = 0;
  private completed = false;
  private grade: 'S' | 'A' | 'B' | 'C' | null = null;
  private bestGrades: Partial<Record<CinematicLessonId, { grade: 'S' | 'A' | 'B' | 'C'; score: number }>> = {};

  // Orbit tracking state
  private orbitPrevAngle: number | null = null;
  private orbitAccumulatedRad = 0;

  // Running quality accumulators
  private sampleTime = 0;
  private framingWeightedSum = 0;
  private pathWeightedSum = 0;
  private smoothnessPenalty = 0;
  private prevInputVec = new THREE.Vector4();
  private hasPrevInput = false;
  private currentFramingQuality: 'great' | 'ok' | 'off' = 'great';
  private liveTip = '';

  private readonly tmpCamFwd = new THREE.Vector3();
  private readonly tmpToSubject = new THREE.Vector3();

  constructor(scene: THREE.Scene) {
    scene.add(this.guideGroup);
    this.loadBestGrades();
  }

  private loadBestGrades(): void {
    try {
      const raw = localStorage.getItem(BEST_STORAGE_KEY);
      if (raw) {
        this.bestGrades = JSON.parse(raw);
      }
    } catch {
      // Ignore
    }
  }

  private saveBestGrades(): void {
    try {
      localStorage.setItem(BEST_STORAGE_KEY, JSON.stringify(this.bestGrades));
    } catch {
      // Ignore
    }
  }

  public isActive(): boolean {
    return this.activeLesson !== null;
  }

  public getActiveLesson(): CinematicLessonDef | null {
    return this.activeLesson;
  }

  public getNextLessonId(): CinematicLessonId | null {
    if (!this.activeLesson) return CINEMATIC_LESSONS[0].id;
    const idx = CINEMATIC_LESSONS.findIndex((l) => l.id === this.activeLesson!.id);
    if (idx < 0) return CINEMATIC_LESSONS[0].id;
    return CINEMATIC_LESSONS[(idx + 1) % CINEMATIC_LESSONS.length].id;
  }

  public startLesson(lessonId: CinematicLessonId): CinematicLessonDef {
    const lesson = CINEMATIC_LESSONS.find((l) => l.id === lessonId) ?? CINEMATIC_LESSONS[0];
    this.activeLesson = lesson;
    this.progress = 0;
    this.completed = false;
    this.grade = null;
    this.orbitPrevAngle = null;
    this.orbitAccumulatedRad = 0;
    this.sampleTime = 0;
    this.framingWeightedSum = 0;
    this.pathWeightedSum = 0;
    this.smoothnessPenalty = 0;
    this.hasPrevInput = false;
    this.currentFramingQuality = 'great';
    this.liveTip = lesson.stickTip;

    this.buildVisualGuides(lesson);
    return lesson;
  }

  public stop(): void {
    this.activeLesson = null;
    this.completed = false;
    this.clearVisualGuides();
  }

  private clearVisualGuides(): void {
    while (this.guideGroup.children.length > 0) {
      this.guideGroup.remove(this.guideGroup.children[0]);
    }
    this.pathCurve = null;
    this.paceOrb = null;
    this.subjectRing = null;
  }

  private buildVisualGuides(lesson: CinematicLessonDef): void {
    this.clearVisualGuides();

    let points: THREE.Vector3[];
    let closed = false;

    if (lesson.isOrbit && lesson.orbitCenter && lesson.orbitRadius) {
      points = [];
      const segments = 32;
      for (let i = 0; i < segments; i++) {
        // Start at +Z from center (angle = 0 at (0, alt, centerZ + radius))
        const a = (i / segments) * Math.PI * 2;
        points.push(
          new THREE.Vector3(
            lesson.orbitCenter.x + Math.sin(a) * lesson.orbitRadius,
            lesson.orbitAltitude ?? lesson.orbitCenter.y,
            lesson.orbitCenter.z + Math.cos(a) * lesson.orbitRadius
          )
        );
      }
      closed = true;
    } else {
      points = lesson.waypoints.map((p) => p.clone());
    }

    this.pathCurve = new THREE.CatmullRomCurve3(points, closed, 'catmullrom', 0.4);

    // Glowing translucent flight rail tube
    const tubeGeo = new THREE.TubeGeometry(this.pathCurve, 80, 0.22, 8, closed);
    const tubeMat = new THREE.MeshBasicMaterial({
      color: 0x38bdf8,
      transparent: true,
      opacity: 0.48,
    });
    this.guideGroup.add(new THREE.Mesh(tubeGeo, tubeMat));

    // Waypoint rings along the flight rail
    const ringCount = closed ? 12 : 6;
    const ringGeo = new THREE.TorusGeometry(1.5, 0.08, 8, 24);
    const ringMat = new THREE.MeshBasicMaterial({
      color: 0x67e8f9,
      transparent: true,
      opacity: 0.42,
    });
    for (let i = 1; i <= ringCount; i++) {
      const u = closed ? i / ringCount : i / ringCount;
      const pt = this.pathCurve.getPointAt(Math.min(0.999, u));
      const tan = this.pathCurve.getTangentAt(Math.min(0.999, u));
      const ring = new THREE.Mesh(ringGeo, ringMat);
      ring.position.copy(pt);
      ring.lookAt(pt.clone().add(tan));
      this.guideGroup.add(ring);
    }

    // Animated golden pace target orb gliding ahead along the rail
    this.paceOrb = new THREE.Mesh(
      new THREE.SphereGeometry(0.65, 16, 16),
      new THREE.MeshBasicMaterial({
        color: 0xfbbf24,
        transparent: true,
        opacity: 0.85,
      })
    );
    this.paceOrb.position.copy(this.pathCurve.getPointAt(0.05));
    this.guideGroup.add(this.paceOrb);

    // Subject focal highlight ring (horizontal halo around the Lighthouse/target)
    this.subjectRing = new THREE.Mesh(
      new THREE.TorusGeometry(4.6, 0.14, 10, 36),
      new THREE.MeshBasicMaterial({
        color: 0xf59e0b,
        transparent: true,
        opacity: 0.72,
      })
    );
    this.subjectRing.rotation.x = Math.PI / 2;
    this.subjectRing.position.copy(lesson.subjectPosition);
    this.guideGroup.add(this.subjectRing);
  }

  public update(
    dt: number,
    timeSec: number,
    state: DroneState,
    cameraQuaternion: THREE.Quaternion,
    input: ControlInput
  ): { justCompleted: boolean; state: CinematicCoachState } {
    if (!this.activeLesson || !this.pathCurve) {
      return { justCompleted: false, state: this.getState() };
    }

    const lesson = this.activeLesson;

    // Pulse visual guides
    if (this.subjectRing) {
      const pulse = 1 + 0.06 * Math.sin(timeSec * 3.5);
      this.subjectRing.scale.set(pulse, pulse, 1);
    }

    if (this.completed || state.crashed) {
      if (state.crashed) {
        this.liveTip = 'Crashed! Press R or Restart Shot to try again.';
      }
      return { justCompleted: false, state: this.getState() };
    }

    // 1. Progress & Path Distance
    let distFromPath = 0;
    let targetProgress = this.progress;

    if (lesson.isOrbit && lesson.orbitCenter && lesson.orbitRadius) {
      const dx = state.position.x - lesson.orbitCenter.x;
      const dz = state.position.z - lesson.orbitCenter.z;
      const angle = Math.atan2(dx, dz);
      if (this.orbitPrevAngle !== null) {
        const delta = Math.atan2(
          Math.sin(angle - this.orbitPrevAngle),
          Math.cos(angle - this.orbitPrevAngle)
        );
        // Accept clockwise OR counter-clockwise smooth orbit!
        this.orbitAccumulatedRad += delta;
      }
      this.orbitPrevAngle = angle;

      targetProgress = THREE.MathUtils.clamp(Math.abs(this.orbitAccumulatedRad) / (Math.PI * 2), 0, 1);
      this.progress = Math.max(this.progress, targetProgress);

      const radialErr = Math.abs(Math.hypot(dx, dz) - lesson.orbitRadius);
      const altErr = Math.abs(state.position.y - (lesson.orbitAltitude ?? lesson.orbitCenter.y));
      distFromPath = Math.hypot(radialErr, altErr);
    } else {
      // Find closest sample along Catmull-Rom curve
      let bestU = this.progress;
      let bestDistSq = Infinity;
      const samples = 60;
      for (let i = 0; i <= samples; i++) {
        const u = i / samples;
        const pt = this.pathCurve.getPointAt(u);
        const dSq = pt.distanceToSquared(state.position);
        if (dSq < bestDistSq) {
          bestDistSq = dSq;
          bestU = u;
        }
      }
      distFromPath = Math.sqrt(bestDistSq);
      // Only advance progress monotonically when within generous range of path
      if (distFromPath < lesson.corridorToleranceM * 2.2) {
        this.progress = Math.max(this.progress, bestU);
      }
    }

    // Move pace target orb slightly ahead of pilot along the curve
    if (this.paceOrb) {
      const orbU = lesson.isOrbit
        ? ((this.orbitAccumulatedRad >= 0 ? 1 : -1) * (this.progress + 0.09) + 10) % 1
        : Math.min(0.99, this.progress + 0.08);
      this.paceOrb.position.copy(this.pathCurve.getPointAt(orbU));
    }

    // 2. Framing Score (angle between camera look direction and focal subject)
    this.tmpCamFwd.set(0, 0, -1).applyQuaternion(cameraQuaternion).normalize();
    this.tmpToSubject.copy(lesson.subjectPosition).sub(state.position).normalize();
    const angleDeg = THREE.MathUtils.radToDeg(
      Math.acos(THREE.MathUtils.clamp(this.tmpCamFwd.dot(this.tmpToSubject), -1, 1))
    );

    let frameInstant = 100;
    if (lesson.gimbalTargetStartDeg !== undefined && lesson.gimbalTargetEndDeg !== undefined) {
      // For Top-Down Gimbal Reveal, grade against the expected smooth gimbal tilt curve!
      const expectedGimbal = THREE.MathUtils.lerp(
        lesson.gimbalTargetStartDeg,
        lesson.gimbalTargetEndDeg,
        this.progress
      );
      const gimbalErr = Math.abs(state.gimbalPitchDeg - expectedGimbal);
      frameInstant = THREE.MathUtils.clamp(100 - Math.max(0, gimbalErr - 8) * 2.4, 15, 100);
      this.currentFramingQuality = gimbalErr < 14 ? 'great' : gimbalErr < 28 ? 'ok' : 'off';
    } else {
      // Standard visual framing sweet spot (<14° from center = great, <28° = ok)
      frameInstant = THREE.MathUtils.clamp(100 - Math.max(0, angleDeg - 10) * 2.6, 10, 100);
      this.currentFramingQuality = angleDeg < 15 ? 'great' : angleDeg < 28 ? 'ok' : 'off';
    }

    // 3. Path Accuracy Score
    const pathInstant = THREE.MathUtils.clamp(
      100 - Math.max(0, distFromPath - 1.2) * (75 / lesson.corridorToleranceM),
      15,
      100
    );

    // 4. Stick Smoothness Score (penalize abrupt stick jabs while moving)
    const speed = state.velocity.length();
    const isMoving = speed > 0.6 || this.progress > 0.03;
    if (isMoving) {
      this.sampleTime += dt;
      this.framingWeightedSum += frameInstant * dt;
      this.pathWeightedSum += pathInstant * dt;

      const curVec = new THREE.Vector4(input.throttleRaw, input.yaw, input.pitch, input.roll);
      if (this.hasPrevInput && dt > 0.001) {
        const dx = curVec.x - this.prevInputVec.x;
        const dy = curVec.y - this.prevInputVec.y;
        const dz = curVec.z - this.prevInputVec.z;
        const dw = curVec.w - this.prevInputVec.w;
        const jerk = Math.hypot(dx, dy, dz, dw) / dt;
        // Gentle stick feathering has jerk < 2.2; slamming sticks has jerk > 5
        if (jerk > 2.4) {
          this.smoothnessPenalty += (jerk - 2.4) * dt * 2.6;
        }
      }
      this.prevInputVec.copy(curVec);
      this.hasPrevInput = true;
    }

    // 5. Dynamic Real-Time Coaching Prompt
    this.updateLiveTip(lesson, state, distFromPath, angleDeg);

    // 6. Check Shot Completion (96% progress)
    let justCompleted = false;
    if (this.progress >= 0.96) {
      this.progress = 1;
      this.completed = true;
      justCompleted = true;
      const snapshot = this.getState();
      const score = snapshot.overallScore;
      this.grade = score >= 90 ? 'S' : score >= 78 ? 'A' : score >= 62 ? 'B' : 'C';

      const prevBest = this.bestGrades[lesson.id];
      if (!prevBest || score > prevBest.score) {
        this.bestGrades[lesson.id] = { grade: this.grade, score };
        this.saveBestGrades();
      }
      this.liveTip = `Shot complete! Cinematographer Grade: ${this.grade} (${score}%)`;
    }

    return { justCompleted, state: this.getState() };
  }

  private updateLiveTip(
    lesson: CinematicLessonDef,
    state: DroneState,
    distFromPath: number,
    angleDeg: number
  ): void {
    if (state.flightMode === 'acro') {
      this.liveTip = 'Tip: Switch to CINE mode (1) for silky-smooth camera stabilization!';
      return;
    }

    if (lesson.gimbalTargetStartDeg !== undefined && lesson.gimbalTargetEndDeg !== undefined) {
      const expected = THREE.MathUtils.lerp(
        lesson.gimbalTargetStartDeg,
        lesson.gimbalTargetEndDeg,
        this.progress
      );
      const diff = expected - state.gimbalPitchDeg;
      if (diff > 14) {
        this.liveTip = `Scroll Gimbal Dial UP (or E) smoothly · Now ${Math.round(state.gimbalPitchDeg)}° → target ${Math.round(expected)}°`;
        return;
      }
      if (diff < -14) {
        this.liveTip = `Gimbal tilted up a bit early — tilt down slightly toward ${Math.round(expected)}°`;
        return;
      }
      this.liveTip = `Silky gimbal reveal! Keep gliding forward (${Math.round(this.progress * 100)}%)`;
      return;
    }

    if (distFromPath > lesson.corridorToleranceM) {
      this.liveTip = 'Drift back toward the glowing blue flight rail & golden pace orb.';
      return;
    }

    if (angleDeg > 24) {
      this.liveTip = 'Use gentle YAW + Gimbal pitch to bring the golden target ring back to center!';
      return;
    }

    if (state.velocity.length() > 7.5) {
      this.liveTip = 'Slow down slightly — smooth, unhurried movement looks more cinematic!';
      return;
    }

    if (this.progress < 0.08) {
      this.liveTip = lesson.stickTip;
      return;
    }

    this.liveTip = `Great framing & flow! Follow the golden orb (${Math.round(this.progress * 100)}%)`;
  }

  public getState(): CinematicCoachState {
    const framingScore =
      this.sampleTime > 0.2 ? Math.round(this.framingWeightedSum / this.sampleTime) : 100;
    const pathScore =
      this.sampleTime > 0.2 ? Math.round(this.pathWeightedSum / this.sampleTime) : 100;
    const smoothnessScore = Math.round(
      THREE.MathUtils.clamp(100 - this.smoothnessPenalty, 25, 100)
    );
    const overallScore = Math.round(
      framingScore * 0.42 + smoothnessScore * 0.33 + pathScore * 0.25
    );

    return {
      active: this.activeLesson !== null,
      lesson: this.activeLesson,
      progress: this.progress,
      framingScore,
      smoothnessScore,
      pathScore,
      overallScore,
      framingQuality: this.currentFramingQuality,
      liveTip: this.liveTip,
      completed: this.completed,
      grade: this.grade,
      bestGrades: { ...this.bestGrades },
    };
  }
}
