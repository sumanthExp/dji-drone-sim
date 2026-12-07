import * as THREE from 'three';
import { LuminanceHistogram, ReplayStatus } from '../camera/CameraTools';
import { CinematicCoachState } from '../course/CinematicCoach';
import { CustomItemKind } from '../course/CustomCourseBuilder';
import { GamepadSnapshot } from '../input/ControllerManager';
import { DRONE_PROFILES } from '../physics/DroneProfiles';
import { ExposureReadout, ND_LABELS, WEATHER_LABELS } from '../world/WeatherAndOptics';
import { MiniMapRadar } from './MiniMapRadar';
import {
  CameraMode,
  ControlInput,
  CourseStatus,
  DroneProfileId,
  DroneState,
  EnvironmentSettings,
  FlightMode,
  LandingPad,
  NdFilterType,
  RaceGate,
  ScenarioId,
  StickMode,
  TimeOfDay,
  WeatherCondition,
} from '../types';

export interface HudCallbacks {
  onFlightMode: (mode: FlightMode) => void;
  onCameraMode: (cam: CameraMode) => void;
  onScenario: (scenario: ScenarioId) => void;
  onToggleRTH: () => void;
  onReset: () => void;
  onArmMotors: () => void;
  onTurtleFlip: () => void;
  onQuickFlip: () => void;
  onDrift180: () => void;
  onTogglePause: () => void;
  onOpenCalibration: () => void;
  onOpenCineAcademy: () => void;
  onRestartCineLesson: () => void;
  onNextCineLesson: () => void;
  onExitCineLesson: () => void;
  onBuilderPlace: (kind: CustomItemKind) => void;
  onBuilderUndo: () => void;
  onBuilderClear: () => void;
  onBuilderShare: () => void;
  onToggleRecordVideo: () => void;
  onCapturePhoto: () => void;
  onToggleReplay: () => void;
  onToggleReplaySlowMo: () => void;
  onToggleActiveTrack: () => void;
  onEnvChanged: (env: EnvironmentSettings) => void;
}

export class HudController {
  private readonly root: HTMLElement;
  private readonly callbacks: HudCallbacks;
  private env: EnvironmentSettings;
  private settingsOpen = false;
  private builderOpen = false;
  private toastTimeout: number | null = null;
  private miniMap!: MiniMapRadar;
  private histogram!: LuminanceHistogram;

  // Cached DOM references for fast per-frame updates
  private elModeBtns!: NodeListOf<HTMLButtonElement>;
  private elCamBtns!: NodeListOf<HTMLButtonElement>;
  private elProfileSelect!: HTMLSelectElement;
  private elScenarioSelect!: HTMLSelectElement;
  private elRthBtn!: HTMLButtonElement;
  private elPauseBtn!: HTMLButtonElement;
  private elCtrlDot!: HTMLElement;
  private elCtrlLabel!: HTMLElement;

  private elRotGrid!: HTMLElement;
  private elHorizonSvg!: SVGSVGElement;
  private elHorizonGroup!: SVGGElement;
  private elGimbalBadge!: HTMLElement;
  private elGimbalVal!: HTMLElement;
  private elGimbalThumb!: HTMLElement;
  private elWaypoint!: HTMLElement;
  private elWaypointLabel!: HTMLElement;

  private elCourseGate!: HTMLElement;
  private elCourseTime!: HTMLElement;
  private elCourseBest!: HTMLElement;
  private elCourseGhost!: HTMLElement;
  private elCourseLanding!: HTMLElement;

  private elAlt!: HTMLElement;
  private elSpd!: HTMLElement;
  private elSpdMph!: HTMLElement;
  private elVspd!: HTMLElement;
  private elDist!: HTMLElement;
  private elHomeArrow!: HTMLElement;
  private elWind!: HTMLElement;

  private elBattLabel!: HTMLElement;
  private elBattHealth!: HTMLElement;
  private elBattPct!: HTMLElement;
  private elBattFill!: HTMLElement;
  private elBattVolts!: HTMLElement;
  private elBattAmps!: HTMLElement;
  private elBattTemp!: HTMLElement;
  private elFlightTime!: HTMLElement;

  private elStickOverlay!: HTMLElement;
  private elLeftDot!: HTMLElement;
  private elRightDot!: HTMLElement;
  private elKbHint!: HTMLElement;

  private elCrashBanner!: HTMLElement;
  private elCrashReason!: HTMLElement;
  private elArmBanner!: HTMLElement;
  private elArmProgressFill!: HTMLElement;
  private elRthBanner!: HTMLElement;
  private elRthPhase!: HTMLElement;
  private elPauseBanner!: HTMLElement;
  private elToast!: HTMLElement;
  private elToastTitle!: HTMLElement;
  private elToastSub!: HTMLElement;
  private elSettingsHost!: HTMLElement;

  // Cinematic Shot Coach HUD refs
  private elCinePanel!: HTMLElement;
  private elCineTitle!: HTMLElement;
  private elCinePct!: HTMLElement;
  private elCineBar!: HTMLElement;
  private elCineFrame!: HTMLElement;
  private elCineSmooth!: HTMLElement;
  private elCinePath!: HTMLElement;
  private elCineTip!: HTMLElement;
  private elCineFramingBox!: HTMLElement;
  private elCineSubjectMarker!: HTMLElement;
  private elCineScorecard!: HTMLElement;
  private elCineScoreGrade!: HTMLElement;
  private elCineScoreTitle!: HTMLElement;
  private elCineScoreBreakdown!: HTMLElement;
  private elCamOsd!: HTMLElement;
  private elOsdIso!: HTMLElement;
  private elOsdShutter!: HTMLElement;
  private elOsdNdBtn!: HTMLButtonElement;
  private elOsdWeatherBtn!: HTMLButtonElement;
  private elOsdEv!: HTMLElement;
  private elPeopleWarn!: HTMLElement;
  private elPeopleWave!: HTMLElement;
  private elPropwashPill!: HTMLElement;
  private elBuilderBtn!: HTMLButtonElement;
  private elBuilderBar!: HTMLElement;
  private elBuilderCount!: HTMLElement;
  private elRecBtn!: HTMLButtonElement;
  private elPhotoBtn!: HTMLButtonElement;
  private elReplayBtn!: HTMLButtonElement;
  private elTrackBtn!: HTMLButtonElement;
  private elZebraOverlay!: HTMLElement;
  private elShutterFlash!: HTMLElement;
  private elActiveTrackBox!: HTMLElement;
  private elActiveTrackLabel!: HTMLElement;
  private elReplayBar!: HTMLElement;
  private elReplayFill!: HTMLElement;
  private elReplayTime!: HTMLElement;
  private elReplaySlowBtn!: HTMLButtonElement;

  private readonly tmpEuler = new THREE.Euler(0, 0, 0, 'YXZ');

  constructor(root: HTMLElement, env: EnvironmentSettings, callbacks: HudCallbacks) {
    this.root = root;
    this.env = { ...env };
    this.callbacks = callbacks;
    this.buildDOM();
  }

