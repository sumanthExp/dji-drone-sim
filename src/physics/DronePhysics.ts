import * as THREE from 'three';
import {
  AcroRates,
  ControlInput,
  DroneProfileId,
  DroneState,
  EnvironmentSettings,
  FlightMode,
  WorldObstacle,
} from '../types';
import { DRONE_PROFILES, DroneProfileSpec, StabilizedModeSpec } from './DroneProfiles';

const GRAVITY = 9.81;
const DRONE_RADIUS = 0.26;
const DRONE_HALF_HEIGHT = 0.12;
const FIXED_DT = 1 / 240;

export type QuickTrickType = 'frontflip' | 'backflip' | 'roll_left' | 'roll_right' | 'drift_180';

export interface PhysicsStepResult {
  justCrashed: boolean;
  justLanded: boolean;
  justArmed: boolean;
  justDisarmed: boolean;
  landingVerticalSpeed: number;
}

export class DronePhysics {
  public state: DroneState;
  public propwashIntensity = 0; // 0..1 intensity when descending through own downwash
  public armHoldProgress = 0; // 0..1 progress while holding DJI CSC sticks to start motors
  private disarmHoldSec = 0;
  private postArmLockout = false; // waits for CSC stick release before applying Acro rates/thrust
  private postArmTimerSec = 0;
  private profile: DroneProfileSpec = DRONE_PROFILES.avata2;
  private accumulator = 0;
  private simTime = 0;
  private wasGrounded = true;
  private targetYawRad = 0;

  // Easy-ACRO trick state (allows crisp 360 flips/rolls even in stabilized modes)
  private activeTrick: {
    type: QuickTrickType;
    elapsed: number;
    duration: number;
    startQuat: THREE.Quaternion;
    axis: THREE.Vector3;
    direction: number;
  } | null = null;

  // Reusable scratch vectors/quaternions to keep 240Hz loop allocation-free
  private readonly tmpUp = new THREE.Vector3();
  private readonly tmpForward = new THREE.Vector3();
  private readonly tmpRight = new THREE.Vector3();
  private readonly tmpAccel = new THREE.Vector3();
  private readonly tmpRelVel = new THREE.Vector3();
  private readonly tmpDeltaQ = new THREE.Quaternion();
  private readonly tmpAxis = new THREE.Vector3();
  private readonly tmpTargetQ = new THREE.Quaternion();
  private readonly tmpEuler = new THREE.Euler(0, 0, 0, 'YXZ');

  constructor(homePosition = new THREE.Vector3(0, 0, 0), profileId: DroneProfileId = 'avata2') {
    this.profile = DRONE_PROFILES[profileId];
    this.state = this.createInitialState(homePosition);
  }

  public setProfile(profileId: DroneProfileId): void {
    this.profile = DRONE_PROFILES[profileId];
    // Refresh battery voltage immediately to match selected cell count
    this.state.batteryVoltage =
      this.profile.batteryEmptyVolts +
      (this.profile.batteryFullVolts - this.profile.batteryEmptyVolts) *
        Math.pow(this.state.batteryPercent / 100, 0.82);
  }

  public getProfile(): DroneProfileSpec {
    return this.profile;
  }

  private createInitialState(homePos: THREE.Vector3, startArmed = false): DroneState {
    return {
      position: new THREE.Vector3(homePos.x, homePos.y + DRONE_HALF_HEIGHT, homePos.z),
      velocity: new THREE.Vector3(),
      quaternion: new THREE.Quaternion(),
      angularVelocity: new THREE.Vector3(),
      motorRpms: startArmed ? [0.12, 0.12, 0.12, 0.12] : [0, 0, 0, 0],
      gimbalPitchDeg: 0,
      batteryPercent: 100,
      batteryVoltage: this.profile.batteryFullVolts,
      batteryTempC: 22,
      batteryHealthLabel: 'OPTIMAL',
      estimatedRemainingSec: 960,
      currentAmps: startArmed ? 2.4 : 0.6,
      flightTimeSec: 0,
      armed: startArmed,
      crashed: false,
      crashReason: '',
      grounded: true,
      rthActive: false,
      rthPhase: 'idle',
      flightMode: 'normal',
      homePosition: homePos.clone(),
      windVector: new THREE.Vector3(),
    };
  }

  public reset(homePosition?: THREE.Vector3, keepFlightMode = true, startArmed = false): void {
    const mode = this.state.flightMode;
    const home = homePosition ? homePosition.clone() : this.state.homePosition.clone();
    this.state = this.createInitialState(home, startArmed);
    if (keepFlightMode) {
      this.state.flightMode = mode;
    }
    this.accumulator = 0;
    this.armHoldProgress = 0;
    this.disarmHoldSec = 0;
    this.postArmLockout = false;
    this.postArmTimerSec = 0;
    this.wasGrounded = true;
    this.targetYawRad = 0;
    this.activeTrick = null;
  }

  public armMotors(): boolean {
    if (this.state.crashed || this.state.armed) return false;
    this.state.armed = true;
    this.armHoldProgress = 0;
    this.disarmHoldSec = 0;
    return true;
  }

  public disarmMotors(): boolean {
    if (!this.state.armed || !this.state.grounded) return false;
    this.state.armed = false;
    this.state.motorRpms = [0, 0, 0, 0];
    this.armHoldProgress = 0;
    this.disarmHoldSec = 0;
    return true;
  }

  public forceCrash(reason: string): void {
    if (this.state.crashed) return;
    this.state.crashed = true;
    this.state.crashReason = reason;
    this.state.rthActive = false;
    this.state.rthPhase = 'idle';
    this.state.motorRpms = [0, 0, 0, 0];
    this.state.velocity.multiplyScalar(0.35);
    this.state.angularVelocity.set(4, 3, -5);
  }

  public teleportToPose(position: THREE.Vector3, yawRad: number, gimbalPitchDeg: number): void {
    const s = this.state;
    s.position.copy(position);
    s.velocity.set(0, 0, 0);
    s.angularVelocity.set(0, 0, 0);
    this.targetYawRad = yawRad;
    s.quaternion.setFromEuler(new THREE.Euler(0, yawRad, 0, 'YXZ'));
    s.gimbalPitchDeg = gimbalPitchDeg;
    s.crashed = false;
    s.crashReason = '';
    s.grounded = position.y <= DRONE_HALF_HEIGHT + 0.05;
    s.armed = !s.grounded;
    if (!s.armed) s.motorRpms = [0, 0, 0, 0];
    s.rthActive = false;
    s.rthPhase = 'idle';
    s.batteryPercent = 100;
    this.activeTrick = null;
    this.armHoldProgress = 0;
    this.disarmHoldSec = 0;
    this.postArmLockout = false;
    this.postArmTimerSec = 0;
    this.wasGrounded = s.grounded;
  }

