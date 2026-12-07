import * as THREE from 'three';
import { describe, expect, it } from 'vitest';
import { FlightReplaySystem } from './camera/CameraTools';
import { CinematicCoach } from './course/CinematicCoach';
import { CourseManager } from './course/CourseManager';
import { decodeCustomCourse, encodeCustomCourse } from './course/CustomCourseBuilder';
import { GhostPacer } from './course/GhostPacer';
import {
  applyDeadzoneAndExpo,
  applyStickModeChange,
  applyThrottleExpo,
  createPresetConfig,
  normalizeCalibratedAxis,
} from './input/ControllerManager';
import { DronePhysics } from './physics/DronePhysics';
import { ControlInput, EnvironmentSettings } from './types';
import { computeCameraExposure } from './world/WeatherAndOptics';

function makeInput(overrides: Partial<ControlInput> = {}): ControlInput {
  return {
    throttleRaw: 0,
    throttle01: 0.5,
    yaw: 0,
    pitch: 0,
    roll: 0,
    gimbalDelta: 0,
    gimbalAbsolute: null,
    leftStickX: 0,
    leftStickY: 0,
    rightStickX: 0,
    rightStickY: 0,
    modeSwitchMode: null,
    source: 'gamepad',
    ...overrides,
  };
}

const calmEnv: EnvironmentSettings = {
  droneProfile: 'avata2',
  timeOfDay: 'golden',
  weather: 'partly_cloudy',
  ambientTempC: 21,
  ndFilter: 'nd8',
  windSpeed: 0,
  windDirectionDeg: 0,
  windGusts: false,
  fpvCameraTiltDeg: 20,
  batterySimulation: true,
  requireCscArm: false,
  showArtificialHorizon: true,
  showRuleOfThirds: true,
  showStickOverlay: true,
  showFlightTrail: false,
  showMiniMap: true,
  showHistogram: true,
  showZebras: true,
  soundEnabled: false,
  soundVolume: 0,
};

describe('Controller calibration & stick mode math', () => {
  it('applies smooth deadzone and expo without jump', () => {
    expect(applyDeadzoneAndExpo(0.03, 0.05, 0.3)).toBe(0);
    expect(applyDeadzoneAndExpo(-0.04, 0.05, 0.3)).toBe(0);
    expect(applyDeadzoneAndExpo(1.0, 0.05, 0.4)).toBeCloseTo(1.0, 5);
    expect(applyDeadzoneAndExpo(-1.0, 0.05, 0.4)).toBeCloseTo(-1.0, 5);
    const mid = applyDeadzoneAndExpo(0.5, 0.05, 0.5);
    expect(mid).toBeGreaterThan(0.2);
    expect(mid).toBeLessThan(0.5);
  });

  it('normalizes asymmetric calibrated endpoints and inversion', () => {
    const cal = { axisIndex: 2, min: -0.8, center: 0.1, max: 0.9, inverted: false };
    expect(normalizeCalibratedAxis(0.1, cal)).toBeCloseTo(0, 5);
    expect(normalizeCalibratedAxis(0.9, cal)).toBeCloseTo(1, 5);
    expect(normalizeCalibratedAxis(-0.8, cal)).toBeCloseTo(-1, 5);

    const inv = { ...cal, inverted: true };
    expect(normalizeCalibratedAxis(0.9, inv)).toBeCloseTo(-1, 5);
  });

  it('swaps physical axes cleanly between Mode 2, Mode 1, and Mode 3 for DJI FPV RC 3', () => {
    const m2 = createPresetConfig('dji_fpv_rc3', 'mode2');
    expect(m2.axes.roll.axisIndex).toBe(0);
    expect(m2.axes.pitch.axisIndex).toBe(1);
    expect(m2.axes.throttle.axisIndex).toBe(2);
    expect(m2.axes.yaw.axisIndex).toBe(3);
    expect(m2.axes.gimbal.axisIndex).toBe(4);
    expect(m2.throttleSelfCentering).toBe(true);

    const origThrottleAxis = m2.axes.throttle.axisIndex;
    const origPitchAxis = m2.axes.pitch.axisIndex;

    const m1 = applyStickModeChange(m2, 'mode1');
    expect(m1.axes.throttle.axisIndex).toBe(origPitchAxis);
    expect(m1.axes.pitch.axisIndex).toBe(origThrottleAxis);

    const backToM2 = applyStickModeChange(m1, 'mode2');
    expect(backToM2.axes.throttle.axisIndex).toBe(origThrottleAxis);
    expect(backToM2.axes.pitch.axisIndex).toBe(origPitchAxis);
  });
});

