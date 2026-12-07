import * as THREE from 'three';

export type FlightMode = 'cine' | 'normal' | 'sport' | 'acro';
export type CameraMode = 'fpv' | 'chase' | 'los';
export type StickMode = 'mode1' | 'mode2' | 'mode3';
export type ScenarioId =
  | 'park'
  | 'racing'
  | 'technical'
  | 'cinematic'
  | 'bando'
  | 'mountain'
  | 'night_city';
export type ControllerPresetId =
  | 'dji_fpv_rc3'
  | 'dji_fpv_rc3_std'
  | 'dji_fpv_rc2'
  | 'standard_gamepad'
  | 'custom';

export type ControlChannel =
  | 'throttle'
  | 'yaw'
  | 'pitch'
  | 'roll'
  | 'gimbal'
  | 'modeSwitch';

export interface AxisCalibration {
  axisIndex: number; // -1 if unbound
  min: number;
  center: number;
  max: number;
  inverted: boolean;
}

export type DigitalTrigger =
  | { type: 'none' }
  | { type: 'gamepad_button'; index: number }
  | { type: 'gamepad_button_neither'; indexA: number; indexB: number } // Middle pos of 3-way DJI switch when both A & B are OFF!
  | { type: 'gamepad_axis'; index: number; targetValue: number }
  | { type: 'hid_bit'; reportId: number; byteIndex: number; bitMask: number; expectedSet: boolean }
  | { type: 'hid_masked_val'; reportId: number; byteIndex: number; mask: number; value: number };

export interface ButtonBindings {
  rth: DigitalTrigger;
  reset: DigitalTrigger;
  cameraToggle: DigitalTrigger;
  gimbalUp: DigitalTrigger;
  gimbalDown: DigitalTrigger;
  gimbalSnap: DigitalTrigger;
  quickFlip: DigitalTrigger;
  drift180: DigitalTrigger;
  turtleFlip: DigitalTrigger;
  modeNormal: DigitalTrigger;
  modeSport: DigitalTrigger;
  modeAcro: DigitalTrigger;
  pause: DigitalTrigger;
}

export interface AcroRates {
  rollMaxDegPerSec: number;
  pitchMaxDegPerSec: number;
  yawMaxDegPerSec: number;
  expo: number; // 0..0.85
}

export interface ControllerConfig {
  preset: ControllerPresetId;
  stickMode: StickMode;
  throttleSelfCentering: boolean; // true = spring ON (Normal/Cine feel), false = spring OFF (Manual/Acro stick)
  deadzone: number; // 0..0.2
  stabilizedExpo: number; // 0..0.8
  throttleMid: number; // 0.2..0.65 (hover sweet spot for Acro throttle expo)
  throttleExpo: number; // 0..0.75 (softens sensitivity around hover throttle)
  acroRates: AcroRates;
  axes: Record<ControlChannel, AxisCalibration>;
  buttons: ButtonBindings;
}

export interface ControlInput {
  /** Normalized throttle: -1..+1 when self-centering, 0..1 mapped internally as well */
  throttleRaw: number; // -1 (bottom) to +1 (top)
  /** Normalized 0..1 throttle for acro/thrust computation */
  throttle01: number;
  yaw: number; // -1 (left) to +1 (right)
  pitch: number; // -1 (back/pull) to +1 (forward/push)
  roll: number; // -1 (left) to +1 (right)
  gimbalDelta: number; // -1..+1 rate or absolute dial
  gimbalAbsolute: number | null; // -1..+1 if bound to an axis
  /** Raw physical left/right stick positions for on-screen stick overlay */
  leftStickX: number;
  leftStickY: number;
  rightStickX: number;
  rightStickY: number;
  /** Physical mode switch reading, if bound */
  modeSwitchMode: FlightMode | null;
  /** Source currently active */
  source: 'gamepad' | 'keyboard';
}