  public isPerformingTrick(): boolean {
    return this.activeTrick !== null;
  }

  public triggerQuickTrick(type: QuickTrickType): boolean {
    const s = this.state;
    const minAlt = type === 'drift_180' ? 0.65 : 1.8;
    if (s.crashed || s.grounded || s.position.y < minAlt) return false;
    if (this.activeTrick) return false;

    s.rthActive = false;
    s.rthPhase = 'idle';

    if (type === 'drift_180') {
      // DJI Avata 2 Easy-ACRO 180° Drift: carry forward slide momentum while whipping 180° yaw!
      const horizSpeed = Math.hypot(s.velocity.x, s.velocity.z);
      if (horizSpeed < 5.5) {
        const fwd = new THREE.Vector3(0, 0, -1).applyQuaternion(s.quaternion);
        fwd.y = 0;
        if (fwd.lengthSq() > 0.001) {
          fwd.normalize();
          s.velocity.x = fwd.x * 7.5;
          s.velocity.z = fwd.z * 7.5;
        }
      }
      this.activeTrick = {
        type,
        elapsed: 0,
        duration: 0.66,
        startQuat: s.quaternion.clone(),
        axis: new THREE.Vector3(0, 1, 0),
        direction: 1,
      };
      return true;
    }

    // Give a realistic upward pop before executing a crisp 360° rotation
    s.velocity.y = Math.max(s.velocity.y + 3.6, 4.2);

    const axis =
      type === 'frontflip' || type === 'backflip'
        ? new THREE.Vector3(1, 0, 0)
        : new THREE.Vector3(0, 0, 1);
    const direction = type === 'frontflip' || type === 'roll_right' ? -1 : 1;

    this.activeTrick = {
      type,
      elapsed: 0,
      duration: 0.56,
      startQuat: s.quaternion.clone(),
      axis,
      direction,
    };
    return true;
  }

  public turtleFlip(): boolean {
    const s = this.state;
    if (!s.crashed) return false;
    // DJI Turtle Mode: flip back upright in place with a small hop!
    s.crashed = false;
    s.crashReason = '';
    this.tmpEuler.setFromQuaternion(s.quaternion, 'YXZ');
    this.targetYawRad = this.tmpEuler.y;
    s.quaternion.setFromEuler(new THREE.Euler(0, this.targetYawRad, 0, 'YXZ'));
    s.angularVelocity.set(0, 0, 0);
    s.velocity.set(0, 2.2, 0);
    s.position.y = Math.max(s.position.y + 0.25, DRONE_HALF_HEIGHT + 0.25);
    s.grounded = false;
    this.activeTrick = null;
    return true;
  }

  public setFlightMode(mode: FlightMode, fpvDefaultTiltDeg = 20): void {
    if (this.state.flightMode === mode) return;
    this.state.flightMode = mode;
    // Sync target yaw to current heading when entering stabilized mode from acro
    this.tmpEuler.setFromQuaternion(this.state.quaternion, 'YXZ');
    this.targetYawRad = this.tmpEuler.y;
    if (mode === 'acro') {
      this.state.rthActive = false;
      this.state.rthPhase = 'idle';
      // Start at default FPV uptilt, then allow live controller gimbal dial adjustments!
      this.state.gimbalPitchDeg = fpvDefaultTiltDeg;
    } else if (this.state.gimbalPitchDeg > 20) {
      this.state.gimbalPitchDeg = 0;
    }
  }

  public snapGimbalAngle(): number {
    // Cycle DJI-style gimbal presets: 0° -> -45° -> -90° -> +20° -> 0°
    const cur = this.state.gimbalPitchDeg;
    let next = 0;
    if (cur > -20 && cur <= 10) next = -45;
    else if (cur <= -20 && cur > -70) next = -90;
    else if (cur <= -70) next = 20;
    else next = 0;
    this.state.gimbalPitchDeg = next;
    return next;
  }

  public aimGimbalAndYawAt(targetPos: THREE.Vector3, dt: number): void {
    const s = this.state;
    if (s.crashed || s.flightMode === 'acro') return;
    const dx = targetPos.x - s.position.x;
    const dy = targetPos.y - s.position.y;
    const dz = targetPos.z - s.position.z;
    const horizDist = Math.hypot(dx, dz);
    if (horizDist < 0.5) return;

    // Smoothly turn drone yaw toward the tracked moving vehicle
    const desiredYaw = Math.atan2(-dx, -dz);
    const diff = Math.atan2(
      Math.sin(desiredYaw - this.targetYawRad),
      Math.cos(desiredYaw - this.targetYawRad)
    );
    this.targetYawRad += diff * Math.min(1, dt * 4.5);

    // Smoothly tilt gimbal pitch onto the target
    const desiredPitchDeg = THREE.MathUtils.clamp(
      THREE.MathUtils.radToDeg(Math.atan2(dy, horizDist)),
      -85,
      20
    );
    s.gimbalPitchDeg = THREE.MathUtils.lerp(
      s.gimbalPitchDeg,
      desiredPitchDeg,
      Math.min(1, dt * 6.0)
    );
  }

  public toggleRTH(): boolean {
    if (this.state.crashed) return false;
    if (this.state.rthActive) {
      this.state.rthActive = false;
      this.state.rthPhase = 'idle';
      return false;
    }
    if (this.state.grounded && this.state.position.distanceTo(this.state.homePosition) < 2) {
      return false;
    }
    this.state.rthActive = true;
    this.state.rthPhase = 'ascending';
    this.tmpEuler.setFromQuaternion(this.state.quaternion, 'YXZ');
    this.targetYawRad = this.tmpEuler.y;
    return true;
  }