describe('6-DOF DronePhysics', () => {
  const rates = { rollMaxDegPerSec: 670, pitchMaxDegPerSec: 670, yawMaxDegPerSec: 500, expo: 0.3 };

  it('climbs and matches DJI Avata 2 Normal speed (8 m/s) and DJI FPV Normal speed (15 m/s)', () => {
    const physics = new DronePhysics(undefined, 'avata2');
    physics.setFlightMode('normal');

    // Climb for 1 second
    for (let i = 0; i < 60; i++) {
      physics.step(1 / 60, makeInput({ throttleRaw: 0.8 }), calmEnv, rates, []);
    }
    expect(physics.state.position.y).toBeGreaterThan(2.5);
    expect(physics.state.grounded).toBe(false);

    // Pitch full forward for 2 seconds -> settles near Avata 2 official 8.0 m/s
    for (let i = 0; i < 120; i++) {
      physics.step(1 / 60, makeInput({ pitch: 1.0 }), calmEnv, rates, []);
    }
    expect(Math.abs(physics.state.velocity.z)).toBeGreaterThan(7.2);
    expect(Math.abs(physics.state.velocity.z)).toBeLessThan(8.5);

    // Switch to DJI FPV / 5" profile -> accelerates toward official 15.0 m/s
    physics.setProfile('fpv5');
    for (let i = 0; i < 180; i++) {
      physics.step(1 / 60, makeInput({ pitch: 1.0 }), calmEnv, rates, []);
    }
    expect(Math.abs(physics.state.velocity.z)).toBeGreaterThan(14.0);
  });

  it('rotates freely without self-leveling in Acro mode on DJI Avata 2 profile', () => {
    const physics = new DronePhysics(undefined, 'avata2');
    physics.setFlightMode('acro');

    // Punch up into the air (Avata 2 TWR ~3.3:1 reaches ~3.7m in 1s at 65% throttle)
    for (let i = 0; i < 60; i++) {
      physics.step(1 / 60, makeInput({ throttle01: 0.65 }), calmEnv, rates, []);
    }
    expect(physics.state.position.y).toBeGreaterThan(3.0);

    // Execute roll right and verify roll persists when stick returns to neutral (no self-leveling!)
    for (let i = 0; i < 20; i++) {
      physics.step(1 / 60, makeInput({ throttle01: 0.4, roll: 0.8 }), calmEnv, rates, []);
    }
    const euler = new THREE.Euler().setFromQuaternion(physics.state.quaternion, 'YXZ');
    expect(Math.abs(euler.z)).toBeGreaterThan(0.5);
  });

  it('triggers crash on inverted high-speed ground impact and resets cleanly', () => {
    const physics = new DronePhysics();
    physics.setFlightMode('acro');
    physics.state.position.set(0, 1.5, 0);
    physics.state.grounded = false;
    physics.state.velocity.set(0, -10, 0);
    physics.state.quaternion.setFromEuler(new THREE.Euler(Math.PI, 0, 0));

    let crashed = false;
    for (let i = 0; i < 20; i++) {
      const res = physics.step(1 / 60, makeInput({ throttle01: 0 }), calmEnv, rates, []);
      if (res.justCrashed) crashed = true;
    }
    expect(crashed).toBe(true);
    expect(physics.state.crashed).toBe(true);

    physics.reset();
    expect(physics.state.crashed).toBe(false);
    expect(physics.state.batteryPercent).toBe(100);
  });

  it('executes a full 360-degree flip and supports Turtle Flip recovery after crash', () => {
    const physics = new DronePhysics();
    physics.setFlightMode('normal');
    physics.state.position.set(0, 10, 0);
    physics.state.grounded = false;

    expect(physics.triggerQuickTrick('frontflip')).toBe(true);
    let sawInverted = false;
    for (let i = 0; i < 45; i++) {
      physics.step(1 / 60, makeInput(), calmEnv, rates, []);
      const up = new THREE.Vector3(0, 1, 0).applyQuaternion(physics.state.quaternion);
      if (up.y < -0.5) sawInverted = true;
    }
    expect(sawInverted).toBe(true);
    expect(physics.isPerformingTrick()).toBe(false);

    // Simulate crash & verify Turtle Mode flips upright
    physics.state.crashed = true;
    expect(physics.turtleFlip()).toBe(true);
    expect(physics.state.crashed).toBe(false);
  });
});