export type TimeOfDay = 'golden' | 'daylight' | 'sunset';
export type WeatherCondition = 'bright_sun' | 'partly_cloudy' | 'overcast' | 'rain' | 'snow';
export type NdFilterType = 'none' | 'nd8' | 'nd16' | 'nd32' | 'nd64';
export type DroneProfileId = 'avata' | 'avata2' | 'neo' | 'mini4pro' | 'fpv5';

export interface EnvironmentSettings {
  droneProfile: DroneProfileId;
  timeOfDay: TimeOfDay;
  weather: WeatherCondition;
  ambientTempC: number; // -20..45 Celsius outside air temperature
  ndFilter: NdFilterType;
  windSpeed: number; // m/s (0..15)
  windDirectionDeg: number; // 0..360 (direction wind blows FROM)
  windGusts: boolean;
  fpvCameraTiltDeg: number; // 0..45 degrees uptilt for FPV/Acro
  batterySimulation: boolean;
  requireCscArm: boolean; // Official DJI Combination Stick Command to start motors on pad
  showArtificialHorizon: boolean;
  showRuleOfThirds: boolean;
  showStickOverlay: boolean;
  showFlightTrail: boolean;
  showMiniMap: boolean;
  showHistogram: boolean;
  showZebras: boolean;
  soundEnabled: boolean;
  soundVolume: number; // 0..1
}

export interface DroneState {
  position: THREE.Vector3;
  velocity: THREE.Vector3;
  quaternion: THREE.Quaternion;
  angularVelocity: THREE.Vector3; // local body rad/s
  motorRpms: [number, number, number, number]; // normalized 0..1 per motor
  gimbalPitchDeg: number; // -90 (straight down) to +20 (slightly up)
  batteryPercent: number; // 0..100
  batteryVoltage: number; // pack voltage
  batteryTempC: number; // pack temperature in Celsius
  batteryHealthLabel: 'OPTIMAL' | 'COLD BATT' | 'HIGH TEMP' | 'WIND LOAD' | 'LOW BATT';
  estimatedRemainingSec: number; // dynamic remaining flight time based on live drain
  currentAmps: number;
  flightTimeSec: number;
  armed: boolean;
  crashed: boolean;
  crashReason: string;
  grounded: boolean;
  rthActive: boolean;
  rthPhase: 'idle' | 'ascending' | 'returning' | 'descending';
  flightMode: FlightMode;
  homePosition: THREE.Vector3;
  windVector: THREE.Vector3; // current instantaneous wind velocity in world m/s
}

export interface ObstacleBox {
  type: 'box';
  min: THREE.Vector3;
  max: THREE.Vector3;
  label?: string;
}

export interface ObstacleCylinder {
  type: 'cylinder';
  center: THREE.Vector3; // x, base y, z
  radius: number;
  height: number;
  label?: string;
}

export type WorldObstacle = ObstacleBox | ObstacleCylinder;

export interface LandingPad {
  id: string;
  name: string;
  position: THREE.Vector3; // top surface center
  radius: number;
  difficulty: 'Easy' | 'Medium' | 'Hard';
}

export interface RaceGate {
  id: number;
  position: THREE.Vector3; // center of opening
  normal: THREE.Vector3; // unit forward direction of gate
  right: THREE.Vector3; // unit local right vector of gate plane
  up: THREE.Vector3; // unit local up vector of gate plane
  width: number;
  height: number;
  rotationY: number;
  pitchX?: number;
  rollZ?: number;
  tag?: string; // e.g. "CLIMB UP", "DIVE DOWN", "SPLIT-S"
}

export interface CourseStatus {
  scenario: ScenarioId;
  activeGateIndex: number;
  totalGates: number;
  lapNumber: number;
  currentLapTimeSec: number;
  bestLapTimeSec: number | null;
  lastSplitTimeSec: number | null;
  raceRunning: boolean;
  landingsCompleted: number;
  bestLandingScore: number;
  lastLandingScore: number | null;
  lastLandingPadName: string | null;
}