  public step(
    frameDt: number,
    input: ControlInput,
    env: EnvironmentSettings,
    acroRates: AcroRates,
    obstacles: WorldObstacle[],
    brakePressed = false
  ): PhysicsStepResult {
    const clampedDt = Math.min(frameDt, 0.05);
    this.accumulator += clampedDt;

    let justCrashed = false;
    let justLanded = false;
    let justArmed = false;
    let justDisarmed = false;
    let landingVerticalSpeed = 0;

    // Update gimbal pitch smoothly at frame rate (works in ALL flight modes including Acro!)
    this.updateGimbal(clampedDt, input);

    // Handle DJI Combination Stick Command (CSC) arming & hold-throttle-down disarming
    if (!this.state.crashed) {
      if (!env.requireCscArm && !this.state.armed) {
        this.state.armed = true;
        justArmed = true;
      } else if (!this.state.armed && this.state.grounded) {
        // Official DJI CSC: both sticks down-inward (↘ ↙) OR down-outward (↙ ↘)
        const sticksDownIn =
          input.leftStickY < -0.6 &&
          input.leftStickX > 0.55 &&
          input.rightStickY < -0.6 &&
          input.rightStickX < -0.55;
        const sticksDownOut =
          input.leftStickY < -0.6 &&
          input.leftStickX < -0.55 &&
          input.rightStickY < -0.6 &&
          input.rightStickX > 0.55;
        // Also allow holding just both sticks straight down for convenience on spring/keyboard
        const bothStraightDown = input.leftStickY < -0.75 && input.rightStickY < -0.75;

        if (sticksDownIn || sticksDownOut || bothStraightDown) {
          this.armHoldProgress = Math.min(1, this.armHoldProgress + clampedDt / 0.65);
          if (this.armHoldProgress >= 1) {
            this.state.armed = true;
            this.armHoldProgress = 0;
            this.disarmHoldSec = 0;
            this.postArmLockout = true;
            this.postArmTimerSec = 0.35;
            justArmed = true;
          }
        } else {
          this.armHoldProgress = Math.max(0, this.armHoldProgress - clampedDt * 2.5);
        }
      } else if (this.state.armed && this.state.grounded && env.requireCscArm) {
        // Real DJI motor shutoff: hold throttle full DOWN for 1.6s while landed on pad
        if (input.throttleRaw < -0.78 && Math.abs(input.pitch) < 0.2 && Math.abs(input.roll) < 0.2) {
          this.disarmHoldSec += clampedDt;
          if (this.disarmHoldSec >= 1.6) {
            this.state.armed = false;
            this.disarmHoldSec = 0;
            this.postArmLockout = false;
            justDisarmed = true;
          }
        } else {
          this.disarmHoldSec = 0;
        }
      } else {
        this.disarmHoldSec = 0;
      }

      // Post-CSC arming safety lockout: hold calm upright idle on pad until pilot releases CSC sticks!
      if (this.postArmLockout) {
        this.postArmTimerSec = Math.max(0, this.postArmTimerSec - clampedDt);
        const sticksReleased = Math.abs(input.pitch) < 0.25 && Math.abs(input.roll) < 0.25;
        if (!this.state.grounded || (this.postArmTimerSec <= 0 && sticksReleased)) {
          this.postArmLockout = false;
        }
      }
    }

    while (this.accumulator >= FIXED_DT) {
      const sub = this.fixedSubStep(FIXED_DT, input, env, acroRates, obstacles, brakePressed);
      if (sub.justCrashed) justCrashed = true;
      if (sub.justLanded) {
        justLanded = true;
        landingVerticalSpeed = sub.landingVerticalSpeed;
      }
      this.accumulator -= FIXED_DT;
      this.simTime += FIXED_DT;
    }

    return { justCrashed, justLanded, justArmed, justDisarmed, landingVerticalSpeed };
  }

  private updateGimbal(dt: number, input: ControlInput): void {
    // Allow camera pitch control via DJI RC 3 Gimbal Dial (Axis 4), bound buttons, or Q/E in ALL modes!
    const rateInput =
      input.gimbalDelta !== 0
        ? input.gimbalDelta
        : input.gimbalAbsolute !== null && Math.abs(input.gimbalAbsolute) > 0.06
          ? input.gimbalAbsolute
          : 0;
    if (rateInput !== 0) {
      const maxUp = this.state.flightMode === 'acro' ? 45 : 25;
      this.state.gimbalPitchDeg = THREE.MathUtils.clamp(
        this.state.gimbalPitchDeg + rateInput * 68 * dt,
        -90,
        maxUp
      );
    }
  }

  private computeWind(env: EnvironmentSettings): void {
    if (env.windSpeed <= 0.01) {
      this.state.windVector.set(0, 0, 0);
      return;
    }
    // Wind direction in degrees: 0° = blowing FROM North (-Z) toward South (+Z)
    const dirRad = THREE.MathUtils.degToRad(env.windDirectionDeg);
    const baseX = -Math.sin(dirRad);
    const baseZ = Math.cos(dirRad);

    let gustFactor = 1.0;
    let crossGust = 0.0;
    let verticalGust = 0.0;
    if (env.windGusts) {
      const t = this.simTime;
      gustFactor =
        1.0 +
        0.24 * Math.sin(t * 0.73) +
        0.15 * Math.sin(t * 1.91 + 1.2) +
        0.09 * Math.cos(t * 3.4);
      crossGust = 0.18 * Math.sin(t * 1.13 + 0.7) * env.windSpeed;
      verticalGust = 0.08 * Math.sin(t * 2.3 + 2.1) * env.windSpeed;
    }

    const speed = Math.max(0, env.windSpeed * gustFactor);
    this.state.windVector.set(
      baseX * speed + -baseZ * crossGust,
      verticalGust,
      baseZ * speed + baseX * crossGust
    );
  }