describe('CourseManager gates and precision landings', () => {
  it('detects gate crossing and scores precision pad landing', () => {
    const course = new CourseManager();
    course.configure(
      'racing',
      [
        {
          id: 0,
          position: new THREE.Vector3(0, 4, -10),
          normal: new THREE.Vector3(0, 0, -1),
          right: new THREE.Vector3(1, 0, 0),
          up: new THREE.Vector3(0, 1, 0),
          width: 6,
          height: 5,
          rotationY: 0,
        },
        {
          id: 1,
          position: new THREE.Vector3(0, 16, -10),
          normal: new THREE.Vector3(0, 1, 0),
          right: new THREE.Vector3(1, 0, 0),
          up: new THREE.Vector3(0, 0, -1),
          width: 7,
          height: 7,
          rotationY: 0,
          pitchX: Math.PI / 2,
          tag: 'CLIMB UP ↑',
        },
      ],
      [
        {
          id: 'home',
          name: 'Home Pad',
          position: new THREE.Vector3(0, 0, 0),
          radius: 2.0,
          difficulty: 'Easy',
        },
      ]
    );

    course.update(0.016, new THREE.Vector3(0, 4, -9), false, 0);
    const gate1Events = course.update(0.016, new THREE.Vector3(0, 4, -11), false, 0);
    expect(gate1Events.some((e) => e.type === 'gate_passed')).toBe(true);

    // Climb straight UP through horizontal climb ring (Gate 2)
    course.update(0.016, new THREE.Vector3(0, 15, -10), false, 0);
    const events = course.update(0.016, new THREE.Vector3(0, 17, -10), false, 0);
    expect(events.some((e) => e.type === 'lap_complete')).toBe(true);

    const landEvents = course.update(0.016, new THREE.Vector3(0.1, 0.12, 0.1), true, 0.7);
    expect(landEvents.some((e) => e.type === 'landing_scored' && (e.score ?? 0) > 90)).toBe(true);
  });
});

describe('CinematicCoach lessons & scoring', () => {
  it('tracks Dronie progress, framing quality, and awards a completion grade', () => {
    const scene = new THREE.Scene();
    const coach = new CinematicCoach(scene);
    const lesson = coach.startLesson('dronie');

    const physics = new DronePhysics();
    physics.setFlightMode('cine');
    physics.teleportToPose(lesson.startPosition, lesson.startYawRad, lesson.startGimbalDeg);

    const camQuat = new THREE.Quaternion();
    let completed = false;
    // Simulate smooth glide along the Dronie pull-back path while keeping subject framed
    const endPos = lesson.waypoints[lesson.waypoints.length - 1];
    for (let i = 1; i <= 40; i++) {
      const u = i / 40;
      physics.state.position.lerpVectors(lesson.startPosition, endPos, u);
      physics.state.velocity.set(0, 1.5, 2.5);
      const lookMat = new THREE.Matrix4().lookAt(
        physics.state.position,
        lesson.subjectPosition,
        new THREE.Vector3(0, 1, 0)
      );
      camQuat.setFromRotationMatrix(lookMat);
      const res = coach.update(0.1, i * 0.1, physics.state, camQuat, makeInput({ pitch: -0.4, throttleRaw: 0.3 }));
      if (res.justCompleted) completed = true;
    }

    const st = coach.getState();
    expect(completed).toBe(true);
    expect(st.completed).toBe(true);
    expect(st.grade).toBe('S');
    expect(st.framingScore).toBeGreaterThanOrEqual(90);
    expect(st.smoothnessScore).toBeGreaterThanOrEqual(90);
  });
});