  private buildDOM(): void {
    this.root.innerHTML = `
      <div class="zebra-overlay" id="hud-zebra" style="display:none;"></div>
      <div class="shutter-flash" id="hud-shutter-flash"></div>

      <div class="rule-of-thirds" id="hud-rot">
        <div class="rot-v1"></div><div class="rot-v2"></div>
        <div class="rot-h1"></div><div class="rot-h2"></div>
      </div>

      <svg class="osd-center-svg" id="hud-horizon" viewBox="-170 -170 340 340">
        <defs>
          <clipPath id="horizon-clip">
            <circle cx="0" cy="0" r="125" />
          </clipPath>
        </defs>
        <g clip-path="url(#horizon-clip)">
          <g id="hud-horizon-group" stroke="rgba(255,255,255,0.82)" stroke-width="1.6" fill="none">
            <!-- Horizon main line -->
            <line x1="-92" y1="0" x2="-24" y2="0" stroke="#38bdf8" stroke-width="2.2" />
            <line x1="24" y1="0" x2="92" y2="0" stroke="#38bdf8" stroke-width="2.2" />
            <!-- Pitch ladder marks every 15 deg (3px per deg) -->
            <line x1="-38" y1="-45" x2="-16" y2="-45" /><line x1="16" y1="-45" x2="38" y2="-45" />
            <line x1="-26" y1="-90" x2="-12" y2="-90" /><line x1="12" y1="-90" x2="26" y2="-90" />
            <line x1="-38" y1="45" x2="-16" y2="45" stroke-dasharray="4 3" />
            <line x1="16" y1="45" x2="38" y2="45" stroke-dasharray="4 3" />
            <line x1="-26" y1="90" x2="-12" y2="90" stroke-dasharray="4 3" />
            <line x1="12" y1="90" x2="26" y2="90" stroke-dasharray="4 3" />
          </g>
        </g>
        <!-- Fixed center aircraft boresight reticle -->
        <path d="M -18 0 L -7 0 L -4 4 M 18 0 L 7 0 L 4 4" stroke="#fbbf24" stroke-width="2.2" fill="none" />
        <circle cx="0" cy="0" r="2.2" fill="#fbbf24" />
      </svg>

      <div class="gate-waypoint" id="hud-waypoint" style="display:none;">
        <div class="gate-waypoint-diamond"></div>
        <div class="gate-waypoint-label" id="hud-waypoint-label">G1 · 24m</div>
      </div>

      <div class="cine-framing-box" id="hud-cine-framebox" style="display:none;"></div>
      <div class="cine-subject-marker" id="hud-cine-subject" style="display:none;"></div>
      <div class="activetrack-box" id="hud-activetrack-box" style="display:none;">
        <div class="activetrack-label" id="hud-activetrack-label">ACTIVETRACK</div>
      </div>

      <div class="gimbal-badge" id="hud-gimbal">
        <span style="font-size:10px;color:#94a3b8;">CAM</span>
        <div class="gimbal-track">
          <div class="gimbal-thumb" id="hud-gimbal-thumb" style="top:18%;"></div>
        </div>
        <span id="hud-gimbal-val">0°</span>
      </div>

      <!-- Top Stack: Main Controls + Camera/Weather/ND Strip (Flex column prevents any overlap!) -->
      <div class="hud-top-stack">
        <div class="hud-topbar">
          <div class="hud-group hud-interactive">
            <select class="hud-select" id="hud-profile" title="Real DJI Drone Physics Profile">
              <option value="avata">DJI Avata (1st Gen)</option>
              <option value="avata2">DJI Avata 2</option>
              <option value="neo">DJI Neo</option>
              <option value="mini4pro">DJI Mini 4 Pro</option>
              <option value="fpv5">DJI FPV / 5&quot; O4</option>
            </select>
            <button class="hud-btn" data-mode="cine" title="Stabilized Cinematic (1)">CINE</button>
            <button class="hud-btn" data-mode="normal" title="Stabilized Normal (2)">NORMAL</button>
            <button class="hud-btn" data-mode="sport" title="Stabilized Sport (3)">SPORT</button>
            <button class="hud-btn" data-mode="acro" title="Full 360° Manual Flips &amp; Rolls (4)">ACRO</button>
          </div>

          <div class="hud-group hud-interactive">
            <button class="hud-btn" data-cam="fpv" title="Drone Camera / FPV (C)">FPV</button>
            <button class="hud-btn" data-cam="chase" title="Chase Cam (C)">CHASE</button>
            <button class="hud-btn" data-cam="los" title="Line of Sight Ground Cam (C)">LOS</button>
            <select class="hud-select" id="hud-scenario" title="Practice Scenario">
              <option value="park">Training Park &amp; Pads</option>
              <option value="racing">FPV Racing Circuit (10 Gates)</option>
              <option value="technical">Pro 3D Technical Course (16 Gates)</option>
              <option value="bando">Indoor Bando Warehouse (8 Gates)</option>
              <option value="mountain">Mountain Ridge &amp; Waterfall Dive</option>
              <option value="night_city">Night City Skyline</option>
              <option value="cinematic">Cinematic Orbit &amp; Alley</option>
            </select>
            <button class="hud-btn cine-academy-btn" id="hud-cine-btn" title="Interactive Cinematic Shot Lessons">Cine Academy</button>
            <button class="hud-btn" id="hud-builder-btn" title="Drop custom gates, dive rings &amp; pads anywhere">Build</button>
          </div>

          <div class="hud-group hud-interactive">
            <button class="controller-pill" id="hud-ctrl-pill" title="Open DJI Controller Calibration">
              <span class="status-dot" id="hud-ctrl-dot"></span>
              <span id="hud-ctrl-label">Keyboard</span>
            </button>
            <button class="hud-btn" id="hud-flip-btn" title="Easy ACRO Flip (F=Front, G=Back, V=Roll)">Flip</button>
            <button class="hud-btn" id="hud-drift-btn" title="DJI Avata 2 Easy-ACRO 180° Drift (B)">180° Drift</button>
            <button class="hud-btn" id="hud-rth-btn" title="Return to Home (H)">RTH</button>
            <button class="hud-btn" id="hud-reset-btn" title="Reset Drone (R)">Reset</button>
            <button class="hud-btn" id="hud-pause-btn" title="Pause (P)">Pause</button>
            <button class="hud-btn" id="hud-cal-btn">Calibrate</button>
            <button class="hud-btn" id="hud-settings-btn">Settings</button>
          </div>
        </div>

        <div class="hud-subrow">
          <!-- Top-Left Live Cinematic Shot Coach Panel -->
          <div class="cine-coach-panel hud-interactive" id="hud-cine-panel" style="display:none;">
            <div class="cine-coach-header">
              <strong style="font-size:13px;color:#38bdf8;" id="hud-cine-title">Shot Lesson</strong>
              <span style="font-family:var(--font-mono);font-size:12px;font-weight:700;" id="hud-cine-pct">0%</span>
            </div>
            <div class="cine-progress-bg">
              <div class="cine-progress-fill" id="hud-cine-bar" style="width:0%;"></div>
            </div>
            <div class="cine-metrics">
              <div class="cine-metric-box">
                <div style="font-size:9px;color:#94a3b8;">FRAMING</div>
                <div style="font-size:13px;font-weight:700;" id="hud-cine-frame">100%</div>
              </div>
              <div class="cine-metric-box">
                <div style="font-size:9px;color:#94a3b8;">SMOOTH</div>
                <div style="font-size:13px;font-weight:700;" id="hud-cine-smooth">100%</div>
              </div>
              <div class="cine-metric-box">
                <div style="font-size:9px;color:#94a3b8;">PATH</div>
                <div style="font-size:13px;font-weight:700;" id="hud-cine-path">100%</div>
              </div>
            </div>
            <div class="cine-tip-box" id="hud-cine-tip">Follow the glowing path...</div>
            <div style="display:flex;gap:6px;">
              <button class="secondary-btn" id="hud-cine-restart" style="flex:1;">Restart</button>
              <button class="secondary-btn" id="hud-cine-lessons" style="flex:1;">Lessons</button>
              <button class="secondary-btn" id="hud-cine-exit">Exit</button>
            </div>
          </div>

          <div class="camera-osd-strip hud-interactive" id="hud-cam-osd">
            <button class="hud-btn" id="hud-osd-rec" style="padding:2px 8px;font-size:11px;border:1px solid rgba(239,68,68,0.45);color:#f87171;" title="Record 60fps .webm Flight Video"><span class="rec-dot"></span>REC</button>
            <button class="hud-btn" id="hud-osd-photo" style="padding:2px 7px;font-size:11px;border:1px solid rgba(148,163,184,0.3);color:#e2e8f0;" title="Capture .png Drone Photo">📷</button>
            <button class="hud-btn" id="hud-osd-replay" style="padding:2px 8px;font-size:11px;border:1px solid rgba(148,163,184,0.3);color:#e2e8f0;" title="Instant 30s Flight Replay">Replay</button>
            <button class="hud-btn" id="hud-osd-track" style="padding:2px 8px;font-size:11px;border:1px solid rgba(34,197,94,0.4);color:#86efac;" title="Lock DJI ActiveTrack onto nearest moving car/boat">Track</button>
            <span id="hud-osd-shutter">1/120</span>
            <span id="hud-osd-iso">ISO 100</span>
            <button class="hud-btn" id="hud-osd-nd" style="padding:2px 8px;font-size:11px;border:1px solid rgba(56,189,248,0.45);color:#38bdf8;" title="Click or press N to swap ND Filter">ND8</button>
            <button class="hud-btn" id="hud-osd-weather" style="padding:2px 8px;font-size:11px;border:1px solid rgba(148,163,184,0.3);color:#e2e8f0;" title="Click to cycle Weather">Partly Cloudy</button>
            <span id="hud-osd-ev" style="font-weight:700;color:#4ade80;">EV +0.4</span>
            <span class="propwash-pill" id="hud-propwash" style="display:none;">PROPWASH</span>
            <span id="hud-people-warn" style="display:none;color:#f87171;font-weight:800;">⚠ TOO CLOSE — PEOPLE DUCKING!</span>
            <span id="hud-people-wave" style="display:none;color:#4ade80;font-weight:700;">👋 SUBJECT WAVING</span>
          </div>

          <!-- Top-Right Course Card -->
          <div class="course-card">
            <div class="course-card-title">Course &amp; Drills</div>
            <div class="course-row"><span class="course-label">Gate</span><span id="hud-course-gate">1 / 5</span></div>
            <div class="course-row"><span class="course-label">Lap</span><span id="hud-course-time">0.00s</span></div>
            <div class="course-row"><span class="course-label">Best</span><span id="hud-course-best">--</span></div>
            <div class="course-row"><span class="course-label">Ghost</span><span id="hud-course-ghost">--</span></div>
            <div class="course-row"><span class="course-label">Landing</span><span id="hud-course-landing">--</span></div>
          </div>
        </div>
      </div>

      <!-- Shot Completion Director's Scorecard -->
      <div class="cine-scorecard hud-interactive" id="hud-cine-scorecard" style="display:none;">
        <div style="font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:0.1em;color:#38bdf8;">SHOT COMPLETE</div>
        <div class="cine-grade-big" id="hud-cine-score-grade">S</div>
        <div style="font-size:15px;font-weight:700;margin-bottom:6px;" id="hud-cine-score-title">Dronie Pull-Back</div>
        <div style="font-family:var(--font-mono);font-size:12px;color:#cbd5e1;margin-bottom:14px;" id="hud-cine-score-breakdown">
          Framing 95% · Smooth 92% · Path 90%
        </div>
        <div style="display:flex;gap:8px;justify-content:center;">
          <button class="secondary-btn" id="hud-cine-sc-retry">Retry Shot</button>
          <button class="primary-btn" id="hud-cine-sc-next">Next Lesson →</button>
        </div>
      </div>

      <!-- Center Banners -->
      <div class="center-banner rth hud-interactive" id="hud-rth-banner" style="display:none;">
        <div style="display:flex;align-items:center;gap:12px;">
          <strong style="color:#fbbf24;">RETURN TO HOME ACTIVE</strong>
          <span id="hud-rth-phase" style="font-size:12px;color:#cbd5e1;">Ascending...</span>
          <button class="secondary-btn" id="hud-rth-cancel">Cancel</button>
        </div>
      </div>

      <div class="center-banner hud-interactive" id="hud-arm-banner" style="display:none;top:auto;bottom:142px;border-color:#38bdf8;padding:12px 20px;">
        <div style="font-size:13px;font-weight:800;letter-spacing:0.06em;color:#38bdf8;margin-bottom:4px;">MOTORS OFF — START ROTORS (DJI CSC)</div>
        <div style="font-size:12px;color:#cbd5e1;margin-bottom:8px;">
          Hold both sticks <strong>DOWN &amp; IN (↘ ↙)</strong>, <strong>DOWN &amp; OUT (↙ ↘)</strong>, or <strong>BOTH DOWN (↓ ↓)</strong> to spin up rotors, then push Left Stick UP to climb.
        </div>
        <div class="cine-progress-bg" style="margin-bottom:8px;">
          <div class="cine-progress-fill" id="hud-arm-fill" style="width:0%;"></div>
        </div>
        <button class="secondary-btn" id="hud-arm-btn" style="font-size:11px;">Or Click / Press Enter to Start Motors</button>
      </div>

      <div class="center-banner hud-interactive" id="hud-crash-banner" style="display:none;">
        <h2 style="color:#f87171;">IMPACT DETECTED</h2>
        <p id="hud-crash-reason">Drone crashed</p>
        <div style="display:flex;gap:8px;justify-content:center;">
          <button class="secondary-btn" id="hud-crash-turtle">Turtle Flip (T)</button>
          <button class="primary-btn" id="hud-crash-reset">Reset to Pad (R)</button>
        </div>
      </div>

      <div class="center-banner hud-interactive" id="hud-pause-banner" style="display:none;border-color:#38bdf8;">
        <h2>SIMULATION PAUSED</h2>
        <p>Press P or click Resume to continue flying</p>
        <button class="primary-btn" id="hud-pause-resume">Resume</button>
      </div>

      <div class="toast-banner" id="hud-toast" style="display:none;opacity:0;">
        <div class="toast-title" id="hud-toast-title"></div>
        <div class="toast-sub" id="hud-toast-sub"></div>
      </div>

      <!-- Instant 30s Flight Replay Controls -->
      <div class="replay-bar hud-interactive" id="hud-replay-bar" style="display:none;">
        <strong style="font-size:11px;color:#38bdf8;letter-spacing:0.06em;">REPLAY</strong>
        <div class="cine-progress-bg" style="flex:1;margin:0;">
          <div class="cine-progress-fill" id="hud-replay-fill" style="width:0%;"></div>
        </div>
        <span style="font-family:var(--font-mono);font-size:11px;" id="hud-replay-time">0.0s</span>
        <button class="secondary-btn" id="hud-replay-slow" style="padding:4px 8px;font-size:11px;">0.5×</button>
        <button class="primary-btn" id="hud-replay-exit" style="padding:4px 10px;font-size:11px;">Exit</button>
      </div>

      <!-- Custom 3D Course Builder Toolbar -->
      <div class="builder-toolbar hud-interactive" id="hud-builder-bar" style="display:none;">
        <span style="font-size:11px;font-weight:800;color:#d8b4fe;margin-right:4px;">BUILDER (<span id="hud-builder-count">0</span>)</span>
        <button class="primary-btn" id="bld-gate" style="padding:5px 10px;font-size:11px;">+ Gate Here</button>
        <button class="primary-btn" id="bld-ring" style="padding:5px 10px;font-size:11px;background:#a855f7;color:#fff;">+ Dive Ring Here</button>
        <button class="secondary-btn" id="bld-pad" style="padding:5px 10px;font-size:11px;">+ Pad Below</button>
        <button class="secondary-btn" id="bld-undo" style="padding:5px 9px;font-size:11px;">Undo</button>
        <button class="secondary-btn" id="bld-clear" style="padding:5px 9px;font-size:11px;">Clear</button>
        <button class="secondary-btn" id="bld-share" style="padding:5px 10px;font-size:11px;border-color:#38bdf8;color:#38bdf8;">Copy Share URL</button>
        <button class="secondary-btn" id="bld-close" style="padding:5px 9px;font-size:11px;">Done</button>
      </div>

      <!-- Bottom Telemetry, Sticks & Power -->
      <div class="hud-bottom">
        <div class="bottom-left-stack">
          <canvas class="minimap-canvas" id="hud-minimap"></canvas>
          <div class="telemetry-panel">
          <div class="telem-cell">
            <span class="telem-label">ALT</span>
            <span class="telem-value"><span id="t-alt">0.0</span><span class="telem-unit">m</span></span>
          </div>
          <div class="telem-cell">
            <span class="telem-label">SPEED</span>
            <span class="telem-value"><span id="t-spd">0.0</span><span class="telem-unit">m/s</span><span class="telem-unit" id="t-spd-mph" style="margin-left:5px;">(0 mph)</span></span>
          </div>
          <div class="telem-cell">
            <span class="telem-label">V.SPD</span>
            <span class="telem-value"><span id="t-vspd">0.0</span><span class="telem-unit">m/s</span></span>
          </div>
          <div class="telem-cell">
            <span class="telem-label">HOME</span>
            <span class="telem-value"><span id="t-dist">0.0</span><span class="telem-unit">m</span><span class="home-arrow" id="t-home-arrow">▲</span></span>
          </div>
          <div class="telem-cell" style="grid-column: span 2;">
            <span class="telem-label">WIND</span>
            <span class="telem-value" style="font-size:14px;" id="t-wind">2.5 m/s · 045°</span>
          </div>
          </div>
        </div>

        <div class="stick-overlay" id="hud-stick-overlay">
          <div class="sticks-row">
            <div class="stick-box" title="Left Stick">
              <div class="stick-cross-h"></div><div class="stick-cross-v"></div>
              <div class="stick-dot" id="stick-left-dot" style="left:50%;top:50%;"></div>
            </div>
            <div class="stick-box" title="Right Stick">
              <div class="stick-cross-h"></div><div class="stick-cross-v"></div>
              <div class="stick-dot" id="stick-right-dot" style="left:50%;top:50%;"></div>
            </div>
          </div>
          <div class="kb-hint" id="hud-kb-hint">
            W/S Thr · A/D Yaw · Arrows Pitch/Roll · Q/E Gimbal · 1-4 Mode · C Cam · H RTH · R Reset
          </div>
        </div>

        <div class="bottom-right-stack">
          <canvas class="histogram-canvas" id="hud-histogram" title="Live Luminance Histogram (Red = Clipped Highlights)"></canvas>
          <div class="power-panel">
            <div class="battery-header">
              <div>
                <span class="telem-label" id="t-batt-label">4S LI-ION BATTERY</span>
                <span id="t-batt-health" style="font-size:10px;font-weight:800;margin-left:6px;color:#4ade80;">OPTIMAL</span>
              </div>
              <span class="battery-pct" id="t-batt-pct">100%</span>
            </div>
            <div class="battery-bar-bg">
              <div class="battery-bar-fill" id="t-batt-fill" style="width:100%;background:#22c55e;"></div>
            </div>
            <div class="power-meta">
              <span id="t-batt-volts">17.0V</span>
              <span id="t-batt-amps">2.4A</span>
              <span id="t-batt-temp">22°C</span>
              <span id="t-flight-time">00:00</span>
            </div>
          </div>
        </div>
      </div>

      <div id="hud-settings-host"></div>
    `;

    this.elModeBtns = this.root.querySelectorAll<HTMLButtonElement>('[data-mode]');
    this.elCamBtns = this.root.querySelectorAll<HTMLButtonElement>('[data-cam]');
    this.elProfileSelect = this.root.querySelector<HTMLSelectElement>('#hud-profile')!;
    this.elScenarioSelect = this.root.querySelector<HTMLSelectElement>('#hud-scenario')!;
    this.elRthBtn = this.root.querySelector<HTMLButtonElement>('#hud-rth-btn')!;
    this.elPauseBtn = this.root.querySelector<HTMLButtonElement>('#hud-pause-btn')!;
    this.elCtrlDot = this.root.querySelector<HTMLElement>('#hud-ctrl-dot')!;
    this.elCtrlLabel = this.root.querySelector<HTMLElement>('#hud-ctrl-label')!;

    this.elRotGrid = this.root.querySelector<HTMLElement>('#hud-rot')!;
    this.elHorizonSvg = this.root.querySelector<SVGSVGElement>('#hud-horizon')!;
    this.elHorizonGroup = this.root.querySelector<SVGGElement>('#hud-horizon-group')!;
    this.elGimbalBadge = this.root.querySelector<HTMLElement>('#hud-gimbal')!;
    this.elGimbalVal = this.root.querySelector<HTMLElement>('#hud-gimbal-val')!;
    this.elGimbalThumb = this.root.querySelector<HTMLElement>('#hud-gimbal-thumb')!;
    this.elWaypoint = this.root.querySelector<HTMLElement>('#hud-waypoint')!;
    this.elWaypointLabel = this.root.querySelector<HTMLElement>('#hud-waypoint-label')!;

    this.elCourseGate = this.root.querySelector<HTMLElement>('#hud-course-gate')!;
    this.elCourseTime = this.root.querySelector<HTMLElement>('#hud-course-time')!;
    this.elCourseBest = this.root.querySelector<HTMLElement>('#hud-course-best')!;
    this.elCourseGhost = this.root.querySelector<HTMLElement>('#hud-course-ghost')!;
    this.elCourseLanding = this.root.querySelector<HTMLElement>('#hud-course-landing')!;

    this.elAlt = this.root.querySelector<HTMLElement>('#t-alt')!;
    this.elSpd = this.root.querySelector<HTMLElement>('#t-spd')!;
    this.elSpdMph = this.root.querySelector<HTMLElement>('#t-spd-mph')!;
    this.elVspd = this.root.querySelector<HTMLElement>('#t-vspd')!;
    this.elDist = this.root.querySelector<HTMLElement>('#t-dist')!;
    this.elHomeArrow = this.root.querySelector<HTMLElement>('#t-home-arrow')!;
    this.elWind = this.root.querySelector<HTMLElement>('#t-wind')!;

    this.elBattLabel = this.root.querySelector<HTMLElement>('#t-batt-label')!;
    this.elBattHealth = this.root.querySelector<HTMLElement>('#t-batt-health')!;
    this.elBattPct = this.root.querySelector<HTMLElement>('#t-batt-pct')!;
    this.elBattFill = this.root.querySelector<HTMLElement>('#t-batt-fill')!;
    this.elBattVolts = this.root.querySelector<HTMLElement>('#t-batt-volts')!;
    this.elBattAmps = this.root.querySelector<HTMLElement>('#t-batt-amps')!;
    this.elBattTemp = this.root.querySelector<HTMLElement>('#t-batt-temp')!;
    this.elFlightTime = this.root.querySelector<HTMLElement>('#t-flight-time')!;

    this.elStickOverlay = this.root.querySelector<HTMLElement>('#hud-stick-overlay')!;
    this.elLeftDot = this.root.querySelector<HTMLElement>('#stick-left-dot')!;
    this.elRightDot = this.root.querySelector<HTMLElement>('#stick-right-dot')!;
    this.elKbHint = this.root.querySelector<HTMLElement>('#hud-kb-hint')!;

    this.elCrashBanner = this.root.querySelector<HTMLElement>('#hud-crash-banner')!;
    this.elCrashReason = this.root.querySelector<HTMLElement>('#hud-crash-reason')!;
    this.elArmBanner = this.root.querySelector<HTMLElement>('#hud-arm-banner')!;
    this.elArmProgressFill = this.root.querySelector<HTMLElement>('#hud-arm-fill')!;
    this.elRthBanner = this.root.querySelector<HTMLElement>('#hud-rth-banner')!;
    this.elRthPhase = this.root.querySelector<HTMLElement>('#hud-rth-phase')!;
    this.elPauseBanner = this.root.querySelector<HTMLElement>('#hud-pause-banner')!;
    this.elToast = this.root.querySelector<HTMLElement>('#hud-toast')!;
    this.elToastTitle = this.root.querySelector<HTMLElement>('#hud-toast-title')!;
    this.elToastSub = this.root.querySelector<HTMLElement>('#hud-toast-sub')!;
    this.elSettingsHost = this.root.querySelector<HTMLElement>('#hud-settings-host')!;

    this.elCinePanel = this.root.querySelector<HTMLElement>('#hud-cine-panel')!;
    this.elCineTitle = this.root.querySelector<HTMLElement>('#hud-cine-title')!;
    this.elCinePct = this.root.querySelector<HTMLElement>('#hud-cine-pct')!;
    this.elCineBar = this.root.querySelector<HTMLElement>('#hud-cine-bar')!;
    this.elCineFrame = this.root.querySelector<HTMLElement>('#hud-cine-frame')!;
    this.elCineSmooth = this.root.querySelector<HTMLElement>('#hud-cine-smooth')!;
    this.elCinePath = this.root.querySelector<HTMLElement>('#hud-cine-path')!;
    this.elCineTip = this.root.querySelector<HTMLElement>('#hud-cine-tip')!;
    this.elCineFramingBox = this.root.querySelector<HTMLElement>('#hud-cine-framebox')!;
    this.elCineSubjectMarker = this.root.querySelector<HTMLElement>('#hud-cine-subject')!;
    this.elCineScorecard = this.root.querySelector<HTMLElement>('#hud-cine-scorecard')!;
    this.elCineScoreGrade = this.root.querySelector<HTMLElement>('#hud-cine-score-grade')!;
    this.elCineScoreTitle = this.root.querySelector<HTMLElement>('#hud-cine-score-title')!;
    this.elCineScoreBreakdown = this.root.querySelector<HTMLElement>('#hud-cine-score-breakdown')!;
    this.elCamOsd = this.root.querySelector<HTMLElement>('#hud-cam-osd')!;
    this.elOsdIso = this.root.querySelector<HTMLElement>('#hud-osd-iso')!;
    this.elOsdShutter = this.root.querySelector<HTMLElement>('#hud-osd-shutter')!;
    this.elOsdNdBtn = this.root.querySelector<HTMLButtonElement>('#hud-osd-nd')!;
    this.elOsdWeatherBtn = this.root.querySelector<HTMLButtonElement>('#hud-osd-weather')!;
    this.elOsdEv = this.root.querySelector<HTMLElement>('#hud-osd-ev')!;
    this.elPeopleWarn = this.root.querySelector<HTMLElement>('#hud-people-warn')!;
    this.elPeopleWave = this.root.querySelector<HTMLElement>('#hud-people-wave')!;
    this.elPropwashPill = this.root.querySelector<HTMLElement>('#hud-propwash')!;
    this.elBuilderBtn = this.root.querySelector<HTMLButtonElement>('#hud-builder-btn')!;
    this.elBuilderBar = this.root.querySelector<HTMLElement>('#hud-builder-bar')!;
    this.elBuilderCount = this.root.querySelector<HTMLElement>('#hud-builder-count')!;
    this.elRecBtn = this.root.querySelector<HTMLButtonElement>('#hud-osd-rec')!;
    this.elPhotoBtn = this.root.querySelector<HTMLButtonElement>('#hud-osd-photo')!;
    this.elReplayBtn = this.root.querySelector<HTMLButtonElement>('#hud-osd-replay')!;
    this.elTrackBtn = this.root.querySelector<HTMLButtonElement>('#hud-osd-track')!;
    this.elZebraOverlay = this.root.querySelector<HTMLElement>('#hud-zebra')!;
    this.elShutterFlash = this.root.querySelector<HTMLElement>('#hud-shutter-flash')!;
    this.elActiveTrackBox = this.root.querySelector<HTMLElement>('#hud-activetrack-box')!;
    this.elActiveTrackLabel = this.root.querySelector<HTMLElement>('#hud-activetrack-label')!;
    this.elReplayBar = this.root.querySelector<HTMLElement>('#hud-replay-bar')!;
    this.elReplayFill = this.root.querySelector<HTMLElement>('#hud-replay-fill')!;
    this.elReplayTime = this.root.querySelector<HTMLElement>('#hud-replay-time')!;
    this.elReplaySlowBtn = this.root.querySelector<HTMLButtonElement>('#hud-replay-slow')!;
    this.miniMap = new MiniMapRadar(this.root.querySelector<HTMLCanvasElement>('#hud-minimap')!);
    this.histogram = new LuminanceHistogram(this.root.querySelector<HTMLCanvasElement>('#hud-histogram')!);

    // Event bindings
    this.elModeBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        this.callbacks.onFlightMode(btn.dataset.mode as FlightMode);
      });
    });

    this.elCamBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        this.callbacks.onCameraMode(btn.dataset.cam as CameraMode);
      });
    });

    this.elOsdNdBtn.addEventListener('click', () => {
      const order: NdFilterType[] = ['none', 'nd8', 'nd16', 'nd32', 'nd64'];
      const next = order[(order.indexOf(this.env.ndFilter) + 1) % order.length];
      this.env.ndFilter = next;
      this.callbacks.onEnvChanged({ ...this.env });
    });

    this.elOsdWeatherBtn.addEventListener('click', () => {
      const order: WeatherCondition[] = ['bright_sun', 'partly_cloudy', 'overcast', 'rain', 'snow'];
      const next = order[(order.indexOf(this.env.weather) + 1) % order.length];
      this.env.weather = next;
      const defaultTemps: Record<WeatherCondition, number> = {
        snow: -5,
        rain: 8,
        overcast: 14,
        partly_cloudy: 21,
        bright_sun: 36,
      };
      this.env.ambientTempC = defaultTemps[next];
      this.callbacks.onEnvChanged({ ...this.env });
    });

    this.elProfileSelect.addEventListener('change', () => {
      this.env.droneProfile = this.elProfileSelect.value as DroneProfileId;
      this.callbacks.onEnvChanged({ ...this.env });
    });

    this.elScenarioSelect.addEventListener('change', () => {
      this.callbacks.onScenario(this.elScenarioSelect.value as ScenarioId);
    });

    this.root.querySelector('#hud-flip-btn')?.addEventListener('click', () => this.callbacks.onQuickFlip());
    this.root.querySelector('#hud-drift-btn')?.addEventListener('click', () => this.callbacks.onDrift180());
    this.elRthBtn.addEventListener('click', () => this.callbacks.onToggleRTH());
    this.root.querySelector('#hud-rth-cancel')?.addEventListener('click', () => this.callbacks.onToggleRTH());
    this.root.querySelector('#hud-arm-btn')?.addEventListener('click', () => this.callbacks.onArmMotors());
    this.root.querySelector('#hud-reset-btn')?.addEventListener('click', () => this.callbacks.onReset());
    this.root.querySelector('#hud-crash-turtle')?.addEventListener('click', () => this.callbacks.onTurtleFlip());
    this.root.querySelector('#hud-crash-reset')?.addEventListener('click', () => this.callbacks.onReset());
    this.elPauseBtn.addEventListener('click', () => this.callbacks.onTogglePause());
    this.root.querySelector('#hud-pause-resume')?.addEventListener('click', () => this.callbacks.onTogglePause());
    this.root.querySelector('#hud-cal-btn')?.addEventListener('click', () => this.callbacks.onOpenCalibration());
    this.root.querySelector('#hud-ctrl-pill')?.addEventListener('click', () => this.callbacks.onOpenCalibration());
    this.root.querySelector('#hud-settings-btn')?.addEventListener('click', () => this.toggleSettings());
    this.root.querySelector('#hud-cine-btn')?.addEventListener('click', () => this.callbacks.onOpenCineAcademy());
    this.root.querySelector('#hud-cine-lessons')?.addEventListener('click', () => this.callbacks.onOpenCineAcademy());
    this.root.querySelector('#hud-cine-restart')?.addEventListener('click', () => this.callbacks.onRestartCineLesson());
    this.root.querySelector('#hud-cine-sc-retry')?.addEventListener('click', () => this.callbacks.onRestartCineLesson());
    this.root.querySelector('#hud-cine-sc-next')?.addEventListener('click', () => this.callbacks.onNextCineLesson());
    this.root.querySelector('#hud-cine-exit')?.addEventListener('click', () => this.callbacks.onExitCineLesson());

    this.elRecBtn.addEventListener('click', () => this.callbacks.onToggleRecordVideo());
    this.elPhotoBtn.addEventListener('click', () => this.callbacks.onCapturePhoto());
    this.elReplayBtn.addEventListener('click', () => this.callbacks.onToggleReplay());
    this.elTrackBtn.addEventListener('click', () => this.callbacks.onToggleActiveTrack());
    this.elReplaySlowBtn.addEventListener('click', () => this.callbacks.onToggleReplaySlowMo());
    this.root.querySelector('#hud-replay-exit')?.addEventListener('click', () => this.callbacks.onToggleReplay());

    this.elBuilderBtn.addEventListener('click', () => {
      this.builderOpen = !this.builderOpen;
      this.elBuilderBar.style.display = this.builderOpen ? 'flex' : 'none';
      this.elBuilderBtn.className = this.builderOpen ? 'hud-btn active' : 'hud-btn';
    });
    this.root.querySelector('#bld-gate')?.addEventListener('click', () => this.callbacks.onBuilderPlace('g'));
    this.root.querySelector('#bld-ring')?.addEventListener('click', () => this.callbacks.onBuilderPlace('r'));
    this.root.querySelector('#bld-pad')?.addEventListener('click', () => this.callbacks.onBuilderPlace('p'));
    this.root.querySelector('#bld-undo')?.addEventListener('click', () => this.callbacks.onBuilderUndo());
    this.root.querySelector('#bld-clear')?.addEventListener('click', () => this.callbacks.onBuilderClear());
    this.root.querySelector('#bld-share')?.addEventListener('click', () => this.callbacks.onBuilderShare());
    this.root.querySelector('#bld-close')?.addEventListener('click', () => {
      this.builderOpen = false;
      this.elBuilderBar.style.display = 'none';
      this.elBuilderBtn.className = 'hud-btn';
    });
  }

  public triggerShutterFlash(): void {
    this.elShutterFlash.style.opacity = '0.82';
    window.setTimeout(() => {
      this.elShutterFlash.style.opacity = '0';
    }, 85);
  }

  public showToast(title: string, subtitle: string): void {
    this.elToastTitle.textContent = title;
    this.elToastSub.textContent = subtitle;
    this.elToast.style.display = 'block';
    this.elToast.style.opacity = '1';
    if (this.toastTimeout !== null) {
      window.clearTimeout(this.toastTimeout);
    }
    this.toastTimeout = window.setTimeout(() => {
      this.elToast.style.opacity = '0';
      window.setTimeout(() => {
        this.elToast.style.display = 'none';
      }, 260);
    }, 2400);
  }

  private toggleSettings(): void {
    this.settingsOpen = !this.settingsOpen;
    this.renderSettingsDrawer();
  }

  private renderSettingsDrawer(): void {
    if (!this.settingsOpen) {
      this.elSettingsHost.innerHTML = '';
      return;
    }

    const e = this.env;
    this.elSettingsHost.innerHTML = `
      <div class="settings-drawer">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px;">
          <strong style="font-size:14px;">Flight &amp; Environment Settings</strong>
          <button class="secondary-btn" id="set-close">Close</button>
        </div>

        <div class="setting-row-inline">
          <span>Weather Condition</span>
          <select class="hud-select" id="set-weather">
            <option value="bright_sun" ${e.weather === 'bright_sun' ? 'selected' : ''}>Harsh Sun (Needs ND32/64)</option>
            <option value="partly_cloudy" ${e.weather === 'partly_cloudy' ? 'selected' : ''}>Partly Cloudy (Needs ND8/16)</option>
            <option value="overcast" ${e.weather === 'overcast' ? 'selected' : ''}>Overcast / Fog (No ND / ND8)</option>
            <option value="rain" ${e.weather === 'rain' ? 'selected' : ''}>Light Rain (No ND)</option>
            <option value="snow" ${e.weather === 'snow' ? 'selected' : ''}>Snowfall / Alpine (Needs ND16)</option>
          </select>
        </div>

        <div class="setting-row-inline">
          <span>Camera ND Filter</span>
          <select class="hud-select" id="set-nd">
            <option value="none" ${e.ndFilter === 'none' ? 'selected' : ''}>No Filter (0 stops)</option>
            <option value="nd8" ${e.ndFilter === 'nd8' ? 'selected' : ''}>ND8 (-3 stops)</option>
            <option value="nd16" ${e.ndFilter === 'nd16' ? 'selected' : ''}>ND16 (-4 stops)</option>
            <option value="nd32" ${e.ndFilter === 'nd32' ? 'selected' : ''}>ND32 (-5 stops)</option>
            <option value="nd64" ${e.ndFilter === 'nd64' ? 'selected' : ''}>ND64 (-6 stops)</option>
          </select>
        </div>

        <div class="setting-row-inline">
          <span>Lighting / Time of Day</span>
          <select class="hud-select" id="set-tod">
            <option value="golden" ${e.timeOfDay === 'golden' ? 'selected' : ''}>Golden Hour</option>
            <option value="daylight" ${e.timeOfDay === 'daylight' ? 'selected' : ''}>Clear Daylight</option>
            <option value="sunset" ${e.timeOfDay === 'sunset' ? 'selected' : ''}>Coastal Sunset</option>
          </select>
        </div>

        <div class="setting-row">
          <div style="display:flex;justify-content:space-between;">
            <span>Outside Temperature</span><span id="set-temp-val">${Math.round(e.ambientTempC)}°C (${Math.round((e.ambientTempC * 9) / 5 + 32)}°F)</span>
          </div>
          <input type="range" id="set-temp" min="-20" max="45" step="1" value="${e.ambientTempC}" />
        </div>

        <div class="setting-row">
          <div style="display:flex;justify-content:space-between;">
            <span>Wind Speed</span><span id="set-wind-val">${e.windSpeed.toFixed(1)} m/s</span>
          </div>
          <input type="range" id="set-wind" min="0" max="15" step="0.5" value="${e.windSpeed}" />
        </div>

        <div class="setting-row">
          <div style="display:flex;justify-content:space-between;">
            <span>Wind Direction</span><span id="set-wdir-val">${Math.round(e.windDirectionDeg)}°</span>
          </div>
          <input type="range" id="set-wdir" min="0" max="355" step="5" value="${e.windDirectionDeg}" />
        </div>

        <label class="setting-row-inline" style="cursor:pointer;">
          <span>Turbulent Wind Gusts</span>
          <input type="checkbox" id="set-gusts" ${e.windGusts ? 'checked' : ''} />
        </label>

        <div class="setting-row">
          <div style="display:flex;justify-content:space-between;">
            <span>FPV Acro Camera Uptilt</span><span id="set-tilt-val">${Math.round(e.fpvCameraTiltDeg)}°</span>
          </div>
          <input type="range" id="set-tilt" min="0" max="45" step="1" value="${e.fpvCameraTiltDeg}" />
        </div>

        <label class="setting-row-inline" style="cursor:pointer;">
          <span>Realistic Battery Drain</span>
          <input type="checkbox" id="set-batt" ${e.batterySimulation ? 'checked' : ''} />
        </label>

        <label class="setting-row-inline" style="cursor:pointer;">
          <span>Require DJI CSC Sticks to Start Motors</span>
          <input type="checkbox" id="set-csc" ${e.requireCscArm ? 'checked' : ''} />
        </label>

        <hr style="border:none;border-top:1px solid rgba(148,163,184,0.18);margin:12px 0;" />

        <label class="setting-row-inline" style="cursor:pointer;">
          <span>Artificial Horizon OSD</span>
          <input type="checkbox" id="set-horizon" ${e.showArtificialHorizon ? 'checked' : ''} />
        </label>

        <label class="setting-row-inline" style="cursor:pointer;">
          <span>Camera Rule-of-Thirds Grid</span>
          <input type="checkbox" id="set-rot" ${e.showRuleOfThirds ? 'checked' : ''} />
        </label>

        <label class="setting-row-inline" style="cursor:pointer;">
          <span>Live Stick Visualizer</span>
          <input type="checkbox" id="set-sticks" ${e.showStickOverlay ? 'checked' : ''} />
        </label>

        <label class="setting-row-inline" style="cursor:pointer;">
          <span>3D Flight Path Trail</span>
          <input type="checkbox" id="set-trail" ${e.showFlightTrail ? 'checked' : ''} />
        </label>

        <label class="setting-row-inline" style="cursor:pointer;">
          <span>DJI Fly Mini-Map Radar</span>
          <input type="checkbox" id="set-minimap" ${e.showMiniMap ? 'checked' : ''} />
        </label>

        <label class="setting-row-inline" style="cursor:pointer;">
          <span>Live Luminance Histogram</span>
          <input type="checkbox" id="set-hist" ${e.showHistogram ? 'checked' : ''} />
        </label>

        <label class="setting-row-inline" style="cursor:pointer;">
          <span>Overexposure Zebra Warnings</span>
          <input type="checkbox" id="set-zebras" ${e.showZebras ? 'checked' : ''} />
        </label>

        <hr style="border:none;border-top:1px solid rgba(148,163,184,0.18);margin:12px 0;" />

        <label class="setting-row-inline" style="cursor:pointer;">
          <span>Motor &amp; Audio Effects</span>
          <input type="checkbox" id="set-sound" ${e.soundEnabled ? 'checked' : ''} />
        </label>

        <div class="setting-row" style="margin-bottom:0;">
          <div style="display:flex;justify-content:space-between;">
            <span>Audio Volume</span><span id="set-vol-val">${Math.round(e.soundVolume * 100)}%</span>
          </div>
          <input type="range" id="set-vol" min="0" max="1" step="0.05" value="${e.soundVolume}" />
        </div>
      </div>
    `;

    const emit = () => this.callbacks.onEnvChanged({ ...this.env });

    this.elSettingsHost.querySelector('#set-close')?.addEventListener('click', () => {
      this.settingsOpen = false;
      this.renderSettingsDrawer();
    });

    this.elSettingsHost.querySelector<HTMLSelectElement>('#set-weather')?.addEventListener('change', (ev) => {
      this.env.weather = (ev.target as HTMLSelectElement).value as WeatherCondition;
      const defaultTemps: Record<WeatherCondition, number> = {
        snow: -5,
        rain: 8,
        overcast: 14,
        partly_cloudy: 21,
        bright_sun: 36,
      };
      this.env.ambientTempC = defaultTemps[this.env.weather];
      const tempSlider = this.elSettingsHost.querySelector<HTMLInputElement>('#set-temp');
      const tempLbl = this.elSettingsHost.querySelector('#set-temp-val');
      if (tempSlider) tempSlider.value = String(this.env.ambientTempC);
      if (tempLbl) {
        tempLbl.textContent = `${Math.round(this.env.ambientTempC)}°C (${Math.round((this.env.ambientTempC * 9) / 5 + 32)}°F)`;
      }
      emit();
    });

    this.elSettingsHost.querySelector<HTMLInputElement>('#set-temp')?.addEventListener('input', (ev) => {
      this.env.ambientTempC = parseFloat((ev.target as HTMLInputElement).value);
      const lbl = this.elSettingsHost.querySelector('#set-temp-val');
      if (lbl) {
        lbl.textContent = `${Math.round(this.env.ambientTempC)}°C (${Math.round((this.env.ambientTempC * 9) / 5 + 32)}°F)`;
      }
      emit();
    });

    this.elSettingsHost.querySelector<HTMLSelectElement>('#set-nd')?.addEventListener('change', (ev) => {
      this.env.ndFilter = (ev.target as HTMLSelectElement).value as NdFilterType;
      emit();
    });

    this.elSettingsHost.querySelector<HTMLSelectElement>('#set-tod')?.addEventListener('change', (ev) => {
      this.env.timeOfDay = (ev.target as HTMLSelectElement).value as TimeOfDay;
      emit();
    });

    this.elSettingsHost.querySelector<HTMLInputElement>('#set-wind')?.addEventListener('input', (ev) => {
      this.env.windSpeed = parseFloat((ev.target as HTMLInputElement).value);
      const lbl = this.elSettingsHost.querySelector('#set-wind-val');
      if (lbl) lbl.textContent = `${this.env.windSpeed.toFixed(1)} m/s`;
      emit();
    });

    this.elSettingsHost.querySelector<HTMLInputElement>('#set-wdir')?.addEventListener('input', (ev) => {
      this.env.windDirectionDeg = parseFloat((ev.target as HTMLInputElement).value);
      const lbl = this.elSettingsHost.querySelector('#set-wdir-val');
      if (lbl) lbl.textContent = `${Math.round(this.env.windDirectionDeg)}°`;
      emit();
    });

    this.elSettingsHost.querySelector<HTMLInputElement>('#set-tilt')?.addEventListener('input', (ev) => {
      this.env.fpvCameraTiltDeg = parseFloat((ev.target as HTMLInputElement).value);
      const lbl = this.elSettingsHost.querySelector('#set-tilt-val');
      if (lbl) lbl.textContent = `${Math.round(this.env.fpvCameraTiltDeg)}°`;
      emit();
    });

    this.elSettingsHost.querySelector<HTMLInputElement>('#set-vol')?.addEventListener('input', (ev) => {
      this.env.soundVolume = parseFloat((ev.target as HTMLInputElement).value);
      const lbl = this.elSettingsHost.querySelector('#set-vol-val');
      if (lbl) lbl.textContent = `${Math.round(this.env.soundVolume * 100)}%`;
      emit();
    });

    const bindChk = (sel: string, key: keyof EnvironmentSettings) => {
      this.elSettingsHost.querySelector<HTMLInputElement>(sel)?.addEventListener('change', (ev) => {
        (this.env as unknown as Record<string, boolean>)[key] = (ev.target as HTMLInputElement).checked;
        emit();
      });
    };

    bindChk('#set-gusts', 'windGusts');
    bindChk('#set-batt', 'batterySimulation');
    bindChk('#set-csc', 'requireCscArm');
    bindChk('#set-horizon', 'showArtificialHorizon');
    bindChk('#set-rot', 'showRuleOfThirds');
    bindChk('#set-sticks', 'showStickOverlay');
    bindChk('#set-trail', 'showFlightTrail');
    bindChk('#set-minimap', 'showMiniMap');
    bindChk('#set-hist', 'showHistogram');
    bindChk('#set-zebras', 'showZebras');
    bindChk('#set-sound', 'soundEnabled');
  }

  public update(params: {
    state: DroneState;
    cameraMode: CameraMode;
    input: ControlInput;
    gamepad: GamepadSnapshot;
    stickMode: StickMode;
    course: CourseStatus;
    env: EnvironmentSettings;
    paused: boolean;
    activeGateScreenPos: { x: number; y: number; visible: boolean; distance: number; label: string } | null;
    cineCoach: CinematicCoachState;
    cineSubjectScreenPos: { x: number; y: number; visible: boolean } | null;
    propwashIntensity: number;
    armHoldProgress: number;
    exposure: ExposureReadout;
    peopleTooClose: boolean;
    peopleWaving: boolean;
    gates: RaceGate[];
    pads: LandingPad[];
    peopleMarkers: Array<{ x: number; z: number; ducking: boolean }>;
    vehicleMarkers: Array<{ x: number; z: number; kind: 'car' | 'boat' }>;
    customItemCount: number;
    isRecordingVideo: boolean;
    recordElapsedSec: number;
    replay: ReplayStatus;
    ghostActive: boolean;
    ghostDistanceM: number | null;
    activeTrack: { active: boolean; x: number; y: number; visible: boolean; label: string; distanceM: number } | null;
    sourceCanvas: HTMLCanvasElement;
    dt: number;
  }): void {
    const {
      state,
      cameraMode,
      input,
      gamepad,
      stickMode,
      course,
      env,
      paused,
      activeGateScreenPos,
      cineCoach,
      cineSubjectScreenPos,
      propwashIntensity,
      armHoldProgress,
      exposure,
      peopleTooClose,
      peopleWaving,
      gates,
      pads,
      peopleMarkers,
      vehicleMarkers,
      customItemCount,
      isRecordingVideo,
      recordElapsedSec,
      replay,
      ghostActive,
      ghostDistanceM,
      activeTrack,
      sourceCanvas,
      dt,
    } = params;
    this.env = env;

    // Flight mode button highlights
    this.elModeBtns.forEach((btn) => {
      const m = btn.dataset.mode as FlightMode;
      btn.className = m === state.flightMode ? `hud-btn active-${m}` : 'hud-btn';
    });

    // Camera mode button highlights
    this.elCamBtns.forEach((btn) => {
      const c = btn.dataset.cam as CameraMode;
      btn.className = c === cameraMode ? 'hud-btn active' : 'hud-btn';
    });

    if (this.elProfileSelect.value !== env.droneProfile) {
      this.elProfileSelect.value = env.droneProfile;
    }

    if (this.elScenarioSelect.value !== course.scenario) {
      this.elScenarioSelect.value = course.scenario;
    }

    // RTH & Pause button state
    this.elRthBtn.className = state.rthActive ? 'hud-btn warn-active' : 'hud-btn';
    this.elPauseBtn.textContent = paused ? 'Resume' : 'Pause';

    // Controller pill
    if (gamepad.connected) {
      this.elCtrlDot.className = 'status-dot connected';
      this.elCtrlLabel.textContent = gamepad.isDJI ? 'DJI RC Connected' : 'Gamepad Connected';
    } else {
      this.elCtrlDot.className = 'status-dot';
      this.elCtrlLabel.textContent = 'Keyboard (Plug DJI RC)';
    }

    // Rule of thirds, Artificial horizon & DJI Camera OSD
    const inFpvView = cameraMode === 'fpv';
    this.elRotGrid.style.display = env.showRuleOfThirds && inFpvView ? 'block' : 'none';
    this.elHorizonSvg.style.display = env.showArtificialHorizon && inFpvView ? 'block' : 'none';
    this.elGimbalBadge.style.display = 'flex';
    this.elCamOsd.style.display = 'flex';
    this.elOsdShutter.textContent = exposure.shutterLabel;
    this.elOsdIso.textContent = course.scenario === 'night_city' ? 'ISO 1600' : 'ISO 100';
    this.elOsdNdBtn.textContent = exposure.ndLabel;
    this.elOsdWeatherBtn.textContent = WEATHER_LABELS[env.weather];
    this.elBuilderCount.textContent = String(customItemCount);

    this.miniMap.update({
      visible: env.showMiniMap,
      state,
      gates,
      activeGateIndex: course.activeGateIndex,
      pads,
      people: peopleMarkers,
      vehicles: vehicleMarkers,
    });

    // Live Luminance Histogram & Overexposure Zebras
    this.histogram.update(dt, env.showHistogram, sourceCanvas, exposure.toneMappingExposure);
    this.elZebraOverlay.style.display =
      env.showZebras && exposure.status === 'over' && cameraMode === 'fpv' ? 'block' : 'none';

    // Video REC button live timer
    if (isRecordingVideo) {
      const rm = Math.floor(recordElapsedSec / 60);
      const rs = Math.floor(recordElapsedSec % 60);
      this.elRecBtn.innerHTML = `<span class="rec-dot"></span>${String(rm).padStart(2, '0')}:${String(rs).padStart(2, '0')}`;
      this.elRecBtn.className = 'hud-btn rec-btn-active';
    } else {
      this.elRecBtn.innerHTML = '<span class="rec-dot"></span>REC';
      this.elRecBtn.className = 'hud-btn';
    }

    // ActiveTrack HUD button & green target bounding box
    const trackOn = Boolean(activeTrack?.active);
    this.elTrackBtn.className = trackOn ? 'hud-btn active-normal' : 'hud-btn';
    if (activeTrack && activeTrack.active && activeTrack.visible) {
      this.elActiveTrackBox.style.display = 'block';
      this.elActiveTrackBox.style.left = `${activeTrack.x}px`;
      this.elActiveTrackBox.style.top = `${activeTrack.y}px`;
      this.elActiveTrackLabel.textContent = `TRACK · ${activeTrack.label} · ${Math.round(activeTrack.distanceM)}m`;
    } else {
      this.elActiveTrackBox.style.display = 'none';
    }

    // Instant 30s Replay bar
    this.elReplayBtn.className = replay.active ? 'hud-btn active' : 'hud-btn';
    this.elReplayBar.style.display = replay.active ? 'flex' : 'none';
    if (replay.active) {
      this.elReplayFill.style.width = `${Math.round(replay.progress * 100)}%`;
      this.elReplayTime.textContent = `${replay.currentSec.toFixed(1)}s / ${replay.durationSec.toFixed(1)}s`;
      this.elReplaySlowBtn.textContent = replay.slowMo ? '0.5× ON' : '0.5×';
    }

    // Course Ghost Pacer status
    this.elCourseGhost.textContent = ghostActive
      ? `LIVE (${ghostDistanceM !== null ? `${ghostDistanceM.toFixed(1)}m` : '--'})`
      : course.bestLapTimeSec !== null
        ? 'READY'
        : '--';

    if (exposure.status === 'over') {
      this.elOsdEv.textContent = `${exposure.evLabel} OVER (Try ${ND_LABELS[exposure.recommendedNd]})`;
      this.elOsdEv.style.color = '#f87171';
    } else if (exposure.status === 'under') {
      this.elOsdEv.textContent = `${exposure.evLabel} DARK (Try ${ND_LABELS[exposure.recommendedNd]})`;
      this.elOsdEv.style.color = '#fbbf24';
    } else {
      this.elOsdEv.textContent = `${exposure.evLabel} OPTIMAL`;
      this.elOsdEv.style.color = '#4ade80';
    }

    this.elPropwashPill.style.display = propwashIntensity > 0.25 ? 'inline' : 'none';
    this.elPeopleWarn.style.display = peopleTooClose ? 'inline' : 'none';
    this.elPeopleWave.style.display = !peopleTooClose && peopleWaving ? 'inline' : 'none';

    if (env.showArtificialHorizon && inFpvView) {
      this.tmpEuler.setFromQuaternion(state.quaternion, 'YXZ');
      const pitchDeg = THREE.MathUtils.radToDeg(this.tmpEuler.x);
      const rollDeg = THREE.MathUtils.radToDeg(this.tmpEuler.z);
      // In camera-stabilized modes, gimbal counters pitch/roll slightly; show true craft attitude for pilot awareness
      const pitchPx = THREE.MathUtils.clamp(pitchDeg * 3.0, -110, 110);
      this.elHorizonGroup.setAttribute(
        'transform',
        `rotate(${(-rollDeg).toFixed(1)}) translate(0 ${pitchPx.toFixed(1)})`
      );
    }

    // Gimbal indicator (-90..+45)
    const gDeg = Math.round(state.gimbalPitchDeg);
    this.elGimbalVal.textContent = `${gDeg > 0 ? '+' : ''}${gDeg}°`;
    const gPct = THREE.MathUtils.clamp(THREE.MathUtils.mapLinear(state.gimbalPitchDeg, 45, -90, 0, 100), 0, 100);
    this.elGimbalThumb.style.top = `${gPct}%`;

    // Next gate 3D waypoint indicator
    if (activeGateScreenPos && activeGateScreenPos.visible) {
      this.elWaypoint.style.display = 'flex';
      this.elWaypoint.style.left = `${activeGateScreenPos.x}px`;
      this.elWaypoint.style.top = `${activeGateScreenPos.y}px`;
      this.elWaypointLabel.textContent = `${activeGateScreenPos.label} · ${Math.round(activeGateScreenPos.distance)}m`;
    } else {
      this.elWaypoint.style.display = 'none';
    }

    // Course card
    this.elCourseGate.textContent =
      course.totalGates > 0 ? `${course.activeGateIndex + 1} / ${course.totalGates}` : '--';
    this.elCourseTime.textContent = `${course.currentLapTimeSec.toFixed(2)}s`;
    this.elCourseBest.textContent =
      course.bestLapTimeSec !== null ? `${course.bestLapTimeSec.toFixed(2)}s` : '--';
    this.elCourseLanding.textContent =
      course.lastLandingScore !== null
        ? `${course.lastLandingScore}% (Best ${course.bestLandingScore}%)`
        : '--';

    // Telemetry
    const alt = Math.max(0, state.position.y - 0.12);
    const horizSpd = Math.hypot(state.velocity.x, state.velocity.z);
    const homeDx = state.homePosition.x - state.position.x;
    const homeDz = state.homePosition.z - state.position.z;
    const homeDist = Math.hypot(homeDx, homeDz);

    this.elAlt.textContent = alt.toFixed(1);
    this.elSpd.textContent = horizSpd.toFixed(1);
    this.elSpdMph.textContent = `(${Math.round(horizSpd * 2.23694)} mph)`;
    this.elVspd.textContent = `${state.velocity.y >= 0 ? '+' : ''}${state.velocity.y.toFixed(1)}`;
    this.elDist.textContent = homeDist.toFixed(1);

    // Home arrow relative to drone heading
    this.tmpEuler.setFromQuaternion(state.quaternion, 'YXZ');
    const bearingToHome = Math.atan2(-homeDx, -homeDz);
    const relBearingDeg = THREE.MathUtils.radToDeg(this.tmpEuler.y - bearingToHome);
    this.elHomeArrow.style.transform = `rotate(${relBearingDeg.toFixed(0)}deg)`;

    const windMag = Math.hypot(state.windVector.x, state.windVector.z);
    this.elWind.textContent =
      env.windSpeed < 0.1
        ? 'Calm (0.0 m/s)'
        : `${windMag.toFixed(1)} m/s · ${String(Math.round(env.windDirectionDeg)).padStart(3, '0')}°`;

    // Battery & Power (including live Weather/Wind thermal health!)
    const profileSpec = DRONE_PROFILES[env.droneProfile];
    this.elBattLabel.textContent = profileSpec.batteryLabel;
    this.elBattHealth.textContent = state.batteryHealthLabel;
    this.elBattHealth.style.color =
      state.batteryHealthLabel === 'OPTIMAL'
        ? '#4ade80'
        : state.batteryHealthLabel === 'COLD BATT'
          ? '#67e8f9'
          : state.batteryHealthLabel === 'WIND LOAD'
            ? '#fbbf24'
            : '#f87171';

    const batt = Math.round(state.batteryPercent);
    this.elBattPct.textContent = `${batt}%`;
    this.elBattFill.style.width = `${batt}%`;
    const battColor = batt > 35 ? '#22c55e' : batt > 18 ? '#f59e0b' : '#ef4444';
    this.elBattFill.style.backgroundColor = battColor;
    this.elBattPct.style.color = battColor;
    this.elBattVolts.textContent = `${state.batteryVoltage.toFixed(1)}V`;
    this.elBattAmps.textContent = `${state.currentAmps.toFixed(1)}A`;
    this.elBattTemp.textContent = `${Math.round(state.batteryTempC)}°C`;
    const remMins = Math.floor(state.estimatedRemainingSec / 60);
    const remSecs = Math.floor(state.estimatedRemainingSec % 60);
    this.elFlightTime.textContent = `~${String(remMins).padStart(2, '0')}:${String(remSecs).padStart(2, '0')} left`;

    // Dual-stick visualizer
    this.elStickOverlay.style.display = env.showStickOverlay ? 'flex' : 'none';
    if (env.showStickOverlay) {
      this.elLeftDot.style.left = `${((input.leftStickX + 1) * 0.5) * 100}%`;
      this.elLeftDot.style.top = `${((1 - input.leftStickY) * 0.5) * 100}%`;
      this.elRightDot.style.left = `${((input.rightStickX + 1) * 0.5) * 100}%`;
      this.elRightDot.style.top = `${((1 - input.rightStickY) * 0.5) * 100}%`;

      this.elKbHint.textContent =
        input.source === 'gamepad'
          ? `${stickMode.toUpperCase()} · ${gamepad.isDJI ? 'DJI RC Active' : 'Gamepad Active'} · Press Calibrate to customize`
          : 'W/S Thr · A/D Yaw · Arrows Pitch/Roll · Q/E Gimbal · 1-4 Mode · C Cam · H RTH · R Reset';
    }

    // Center state banners
    this.elCrashBanner.style.display = state.crashed ? 'block' : 'none';
    if (state.crashed) {
      this.elCrashReason.textContent = state.crashReason || 'Impact detected';
    }

    this.elRthBanner.style.display = state.rthActive && !state.crashed ? 'block' : 'none';
    if (state.rthActive) {
      this.elRthPhase.textContent =
        state.rthPhase === 'ascending'
          ? 'Climbing to safe altitude (26m)...'
          : state.rthPhase === 'returning'
            ? 'Returning to Home Pad...'
            : 'Landing gently...';
    }

    this.elPauseBanner.style.display = paused && !state.crashed ? 'block' : 'none';
    const showArmPrompt = !state.armed && !state.crashed && !paused;
    this.elArmBanner.style.display = showArmPrompt ? 'block' : 'none';
    if (showArmPrompt) {
      this.elArmProgressFill.style.width = `${Math.round(armHoldProgress * 100)}%`;
    }

    // Cinematic Shot Coach HUD & Director's Scorecard
    if (cineCoach.active && cineCoach.lesson) {
      this.elCinePanel.style.display = 'block';
      this.elCineTitle.textContent = cineCoach.lesson.title;
      const pct = Math.round(cineCoach.progress * 100);
      this.elCinePct.textContent = `${pct}%`;
      this.elCineBar.style.width = `${pct}%`;
      this.elCineFrame.textContent = `${cineCoach.framingScore}%`;
      this.elCineSmooth.textContent = `${cineCoach.smoothnessScore}%`;
      this.elCinePath.textContent = `${cineCoach.pathScore}%`;
      this.elCineTip.textContent = cineCoach.liveTip;
      this.elCineTip.className = `cine-tip-box ${cineCoach.framingQuality}`;

      const showFraming =
        !cineCoach.completed &&
        cameraMode === 'fpv' &&
        cineCoach.lesson.gimbalTargetStartDeg === undefined;
      this.elCineFramingBox.style.display = showFraming ? 'block' : 'none';
      this.elCineFramingBox.className = `cine-framing-box ${cineCoach.framingQuality}`;

      if (showFraming && cineSubjectScreenPos && cineSubjectScreenPos.visible) {
        this.elCineSubjectMarker.style.display = 'block';
        this.elCineSubjectMarker.style.left = `${cineSubjectScreenPos.x}px`;
        this.elCineSubjectMarker.style.top = `${cineSubjectScreenPos.y}px`;
      } else {
        this.elCineSubjectMarker.style.display = 'none';
      }

      if (cineCoach.completed && !state.crashed) {
        this.elCineScorecard.style.display = 'block';
        this.elCineScoreGrade.textContent = cineCoach.grade ?? 'A';
        this.elCineScoreTitle.textContent = `${cineCoach.lesson.title} · ${cineCoach.overallScore}%`;
        this.elCineScoreBreakdown.textContent = `Framing ${cineCoach.framingScore}% · Smooth ${cineCoach.smoothnessScore}% · Path ${cineCoach.pathScore}%`;
      } else {
        this.elCineScorecard.style.display = 'none';
      }
    } else {
      this.elCinePanel.style.display = 'none';
      this.elCineFramingBox.style.display = 'none';
      this.elCineSubjectMarker.style.display = 'none';
      this.elCineScorecard.style.display = 'none';
    }
  }
}