  private fixedSubStep(
    dt: number,
    input: ControlInput,
    env: EnvironmentSettings,
    acroRates: AcroRates,
    obstacles: WorldObstacle[],
    brakePressed: boolean
  ): PhysicsStepResult {
    const s = this.state;
    this.computeWind(env);

    if (!s.grounded && !s.crashed) {
      s.flightTimeSec += dt;
    }

    // Cancel RTH on deliberate pilot stick deflection
    if (
      s.rthActive &&
      (Math.abs(input.pitch) > 0.35 ||
        Math.abs(input.roll) > 0.35 ||
        Math.abs(input.yaw) > 0.45)
    ) {
      s.rthActive = false;
      s.rthPhase = 'idle';
    }

    if (!s.armed && !s.crashed) {
      // Disarmed on pad: motors spin down smoothly to 0 and stay stationary until DJI CSC arming!
      const stopAlpha = 1 - Math.exp(-dt / 0.14);
      for (let m = 0; m < 4; m++) {
        s.motorRpms[m] = THREE.MathUtils.lerp(s.motorRpms[m], 0, stopAlpha);
        if (s.motorRpms[m] < 0.005) s.motorRpms[m] = 0;
      }
      s.currentAmps = 0.6;
      s.velocity.multiplyScalar(0.8);
      s.angularVelocity.set(0, 0, 0);
      this.propwashIntensity = 0;
      return {
        justCrashed: false,
        justLanded: false,
        justArmed: false,
        justDisarmed: false,
        landingVerticalSpeed: 0,
      };
    }

    if (s.crashed) {
      // Crashed tumble physics: motors off, gravity & drag only
      s.motorRpms = [0, 0, 0, 0];
      s.currentAmps = 0.8;
      this.tmpAccel.set(0, -GRAVITY, 0);
      s.velocity.addScaledVector(this.tmpAccel, dt);
      s.velocity.multiplyScalar(1 - 0.5 * dt);
      s.angularVelocity.multiplyScalar(1 - 2.5 * dt);
      this.integratePose(dt);
      this.resolveCollisions(obstacles, true);
      return {
        justCrashed: false,
        justLanded: false,
        justArmed: false,
        justDisarmed: false,
        landingVerticalSpeed: 0,
      };
    }

    // Power factor if battery is depleted
    const batteryPowerScale =
      env.batterySimulation && s.batteryPercent <= 0.1
        ? 0.25
        : env.batterySimulation && s.batteryPercent < 5
          ? 0.65 + 0.07 * s.batteryPercent
          : 1.0;

    let throttleEffort = 0.15;

    if (this.activeTrick) {
      throttleEffort = this.stepQuickTrick(dt);
    } else if (s.rthActive) {
      throttleEffort = this.stepRTH(dt, batteryPowerScale);
    } else if (s.flightMode === 'acro') {
      throttleEffort = this.stepAcro(dt, input, acroRates, batteryPowerScale);
    } else {
      throttleEffort = this.stepStabilized(
        dt,
        input,
        this.profile.stabilized[s.flightMode],
        brakePressed,
        batteryPowerScale
      );
    }

    // Smooth individual motor RPMs with realistic brushless ESC inertia
    const baseRpm = s.grounded && throttleEffort < 0.14 ? 0.14 : THREE.MathUtils.clamp(throttleEffort, 0.12, 1.0);
    const pDiff = s.angularVelocity.x * 0.032;
    const rDiff = s.angularVelocity.z * 0.032;
    const yDiff = s.angularVelocity.y * 0.028;
    const washFlutter = this.propwashIntensity * 0.08 * Math.sin(this.simTime * 48);
    const motorAlpha = 1 - Math.exp(-dt / this.profile.motorTauSec);
    const targets: [number, number, number, number] = [
      THREE.MathUtils.clamp(baseRpm + pDiff + rDiff - yDiff + washFlutter, 0.08, 1),
      THREE.MathUtils.clamp(baseRpm + pDiff - rDiff + yDiff - washFlutter, 0.08, 1),
      THREE.MathUtils.clamp(baseRpm - pDiff + rDiff + yDiff - washFlutter, 0.08, 1),
      THREE.MathUtils.clamp(baseRpm - pDiff - rDiff - yDiff + washFlutter, 0.08, 1),
    ];
    for (let m = 0; m < 4; m++) {
      s.motorRpms[m] = THREE.MathUtils.lerp(s.motorRpms[m], targets[m], motorAlpha);
    }

    // Compute propwash / Vortex Ring State intensity when descending rapidly straight down
    const horizAir = Math.hypot(s.velocity.x - s.windVector.x, s.velocity.z - s.windVector.z);
    const fastDescent = Math.max(0, -s.velocity.y - 2.4);
    const targetWash =
      s.grounded || s.crashed
        ? 0
        : THREE.MathUtils.clamp((fastDescent / 5.0) * (1 - Math.min(1, horizAir / 4.2)), 0, 1);
    this.propwashIntensity = THREE.MathUtils.lerp(this.propwashIntensity, targetWash, Math.min(1, dt * 8));

    if (this.propwashIntensity > 0.05 && !s.grounded) {
      // Subtle realistic aerodynamic shudder in dirty downwash air
      const t = this.simTime;
      s.velocity.x += Math.sin(t * 23) * this.propwashIntensity * 0.8 * dt;
      s.velocity.z += Math.cos(t * 19) * this.propwashIntensity * 0.8 * dt;
      if (s.flightMode === 'acro') {
        s.angularVelocity.x += Math.sin(t * 31) * this.propwashIntensity * 1.4 * dt;
        s.angularVelocity.z += Math.cos(t * 27) * this.propwashIntensity * 1.4 * dt;
      }
    }

    // Update battery state
    this.updateBattery(dt, env);

    // Integrate position & orientation
    this.integratePose(dt);

    // Resolve ground + obstacle collisions
    const preVy = s.velocity.y;
    const col = this.resolveCollisions(obstacles, false);

    const justLanded = !this.wasGrounded && s.grounded && !s.crashed;
    this.wasGrounded = s.grounded;

    return {
      justCrashed: col.crashedNow,
      justLanded,
      justArmed: false,
      justDisarmed: false,
      landingVerticalSpeed: Math.abs(preVy),
    };
  }

  private stepAcro(
    dt: number,
    input: ControlInput,
    rates: AcroRates,
    powerScale: number
  ): number {
    const s = this.state;

    // Realistic DJI profile thrust curve scaled by official TWR + real battery voltage sag!
    const t = this.postArmLockout ? 0 : THREE.MathUtils.clamp(input.throttle01, 0, 1);
    const voltageScale = THREE.MathUtils.clamp(
      0.84 + 0.16 * (s.batteryVoltage / this.profile.batteryFullVolts),
      0.78,
      1.02
    );
    const thrustFactor = 0.06 + this.profile.acroMaxTwr * (0.38 * t + 0.62 * t * t);
    const thrustAccel = GRAVITY * thrustFactor * powerScale * voltageScale;

    // On ground before liftoff (or during post-CSC stick release lockout):
    // keep the quad level & stable on the pad so releasing CSC sticks never flips/crashes on takeoff!
    if (this.postArmLockout || (s.grounded && thrustAccel <= GRAVITY * 1.03)) {
      s.angularVelocity.multiplyScalar(1 - Math.min(1, dt * 20));
      this.tmpEuler.setFromQuaternion(s.quaternion, 'YXZ');
      this.tmpTargetQ.setFromEuler(new THREE.Euler(0, this.tmpEuler.y, 0, 'YXZ'));
      s.quaternion.slerp(this.tmpTargetQ, Math.min(1, dt * 14));
      s.velocity.x *= 1 - Math.min(1, dt * 12);
      s.velocity.z *= 1 - Math.min(1, dt * 12);
      s.velocity.y = Math.min(0, s.velocity.y);
      return Math.max(0.14, t * 0.65);
    }

    // Target body angular velocities (rad/s)
    // Gentle authority ramp right as skids clear the pad (< 0.35m) to avoid accidental prop-strike flips
    const takeoffScale = s.grounded ? 0.25 : 1.0;
    const targetWx = -input.pitch * THREE.MathUtils.degToRad(rates.pitchMaxDegPerSec) * takeoffScale;
    const targetWy = -input.yaw * THREE.MathUtils.degToRad(rates.yawMaxDegPerSec) * takeoffScale;
    const targetWz = -input.roll * THREE.MathUtils.degToRad(rates.rollMaxDegPerSec) * takeoffScale;

    // Crisp FPV gyro PID tracking (tau ~ 0.042s)
    const alpha = 1 - Math.exp(-dt / 0.042);
    s.angularVelocity.x = THREE.MathUtils.lerp(s.angularVelocity.x, targetWx, alpha);
    s.angularVelocity.y = THREE.MathUtils.lerp(s.angularVelocity.y, targetWy, alpha);
    s.angularVelocity.z = THREE.MathUtils.lerp(s.angularVelocity.z, targetWz, alpha);

    // Body up vector in world space
    this.tmpUp.set(0, 1, 0).applyQuaternion(s.quaternion);

    // Relative air velocity (world velocity minus wind, weighted by drone wind sensitivity)
    this.tmpRelVel.copy(s.velocity).addScaledVector(s.windVector, -this.profile.windSensitivity);
    const airSpeed = this.tmpRelVel.length();

    // Realistic linear + quadratic aerodynamic drag tuned to profile's real top speed
    const dragCoeff = this.profile.acroDragLinear + this.profile.acroDragQuad * airSpeed;
    this.tmpAccel
      .copy(this.tmpUp)
      .multiplyScalar(thrustAccel)
      .addScaledVector(this.tmpRelVel, -dragCoeff);
    this.tmpAccel.y -= GRAVITY;

    // Subtle ground effect cushion right near the ground (< 1.5m) + translational lift
    if (s.position.y < 1.5 && this.tmpUp.y > 0.5 && t > 0.12) {
      const ge = (1 - s.position.y / 1.5) * 0.15 * GRAVITY;
      this.tmpAccel.y += ge;
    }
    const horizAirSpeed = Math.hypot(this.tmpRelVel.x, this.tmpRelVel.z);
    if (horizAirSpeed > 2.0 && this.tmpUp.y > 0.3) {
      this.tmpAccel.y += Math.min(0.85, (horizAirSpeed - 2.0) * 0.06) * t;
    }

    s.velocity.addScaledVector(this.tmpAccel, dt);

    // Respect realistic airframe top horizontal airspeed envelope (matches official DJI Manual specs)
    const horizSpeed = Math.hypot(s.velocity.x, s.velocity.z);
    if (horizSpeed > this.profile.acroMaxSpeedMs) {
      const cap = THREE.MathUtils.lerp(horizSpeed, this.profile.acroMaxSpeedMs, Math.min(1, dt * 4));
      const scale = cap / horizSpeed;
      s.velocity.x *= scale;
      s.velocity.z *= scale;
    }

    // Liftoff clear grounded flag once upward velocity builds
    if (s.grounded && s.velocity.y > 0.15) {
      s.grounded = false;
    }

    return Math.max(0.14, t);
  }