describe('Weather & ND Filter optical exposure + gimbal dial in Acro', () => {
  it('computes overexposure in bright sun without ND and optimal 1/120 with ND32', () => {
    const blown = computeCameraExposure('bright_sun', 'none');
    expect(blown.status).toBe('over');
    expect(blown.netEv).toBeGreaterThan(3);

    const balanced = computeCameraExposure('bright_sun', 'nd32');
    expect(balanced.status).toBe('optimal');
    expect(balanced.shutterLabel).toBe('1/120');

    const dark = computeCameraExposure('rain', 'nd64');
    expect(dark.status).toBe('under');

    const snowy = computeCameraExposure('snow', 'nd16');
    expect(snowy.status).toBe('optimal');
    expect(snowy.recommendedNd).toBe('nd16');
  });

  it('requires DJI CSC stick hold to arm rotors when enabled, then climbs cleanly', () => {
    const cscEnv: EnvironmentSettings = { ...calmEnv, requireCscArm: true };
    const physics = new DronePhysics(undefined, 'avata2');
    expect(physics.state.armed).toBe(false);

    // Pushing throttle up while disarmed keeps drone on pad with 0 RPM
    for (let i = 0; i < 30; i++) {
      physics.step(1 / 60, makeInput({ throttleRaw: 1.0 }), cscEnv, { rollMaxDegPerSec: 720, pitchMaxDegPerSec: 720, yawMaxDegPerSec: 540, expo: 0.35 }, []);
    }
    expect(physics.state.armed).toBe(false);
    expect(physics.state.grounded).toBe(true);

    // Hold DJI CSC (both sticks down & inward: left=↘, right=↙) for 0.7s -> motors arm!
    let armedEvent = false;
    for (let i = 0; i < 45; i++) {
      const res = physics.step(
        1 / 60,
        makeInput({ leftStickY: -0.9, leftStickX: 0.9, rightStickY: -0.9, rightStickX: -0.9 }),
        cscEnv,
        { rollMaxDegPerSec: 720, pitchMaxDegPerSec: 720, yawMaxDegPerSec: 540, expo: 0.35 },
        []
      );
      if (res.justArmed) armedEvent = true;
    }
    expect(armedEvent).toBe(true);
    expect(physics.state.armed).toBe(true);

    // Now throttle up lifts off cleanly!
    for (let i = 0; i < 60; i++) {
      physics.step(
        1 / 60,
        makeInput({ throttleRaw: 0.8 }),
        cscEnv,
        { rollMaxDegPerSec: 720, pitchMaxDegPerSec: 720, yawMaxDegPerSec: 540, expo: 0.35 },
        []
      );
    }
    expect(physics.state.position.y).toBeGreaterThan(2.0);
  });

  it('allows controller gimbal dial tilt in both Normal and Acro modes', () => {
    const physics = new DronePhysics(undefined, 'avata2');
    physics.setFlightMode('acro', 20);
    expect(physics.state.gimbalPitchDeg).toBe(20);

    physics.step(
      0.5,
      makeInput({ gimbalAbsolute: -1.0 }),
      calmEnv,
      { rollMaxDegPerSec: 720, pitchMaxDegPerSec: 720, yawMaxDegPerSec: 540, expo: 0.35 },
      []
    );
    expect(physics.state.gimbalPitchDeg).toBeLessThan(18);
  });

  it('drains battery faster and increases voltage sag in freezing snow & strong wind', () => {
    const calmWarm = new DronePhysics(undefined, 'avata2');
    calmWarm.armMotors();
    const snowWindy = new DronePhysics(undefined, 'avata2');
    snowWindy.armMotors();
    snowWindy.state.batteryTempC = -2;

    const warmEnv: EnvironmentSettings = { ...calmEnv, weather: 'partly_cloudy', ambientTempC: 22, windSpeed: 0 };
    const harshEnv: EnvironmentSettings = { ...calmEnv, weather: 'snow', ambientTempC: -15, windSpeed: 12 };
    const rates = { rollMaxDegPerSec: 720, pitchMaxDegPerSec: 720, yawMaxDegPerSec: 540, expo: 0.35 };

    // Climb & hover for 3 seconds in both environments
    for (let i = 0; i < 180; i++) {
      const inp = i < 40 ? makeInput({ throttleRaw: 0.7 }) : makeInput({ throttleRaw: 0 });
      calmWarm.step(1 / 60, inp, warmEnv, rates, []);
      snowWindy.step(1 / 60, inp, harshEnv, rates, []);
    }

    expect(snowWindy.state.batteryPercent).toBeLessThan(calmWarm.state.batteryPercent);
    expect(snowWindy.state.batteryVoltage).toBeLessThan(calmWarm.state.batteryVoltage);
    expect(snowWindy.state.currentAmps).toBeGreaterThan(calmWarm.state.currentAmps);
  });

  it('encodes and decodes shareable custom course URLs losslessly', () => {
    const items = [
      { k: 'g' as const, x: 12.4, y: 6.5, z: -28.2, ry: 0.45 },
      { k: 'r' as const, x: -8.0, y: 18.0, z: -42.5, ry: 0 },
      { k: 'p' as const, x: 20.0, y: 0.1, z: -15.5, ry: 0 },
    ];
    const encoded = encodeCustomCourse(items);
    const decoded = decodeCustomCourse(encoded);
    expect(decoded).toEqual(items);
  });

  it('softens Acro throttle sensitivity around hover mid-point while preserving 0% and 100% endpoints', () => {
    expect(applyThrottleExpo(0, 0.44, 0.35)).toBeCloseTo(0, 5);
    expect(applyThrottleExpo(0.44, 0.44, 0.35)).toBeCloseTo(0.44, 5);
    expect(applyThrottleExpo(1, 0.44, 0.35)).toBeCloseTo(1, 5);
    // Small nudge (+0.06 above hover) produces a gentler output change than linear when expo > 0
    const nudged = applyThrottleExpo(0.5, 0.44, 0.4);
    expect(nudged - 0.44).toBeLessThan(0.05);
    expect(nudged - 0.44).toBeGreaterThan(0.03);
  });

  it('records 30Hz flight frames and interpolates replay with 0.5x slow-mo toggle', () => {
    const replay = new FlightReplaySystem();
    const physics = new DronePhysics();
    for (let i = 0; i < 40; i++) {
      physics.state.position.set(i * 0.5, 2 + i * 0.1, -i);
      replay.recordFrame(1 / 30, physics.state);
    }
    expect(replay.startReplay()).toBe(true);
    expect(replay.isActive()).toBe(true);
    const s1 = replay.sampleAndAdvance(0.2);
    expect(s1).not.toBeNull();
    expect(s1!.pos.x).toBeGreaterThan(0);

    expect(replay.toggleSlowMo()).toBe(true);
    const before = replay.getStatus().currentSec;
    replay.sampleAndAdvance(0.2);
    expect(replay.getStatus().currentSec - before).toBeCloseTo(0.1, 4);
  });

  it('saves GhostPacer best lap only when faster and paces interpolated 3D position', () => {
    const scene = new THREE.Scene();
    const ghost = new GhostPacer(scene);
    ghost.setScenario('racing');

    const pos = new THREE.Vector3();
    const quat = new THREE.Quaternion();
    // Record a 2.0s lap
    for (let i = 0; i <= 20; i++) {
      pos.set(i * 2, 5, -i * 3);
      ghost.update(0.1, true, i * 0.1, pos, quat);
    }
    expect(ghost.onLapComplete(2.0)).toBe(true);
    expect(ghost.hasBestGhost()).toBe(true);
    expect(ghost.getBestLapTime()).toBeCloseTo(2.0, 4);

    // Slower lap (2.8s) must NOT overwrite best ghost
    for (let i = 0; i <= 20; i++) {
      pos.set(i, 5, -i);
      ghost.update(0.14, true, i * 0.14, pos, quat);
    }
    expect(ghost.onLapComplete(2.8)).toBe(false);
    expect(ghost.getBestLapTime()).toBeCloseTo(2.0, 4);

    // Next race run shows active ghost pacing
    const res = ghost.update(0.05, true, 1.0, new THREE.Vector3(0, 5, 0), quat);
    expect(res.ghostActive).toBe(true);
    expect(res.distanceDeltaM).not.toBeNull();
  });

  it('arms cleanly in ACRO via DJI CSC without flipping or crashing during stick release', () => {
    const cscEnv: EnvironmentSettings = { ...calmEnv, requireCscArm: true };
    const physics = new DronePhysics(undefined, 'avata2');
    physics.setFlightMode('acro');
    const rates = { rollMaxDegPerSec: 670, pitchMaxDegPerSec: 670, yawMaxDegPerSec: 500, expo: 0.3 };

    // Hold both sticks DOWN & IN (↘ ↙) past 0.65s arm threshold (continue holding 0.2s extra!)
    let armed = false;
    for (let i = 0; i < 55; i++) {
      const r = physics.step(
        1 / 60,
        makeInput({
          leftStickY: -0.95,
          leftStickX: 0.9,
          rightStickY: -0.95,
          rightStickX: -0.9,
          pitch: -0.95,
          roll: -0.9,
          yaw: 0.9,
          throttleRaw: -0.95,
          throttle01: 0.02,
        }),
        cscEnv,
        rates,
        []
      );
      if (r.justArmed) armed = true;
    }
    expect(armed).toBe(true);
    expect(physics.state.crashed).toBe(false);

    // Simulate messy spring-centered release: left stick springs to 0.50 while right stick is still pitched back!
    for (let i = 0; i < 25; i++) {
      physics.step(
        1 / 60,
        makeInput({
          throttle01: 0.5,
          throttleRaw: 0,
          pitch: -0.85,
          roll: -0.7,
        }),
        cscEnv,
        rates,
        []
      );
    }
    expect(physics.state.crashed).toBe(false);
    expect(physics.state.grounded).toBe(true);

    // Release right stick to center, wait past 0.35s lockout, then apply throttle to lift off cleanly!
    for (let i = 0; i < 65; i++) {
      physics.step(
        1 / 60,
        makeInput({ throttle01: 0.65, pitch: 0, roll: 0, yaw: 0 }),
        cscEnv,
        rates,
        []
      );
    }
    expect(physics.state.crashed).toBe(false);
    expect(physics.state.grounded).toBe(false);
    expect(physics.state.position.y).toBeGreaterThan(2.0);
  });

  it('executes DJI Avata 2 Easy-ACRO 180° Drift while carrying forward momentum and holding altitude', () => {
    const physics = new DronePhysics(undefined, 'avata2');
    physics.setFlightMode('normal');
    physics.armMotors();
    physics.state.position.set(0, 5.0, 0);
    physics.state.velocity.set(0, 0, -10.0); // flying fast forward (-Z)
    physics.state.grounded = false;

    const rates = { rollMaxDegPerSec: 670, pitchMaxDegPerSec: 670, yawMaxDegPerSec: 500, expo: 0.3 };
    expect(physics.triggerQuickTrick('drift_180')).toBe(true);

    for (let i = 0; i < 45; i++) {
      physics.step(1 / 60, makeInput(), calmEnv, rates, []);
    }
    expect(physics.isPerformingTrick()).toBe(false);
    // Heading rotated ~180° (nose now points +Z instead of -Z!)
    const forwardAfter = new THREE.Vector3(0, 0, -1).applyQuaternion(physics.state.quaternion);
    expect(forwardAfter.z).toBeGreaterThan(0.95);
    // Kept drifting along -Z momentum and stayed near 5m altitude!
    expect(physics.state.position.z).toBeLessThan(-4.0);
    expect(Math.abs(physics.state.position.y - 5.0)).toBeLessThan(0.5);
  });
});