  private stepQuickTrick(dt: number): number {
    const s = this.state;
    const trick = this.activeTrick;
    if (!trick) return 0.35;

    trick.elapsed += dt;
    const u = Math.min(1, trick.elapsed / trick.duration);
    // Smooth ease-in-out curve
    const eased = u < 0.5 ? 2 * u * u : 1 - Math.pow(-2 * u + 2, 2) / 2;

    if (trick.type === 'drift_180') {
      // Smooth 180° yaw spin around world Y + dynamic 26° cinematic roll bank while drifting on momentum!
      const yawAngle = trick.direction * Math.PI * eased;
      const bankRoll = Math.sin(u * Math.PI) * THREE.MathUtils.degToRad(26) * trick.direction;
      const startEuler = new THREE.Euler().setFromQuaternion(trick.startQuat, 'YXZ');
      this.tmpEuler.set(startEuler.x * (1 - u), startEuler.y + yawAngle, bankRoll, 'YXZ');
      s.quaternion.setFromEuler(this.tmpEuler);

      // Hold altitude smoothly & preserve horizontal drift momentum (low drag glide!)
      s.velocity.y *= 1 - Math.min(1, dt * 6.0);
      s.velocity.x *= 1 - 0.55 * dt;
      s.velocity.z *= 1 - 0.55 * dt;

      s.angularVelocity.set(0, (Math.PI / trick.duration) * trick.direction, 0);

      if (u >= 1) {
        this.activeTrick = null;
        this.tmpEuler.setFromQuaternion(s.quaternion, 'YXZ');
        this.targetYawRad = this.tmpEuler.y;
        s.angularVelocity.set(0, 0, 0);
      }
      return 0.54;
    }

    const angle = trick.direction * Math.PI * 2 * eased;

    this.tmpDeltaQ.setFromAxisAngle(trick.axis, angle);
    s.quaternion.copy(trick.startQuat).multiply(this.tmpDeltaQ).normalize();

    // Realistic hangtime physics: low throttle while inverted, punch recovery at end
    const invertedPhase = Math.sin(u * Math.PI);
    const verticalLift = (1 - invertedPhase * 0.72) * GRAVITY * 1.15;
    s.velocity.y += (verticalLift - GRAVITY) * dt;
    s.velocity.x *= 1 - 0.35 * dt;
    s.velocity.z *= 1 - 0.35 * dt;

    const rateMag = (Math.PI * 2) / trick.duration;
    s.angularVelocity.copy(trick.axis).multiplyScalar(trick.direction * rateMag);

    if (u >= 1) {
      this.activeTrick = null;
      this.tmpEuler.setFromQuaternion(s.quaternion, 'YXZ');
      this.targetYawRad = this.tmpEuler.y;
      s.angularVelocity.set(0, 0, 0);
    }

    return u > 0.75 ? 0.72 : 0.28;
  }

  private stepStabilized(
    dt: number,
    input: ControlInput,
    spec: StabilizedModeSpec,
    brakePressed: boolean,
    powerScale: number
  ): number {
    const s = this.state;

    if (this.postArmLockout && s.grounded) {
      s.velocity.multiplyScalar(1 - Math.min(1, dt * 12));
      s.angularVelocity.set(0, 0, 0);
      this.tmpTargetQ.setFromEuler(new THREE.Euler(0, this.targetYawRad, 0, 'YXZ'));
      s.quaternion.slerp(this.tmpTargetQ, Math.min(1, dt * 12));
      return 0.14;
    }

    // Yaw rate integration
    const yawCmd = brakePressed ? 0 : input.yaw;
    const yawRate = -yawCmd * spec.maxYawRateRad;
    this.targetYawRad += yawRate * dt;

    // Horizontal forward & right unit vectors on XZ plane from heading
    this.tmpForward.set(-Math.sin(this.targetYawRad), 0, -Math.cos(this.targetYawRad));
    this.tmpRight.set(Math.cos(this.targetYawRad), 0, -Math.sin(this.targetYawRad));

    const pitchCmd = brakePressed ? 0 : input.pitch;
    const rollCmd = brakePressed ? 0 : input.roll;

    // Desired horizontal ground velocity (GPS-assisted velocity hold!)
    const desiredVx =
      (this.tmpForward.x * pitchCmd + this.tmpRight.x * rollCmd) * spec.maxHorizSpeed;
    const desiredVz =
      (this.tmpForward.z * pitchCmd + this.tmpRight.z * rollCmd) * spec.maxHorizSpeed;

    // Desired vertical velocity (altitude hold when stick centered)
    // Support both self-centering stick (-1..+1) and non-centering spring-off stick
    const throttleCmd = brakePressed ? 0 : input.throttleRaw;
    let desiredVy = 0;
    if (Math.abs(throttleCmd) > 0.04) {
      desiredVy =
        throttleCmd > 0
          ? throttleCmd * spec.maxClimbSpeed
          : throttleCmd * spec.maxDescentSpeed;
    }

    // If grounded and commanding down/neutral, stay calmly parked on the pad
    if (s.grounded && desiredVy <= 0.05) {
      s.velocity.x *= 1 - Math.min(1, dt * 12);
      s.velocity.z *= 1 - Math.min(1, dt * 12);
      s.velocity.y = Math.min(0, s.velocity.y);
      this.tmpTargetQ.setFromEuler(new THREE.Euler(0, this.targetYawRad, 0, 'YXZ'));
      s.quaternion.slerp(this.tmpTargetQ, Math.min(1, dt * 10));
      s.angularVelocity.set(0, yawRate * 0.2, 0);
      return 0.13;
    }

    if (s.grounded && desiredVy > 0.15) {
      s.grounded = false;
    }

    // Horizontal acceleration controller (with GPS wind rejection!)
    const stickMag = Math.hypot(pitchCmd, rollCmd);
    const hGain = stickMag > 0.05 ? spec.horizResponsiveness : spec.brakeDamping;
    let ax = (desiredVx - s.velocity.x) * hGain;
    let az = (desiredVz - s.velocity.z) * hGain;

    // Clamp horizontal acceleration to physical tilt limit
    const maxHorizAccel = GRAVITY * Math.tan(spec.maxTiltRad) * powerScale;
    const horizMag = Math.hypot(ax, az);
    if (horizMag > maxHorizAccel) {
      ax = (ax / horizMag) * maxHorizAccel;
      az = (az / horizMag) * maxHorizAccel;
    }

    // Wind disturbance scaled by drone weight / wind sensitivity
    const ws = this.profile.windSensitivity;
    const windAccelX = (s.windVector.x - s.velocity.x) * 0.16 * ws;
    const windAccelZ = (s.windVector.z - s.velocity.z) * 0.16 * ws;
    // Stabilized GPS controller counters ~85% of steady wind, leaving slight organic gust movement
    const netAx = ax + windAccelX * 0.18;
    const netAz = az + windAccelZ * 0.18;

    // Real DJI Downward Vision Sensor landing slowdown: smoothly cushions descent below 1.2m
    let effectiveDesiredVy = desiredVy;
    if (effectiveDesiredVy < -0.9 && s.position.y < 1.25 && !s.grounded) {
      const groundFrac = THREE.MathUtils.clamp((s.position.y - DRONE_HALF_HEIGHT) / 1.15, 0, 1);
      const maxGentleDescent = THREE.MathUtils.lerp(0.85, spec.maxDescentSpeed, groundFrac);
      effectiveDesiredVy = Math.max(effectiveDesiredVy, -maxGentleDescent);
    }

    // Authentic per-mode DJI vertical velocity controller (altitude hold with smooth acceleration!)
    let ay = (effectiveDesiredVy - s.velocity.y) * spec.verticalResponsiveness + s.windVector.y * 0.25;
    if (powerScale < 0.5) {
      ay = Math.min(ay, -2.5);
    }
    ay = THREE.MathUtils.clamp(
      ay,
      -Math.min(GRAVITY * 0.85, spec.maxVerticalAccel),
      spec.maxVerticalAccel * powerScale
    );

    s.velocity.x += netAx * dt;
    s.velocity.y += ay * dt;
    s.velocity.z += netAz * dt;

    // Compute realistic visual & physical attitude (lean into acceleration AND into headwind!)
    const thrustVecX = netAx - windAccelX;
    const thrustVecZ = netAz - windAccelZ;
    const forwardAccel = thrustVecX * this.tmpForward.x + thrustVecZ * this.tmpForward.z;
    const rightAccel = thrustVecX * this.tmpRight.x + thrustVecZ * this.tmpRight.z;

    const targetPitch = THREE.MathUtils.clamp(
      -Math.atan2(forwardAccel, GRAVITY + Math.max(0, ay)),
      -spec.maxTiltRad,
      spec.maxTiltRad
    );
    const targetRoll = THREE.MathUtils.clamp(
      -Math.atan2(rightAccel, GRAVITY + Math.max(0, ay)),
      -spec.maxTiltRad,
      spec.maxTiltRad
    );

    this.tmpEuler.set(targetPitch, this.targetYawRad, targetRoll, 'YXZ');
    this.tmpTargetQ.setFromEuler(this.tmpEuler);
    s.quaternion.slerp(this.tmpTargetQ, 1 - Math.exp(-dt * spec.attitudeGain));

    // Estimate body angular velocity for audio/motor mix
    s.angularVelocity.set(
      (targetPitch - this.tmpEuler.x) * 2,
      yawRate,
      (targetRoll - this.tmpEuler.z) * 2
    );

    const totalThrustG = Math.hypot(thrustVecX, GRAVITY + ay, thrustVecZ) / GRAVITY;
    return THREE.MathUtils.clamp(0.28 + (totalThrustG - 0.7) * 0.36, 0.15, 0.96);
  }

  private stepRTH(dt: number, powerScale: number): number {
    const s = this.state;
    const safeAlt = 26;
    const dx = s.homePosition.x - s.position.x;
    const dz = s.homePosition.z - s.position.z;
    const horizDist = Math.hypot(dx, dz);

    let desiredVx = 0;
    let desiredVy = 0;
    let desiredVz = 0;

    if (s.rthPhase === 'ascending') {
      if (s.position.y >= safeAlt - 0.8 || horizDist < 3.0) {
        s.rthPhase = horizDist < 1.2 ? 'descending' : 'returning';
      } else {
        desiredVy = 5.0;
      }
    } else if (s.rthPhase === 'returning') {
      if (horizDist < 0.75) {
        s.rthPhase = 'descending';
      } else {
        const speed = Math.min(10.0, Math.max(1.5, horizDist * 0.85));
        desiredVx = (dx / horizDist) * speed;
        desiredVz = (dz / horizDist) * speed;
        // Turn nose smoothly toward Home
        const desiredHeading = Math.atan2(-dx, -dz);
        const angleDiff = Math.atan2(
          Math.sin(desiredHeading - this.targetYawRad),
          Math.cos(desiredHeading - this.targetYawRad)
        );
        this.targetYawRad += THREE.MathUtils.clamp(angleDiff, -1.8 * dt, 1.8 * dt);
      }
    } else if (s.rthPhase === 'descending') {
      desiredVx = dx * 1.4;
      desiredVz = dz * 1.4;
      desiredVy = s.position.y > 3.5 ? -3.0 : -1.4;
      if (s.grounded) {
        s.rthActive = false;
        s.rthPhase = 'idle';
        return 0.13;
      }
    }

    if (s.grounded && desiredVy > 0.1) s.grounded = false;

    const ax = THREE.MathUtils.clamp((desiredVx - s.velocity.x) * 3.5, -6, 6);
    const az = THREE.MathUtils.clamp((desiredVz - s.velocity.z) * 3.5, -6, 6);
    const ay = THREE.MathUtils.clamp((desiredVy - s.velocity.y) * 4.5, -6, 8 * powerScale);

    s.velocity.x += ax * dt;
    s.velocity.y += ay * dt;
    s.velocity.z += az * dt;

    this.tmpForward.set(-Math.sin(this.targetYawRad), 0, -Math.cos(this.targetYawRad));
    this.tmpRight.set(Math.cos(this.targetYawRad), 0, -Math.sin(this.targetYawRad));
    const fwdA = ax * this.tmpForward.x + az * this.tmpForward.z;
    const rightA = ax * this.tmpRight.x + az * this.tmpRight.z;

    this.tmpEuler.set(
      THREE.MathUtils.clamp(-Math.atan2(fwdA, GRAVITY), -0.35, 0.35),
      this.targetYawRad,
      THREE.MathUtils.clamp(-Math.atan2(rightA, GRAVITY), -0.35, 0.35),
      'YXZ'
    );
    this.tmpTargetQ.setFromEuler(this.tmpEuler);
    s.quaternion.slerp(this.tmpTargetQ, 1 - Math.exp(-dt * 8));

    return 0.42;
  }

  private integratePose(dt: number): void {
    const s = this.state;
    s.position.addScaledVector(s.velocity, dt);

    // Keep within huge 500m flyable dome so drone can't vanish to infinity
    const maxRadius = 460;
    const horizDist = Math.hypot(s.position.x, s.position.z);
    if (horizDist > maxRadius) {
      const scale = maxRadius / horizDist;
      s.position.x *= scale;
      s.position.z *= scale;
      s.velocity.x *= -0.2;
      s.velocity.z *= -0.2;
    }
    if (s.position.y > 260) {
      s.position.y = 260;
      s.velocity.y = Math.min(0, s.velocity.y);
    }

    // Quaternion integration in body frame (used in acro and crashed tumble; quick trick sets quaternion directly)
    if (!this.activeTrick && (s.flightMode === 'acro' || s.crashed)) {
      const omegaMag = s.angularVelocity.length();
      if (omegaMag > 1e-5) {
        this.tmpAxis.copy(s.angularVelocity).divideScalar(omegaMag);
        this.tmpDeltaQ.setFromAxisAngle(this.tmpAxis, omegaMag * dt);
        s.quaternion.multiply(this.tmpDeltaQ).normalize();
      }
    }
  }

  private updateBattery(dt: number, env: EnvironmentSettings): void {
    const s = this.state;
    const avgRpm = (s.motorRpms[0] + s.motorRpms[1] + s.motorRpms[2] + s.motorRpms[3]) * 0.25;

    // 1. Outside air temperature from live Settings slider (-20°C .. +45°C)
    const ambientC = env.ambientTempC;

    // 2. Wind fighting load (holding against strong wind & gusts increases motor current!)
    const windMag = Math.hypot(s.windVector.x, s.windVector.z);
    const windLoadAmps = s.grounded ? 0 : windMag * 0.85 * this.profile.windSensitivity;

    // Cold increases internal resistance; high current self-heats pack (I^2 * R)
    const coldFactor = Math.max(0, (12 - s.batteryTempC) / 17); // 0 above 12°C, ~1.0 at -5°C
    const hotFactor = Math.max(0, (s.batteryTempC - 42) / 18); // >0 above 42°C
    const effectiveResistance =
      this.profile.batteryInternalResistance * (1 + coldFactor * 0.85 + hotFactor * 0.15);

    const targetAmps = !s.armed
      ? 0.6
      : s.grounded
        ? 2.4
        : 2.6 + 54 * Math.pow(avgRpm, 2.2) + windLoadAmps;
    s.currentAmps = THREE.MathUtils.lerp(s.currentAmps, targetAmps, Math.min(1, dt * 8));

    // Smooth thermal model: pack approaches ambient + self-heating from current draw
    const selfHeatTargetC = ambientC + (s.armed ? 4.0 : 1.0) + s.currentAmps * 0.34;
    const airSpeedCooling = 0.045 + Math.min(0.12, s.velocity.length() * 0.005);
    s.batteryTempC = THREE.MathUtils.lerp(
      s.batteryTempC,
      selfHeatTargetC,
      Math.min(1, dt * airSpeedCooling)
    );

    // Effective capacity penalty in freezing cold (less usable mAh) or extreme heat
    const weatherDrainMultiplier = 1 + coldFactor * 0.38 + hotFactor * 0.14;
    const drainPerSec = ((s.currentAmps * weatherDrainMultiplier) / 1400) * (100 / 60);

    if (env.batterySimulation && !s.grounded && s.armed) {
      s.batteryPercent = Math.max(0, s.batteryPercent - drainPerSec * dt);
    }

    // Dynamic remaining flight time estimate (seconds)
    const safeDrain = Math.max(0.04, drainPerSec);
    s.estimatedRemainingSec = Math.min(3600, s.batteryPercent / safeDrain);

    // Health status badge priority
    if (s.batteryPercent < 20) {
      s.batteryHealthLabel = 'LOW BATT';
    } else if (s.batteryTempC < 8) {
      s.batteryHealthLabel = 'COLD BATT';
    } else if (s.batteryTempC > 46) {
      s.batteryHealthLabel = 'HIGH TEMP';
    } else if (windMag > 7.5 && !s.grounded) {
      s.batteryHealthLabel = 'WIND LOAD';
    } else {
      s.batteryHealthLabel = 'OPTIMAL';
    }

    // Profile-accurate battery discharge curve + temperature-affected voltage sag
    const vSpan = this.profile.batteryFullVolts - this.profile.batteryEmptyVolts;
    const restingVoltage =
      this.profile.batteryEmptyVolts + vSpan * Math.pow(s.batteryPercent / 100, 0.82);
    const sag = s.currentAmps * effectiveResistance;
    s.batteryVoltage = Math.max(this.profile.batteryEmptyVolts * 0.84, restingVoltage - sag);
  }

  private resolveCollisions(
    obstacles: WorldObstacle[],
    alreadyCrashed: boolean
  ): { crashedNow: boolean } {
    const s = this.state;
    let crashedNow = false;
    let touchedSupport = false;

    this.tmpUp.set(0, 1, 0).applyQuaternion(s.quaternion);

    const triggerCrash = (reason: string, normal: THREE.Vector3) => {
      if (alreadyCrashed || s.crashed) return;
      s.crashed = true;
      s.crashReason = reason;
      s.rthActive = false;
      s.rthPhase = 'idle';
      crashedNow = true;
      // Bounce & impart realistic tumble spin
      const vn = s.velocity.dot(normal);
      if (vn < 0) {
        s.velocity.addScaledVector(normal, -1.35 * vn);
      }
      s.velocity.multiplyScalar(0.55);
      s.angularVelocity.set(
        (Math.random() - 0.5) * 14,
        (Math.random() - 0.5) * 10,
        (Math.random() - 0.5) * 14
      );
    };

    // 1. Ground plane collision (y = 0)
    if (s.position.y <= DRONE_HALF_HEIGHT) {
      s.position.y = DRONE_HALF_HEIGHT;
      const impactDown = -s.velocity.y;
      const horizSpeed = Math.hypot(s.velocity.x, s.velocity.z);
      const upright = this.tmpUp.y > 0.72;

      if (!alreadyCrashed) {
        if (!upright && (impactDown > 1.2 || horizSpeed > 2.5 || !s.grounded)) {
          triggerCrash('Inverted ground impact', new THREE.Vector3(0, 1, 0));
        } else if (impactDown > 6.8) {
          triggerCrash(`Hard landing (${impactDown.toFixed(1)} m/s)`, new THREE.Vector3(0, 1, 0));
        } else {
          touchedSupport = true;
          s.velocity.y = Math.max(0, s.velocity.y);
          s.velocity.x *= 0.84;
          s.velocity.z *= 0.84;
        }
      } else {
        if (s.velocity.y < -0.6) {
          s.velocity.y = -s.velocity.y * 0.35;
        } else {
          s.velocity.y = 0;
        }
        s.velocity.x *= 0.88;
        s.velocity.z *= 0.88;
        s.angularVelocity.multiplyScalar(0.85);
      }
    }

    // 2. World obstacles (buildings, elevated pads, trees, pylons, gate frames)
    for (const obs of obstacles) {
      if (obs.type === 'box') {
        const cx = THREE.MathUtils.clamp(s.position.x, obs.min.x, obs.max.x);
        const cy = THREE.MathUtils.clamp(s.position.y, obs.min.y, obs.max.y);
        const cz = THREE.MathUtils.clamp(s.position.z, obs.min.z, obs.max.z);

        const dx = s.position.x - cx;
        const dy = s.position.y - cy;
        const dz = s.position.z - cz;
        const distSq = dx * dx + dy * dy + dz * dz;

        if (distSq < DRONE_RADIUS * DRONE_RADIUS) {
          // Check if landing cleanly on top surface of box (e.g. rooftop / elevated pad)
          const onTop =
            s.position.y >= obs.max.y - 0.08 &&
            s.position.x >= obs.min.x - 0.05 &&
            s.position.x <= obs.max.x + 0.05 &&
            s.position.z >= obs.min.z - 0.05 &&
            s.position.z <= obs.max.z + 0.05;

          if (onTop && s.velocity.y <= 0.5) {
            s.position.y = obs.max.y + DRONE_HALF_HEIGHT;
            const impactDown = -s.velocity.y;
            const horizSpeed = Math.hypot(s.velocity.x, s.velocity.z);
            const invertedCrash = this.tmpUp.y <= 0.72 && (impactDown > 1.2 || horizSpeed > 2.5 || !s.grounded);
            if (!alreadyCrashed && (invertedCrash || impactDown > 6.8)) {
              triggerCrash(
                `Hard impact on ${obs.label ?? 'platform'}`,
                new THREE.Vector3(0, 1, 0)
              );
            } else {
              touchedSupport = true;
              s.velocity.y = Math.max(0, s.velocity.y);
              s.velocity.x *= 0.84;
              s.velocity.z *= 0.84;
            }
          } else {
            // Side or bottom collision
            const dist = Math.sqrt(distSq) || 0.001;
            const nx = dx / dist;
            const ny = dy / dist;
            const nz = dz / dist;
            const overlap = DRONE_RADIUS - dist;
            s.position.x += nx * overlap;
            s.position.y += ny * overlap;
            s.position.z += nz * overlap;

            const speed = s.velocity.length();
            if (!alreadyCrashed && speed > 4.2) {
              triggerCrash(
                `Collision with ${obs.label ?? 'obstacle'}`,
                new THREE.Vector3(nx, ny, nz)
              );
            } else {
              // Gentle bump deflection
              const vn = s.velocity.x * nx + s.velocity.y * ny + s.velocity.z * nz;
              if (vn < 0) {
                s.velocity.x -= 1.2 * vn * nx;
                s.velocity.y -= 1.2 * vn * ny;
                s.velocity.z -= 1.2 * vn * nz;
              }
            }
          }
        }
      } else if (obs.type === 'cylinder') {
        if (
          s.position.y + DRONE_HALF_HEIGHT >= obs.center.y &&
          s.position.y - DRONE_HALF_HEIGHT <= obs.center.y + obs.height
        ) {
          const dx = s.position.x - obs.center.x;
          const dz = s.position.z - obs.center.z;
          const dist = Math.hypot(dx, dz);
          const minDist = obs.radius + DRONE_RADIUS;
          if (dist < minDist) {
            const topY = obs.center.y + obs.height;
            // Allow landing on top of flat cylinder platforms/pads
            if (s.position.y >= topY - 0.1 && s.velocity.y <= 0.5) {
              s.position.y = topY + DRONE_HALF_HEIGHT;
              const impactDown = -s.velocity.y;
              const horizSpeed = Math.hypot(s.velocity.x, s.velocity.z);
              const invertedCrash = this.tmpUp.y <= 0.72 && (impactDown > 1.2 || horizSpeed > 2.5 || !s.grounded);
              if (!alreadyCrashed && (invertedCrash || impactDown > 6.8)) {
                triggerCrash(
                  `Hard impact on ${obs.label ?? 'pad'}`,
                  new THREE.Vector3(0, 1, 0)
                );
              } else {
                touchedSupport = true;
                s.velocity.y = Math.max(0, s.velocity.y);
                s.velocity.x *= 0.84;
                s.velocity.z *= 0.84;
              }
            } else {
              const safeDist = dist || 0.001;
              const nx = dx / safeDist;
              const nz = dz / safeDist;
              const push = minDist - safeDist;
              s.position.x += nx * push;
              s.position.z += nz * push;

              const speed = s.velocity.length();
              if (!alreadyCrashed && speed > 4.2) {
                triggerCrash(
                  `Struck ${obs.label ?? 'pillar'}`,
                  new THREE.Vector3(nx, 0, nz)
                );
              } else {
                const vn = s.velocity.x * nx + s.velocity.z * nz;
                if (vn < 0) {
                  s.velocity.x -= 1.2 * vn * nx;
                  s.velocity.z -= 1.2 * vn * nz;
                }
              }
            }
          }
        }
      }
    }

    s.grounded = touchedSupport;
    return { crashedNow };
  }
}
