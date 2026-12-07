import * as THREE from 'three';
import { DroneProfileId, FlightMode } from '../types';

export interface StabilizedModeSpec {
  maxTiltRad: number;
  maxHorizSpeed: number;
  maxClimbSpeed: number;
  maxDescentSpeed: number;
  verticalResponsiveness: number; // real DJI vertical velocity tracking gain
  maxVerticalAccel: number; // m/s^2 cap so Cine/Normal don't jerk vertically
  maxYawRateRad: number;
  horizResponsiveness: number;
  brakeDamping: number;
  attitudeGain: number;
}

export interface DroneProfileSpec {
  id: DroneProfileId;
  name: string;
  shortName: string;
  summary: string;
  weightGrams: number;
  batteryLabel: string;
  batteryFullVolts: number;
  batteryEmptyVolts: number;
  batteryInternalResistance: number;
  windSensitivity: number; // multiplier on wind force (lighter drones feel wind more!)
  acroMaxTwr: number; // max thrust-to-weight ratio
  acroMaxSpeedMs: number; // realistic top horizontal speed in Manual/Acro
  acroDragLinear: number;
  acroDragQuad: number;
  motorTauSec: number; // brushless ESC/prop spool-up time constant
  stabilized: Record<Exclude<FlightMode, 'acro'>, StabilizedModeSpec>;
}

export const DRONE_PROFILES: Record<DroneProfileId, DroneProfileSpec> = {
  avata: {
    id: 'avata',
    name: 'DJI Avata (1st Gen)',
    shortName: 'Avata',
    summary: 'N: 8 m/s · S: 14 m/s · M: 27 m/s (60 mph) · 410g',
    weightGrams: 410,
    batteryLabel: '4S LI-ION BATTERY',
    batteryFullVolts: 17.0,
    batteryEmptyVolts: 13.2,
    batteryInternalResistance: 0.032,
    windSensitivity: 0.94,
    acroMaxTwr: 3.15,
    acroMaxSpeedMs: 27.0,
    acroDragLinear: 0.34,
    acroDragQuad: 0.025,
    motorTauSec: 0.044,
    stabilized: {
      cine: {
        maxTiltRad: THREE.MathUtils.degToRad(14),
        maxHorizSpeed: 5.0,
        maxClimbSpeed: 3.0,
        maxDescentSpeed: 3.0,
        verticalResponsiveness: 2.5,
        maxVerticalAccel: 4.0,
        maxYawRateRad: THREE.MathUtils.degToRad(50),
        horizResponsiveness: 2.9,
        brakeDamping: 5.6,
        attitudeGain: 7.8,
      },
      normal: {
        maxTiltRad: THREE.MathUtils.degToRad(24),
        maxHorizSpeed: 8.0,
        maxClimbSpeed: 6.0,
        maxDescentSpeed: 6.0,
        verticalResponsiveness: 3.4,
        maxVerticalAccel: 7.2,
        maxYawRateRad: THREE.MathUtils.degToRad(100),
        horizResponsiveness: 4.6,
        brakeDamping: 4.8,
        attitudeGain: 10.0,
      },
      sport: {
        maxTiltRad: THREE.MathUtils.degToRad(36),
        maxHorizSpeed: 14.0,
        maxClimbSpeed: 6.0,
        maxDescentSpeed: 6.0,
        verticalResponsiveness: 4.4,
        maxVerticalAccel: 10.5,
        maxYawRateRad: THREE.MathUtils.degToRad(160),
        horizResponsiveness: 6.0,
        brakeDamping: 3.3,
        attitudeGain: 12.2,
      },
    },
  },
  avata2: {
    id: 'avata2',
    name: 'DJI Avata 2',
    shortName: 'Avata 2',
    summary: 'N: 8 m/s · S: 16 m/s · M: 27 m/s (60 mph) · 377g',
    weightGrams: 377,
    batteryLabel: '4S LI-ION BATTERY',
    batteryFullVolts: 17.0,
    batteryEmptyVolts: 13.2,
    batteryInternalResistance: 0.028,
    windSensitivity: 1.0,
    acroMaxTwr: 3.3,
    acroMaxSpeedMs: 27.0,
    acroDragLinear: 0.3,
    acroDragQuad: 0.022,
    motorTauSec: 0.04,
    stabilized: {
      cine: {
        maxTiltRad: THREE.MathUtils.degToRad(14),
        maxHorizSpeed: 5.0,
        maxClimbSpeed: 3.0,
        maxDescentSpeed: 3.0,
        verticalResponsiveness: 2.6,
        maxVerticalAccel: 4.2,
        maxYawRateRad: THREE.MathUtils.degToRad(50),
        horizResponsiveness: 3.0,
        brakeDamping: 5.8,
        attitudeGain: 8.0,
      },
      normal: {
        maxTiltRad: THREE.MathUtils.degToRad(24),
        maxHorizSpeed: 8.0,
        maxClimbSpeed: 6.0,
        maxDescentSpeed: 6.0,
        verticalResponsiveness: 3.5,
        maxVerticalAccel: 7.5,
        maxYawRateRad: THREE.MathUtils.degToRad(105),
        horizResponsiveness: 4.8,
        brakeDamping: 5.0,
        attitudeGain: 10.5,
      },
      sport: {
        maxTiltRad: THREE.MathUtils.degToRad(38),
        maxHorizSpeed: 16.0,
        maxClimbSpeed: 9.0,
        maxDescentSpeed: 9.0,
        verticalResponsiveness: 4.8,
        maxVerticalAccel: 12.5,
        maxYawRateRad: THREE.MathUtils.degToRad(170),
        horizResponsiveness: 6.4,
        brakeDamping: 3.2,
        attitudeGain: 13.0,
      },
    },
  },
  neo: {
    id: 'neo',
    name: 'DJI Neo',
    shortName: 'DJI Neo',
    summary: 'N: 6 m/s · S: 8 m/s · M: 16 m/s (36 mph) · 135g',
    weightGrams: 135,
    batteryLabel: '2S LI-ION BATTERY',
    batteryFullVolts: 8.6,
    batteryEmptyVolts: 6.8,
    batteryInternalResistance: 0.022,
    windSensitivity: 1.55,
    acroMaxTwr: 2.5,
    acroMaxSpeedMs: 16.0,
    acroDragLinear: 0.42,
    acroDragQuad: 0.038,
    motorTauSec: 0.032,
    stabilized: {
      cine: {
        maxTiltRad: THREE.MathUtils.degToRad(12),
        maxHorizSpeed: 3.5,
        maxClimbSpeed: 2.0,
        maxDescentSpeed: 2.0,
        verticalResponsiveness: 2.4,
        maxVerticalAccel: 3.5,
        maxYawRateRad: THREE.MathUtils.degToRad(45),
        horizResponsiveness: 3.2,
        brakeDamping: 6.0,
        attitudeGain: 8.5,
      },
      normal: {
        maxTiltRad: THREE.MathUtils.degToRad(20),
        maxHorizSpeed: 6.0,
        maxClimbSpeed: 2.0,
        maxDescentSpeed: 2.0,
        verticalResponsiveness: 3.2,
        maxVerticalAccel: 5.5,
        maxYawRateRad: THREE.MathUtils.degToRad(95),
        horizResponsiveness: 4.5,
        brakeDamping: 5.5,
        attitudeGain: 10.5,
      },
      sport: {
        maxTiltRad: THREE.MathUtils.degToRad(28),
        maxHorizSpeed: 8.0,
        maxClimbSpeed: 3.0,
        maxDescentSpeed: 2.0,
        verticalResponsiveness: 4.2,
        maxVerticalAccel: 8.0,
        maxYawRateRad: THREE.MathUtils.degToRad(145),
        horizResponsiveness: 5.8,
        brakeDamping: 4.2,
        attitudeGain: 12.0,
      },
    },
  },
  mini4pro: {
    id: 'mini4pro',
    name: 'DJI Mini 4 Pro',
    shortName: 'Mini 4 Pro',
    summary: 'C: 6 m/s · N: 12 m/s · S: 16 m/s (36 mph) · 249g',
    weightGrams: 249,
    batteryLabel: '2S LI-ION BATTERY',
    batteryFullVolts: 8.5,
    batteryEmptyVolts: 6.6,
    batteryInternalResistance: 0.024,
    windSensitivity: 1.15,
    acroMaxTwr: 2.8,
    acroMaxSpeedMs: 20.0,
    acroDragLinear: 0.34,
    acroDragQuad: 0.028,
    motorTauSec: 0.044,
    stabilized: {
      cine: {
        maxTiltRad: THREE.MathUtils.degToRad(15),
        maxHorizSpeed: 6.0,
        maxClimbSpeed: 3.0,
        maxDescentSpeed: 3.0,
        verticalResponsiveness: 2.5,
        maxVerticalAccel: 4.0,
        maxYawRateRad: THREE.MathUtils.degToRad(50),
        horizResponsiveness: 3.0,
        brakeDamping: 5.8,
        attitudeGain: 7.5,
      },
      normal: {
        maxTiltRad: THREE.MathUtils.degToRad(30),
        maxHorizSpeed: 12.0,
        maxClimbSpeed: 5.0,
        maxDescentSpeed: 5.0,
        verticalResponsiveness: 3.3,
        maxVerticalAccel: 7.0,
        maxYawRateRad: THREE.MathUtils.degToRad(110),
        horizResponsiveness: 4.6,
        brakeDamping: 4.8,
        attitudeGain: 9.5,
      },
      sport: {
        maxTiltRad: THREE.MathUtils.degToRad(35),
        maxHorizSpeed: 16.0,
        maxClimbSpeed: 5.0,
        maxDescentSpeed: 5.0,
        verticalResponsiveness: 4.4,
        maxVerticalAccel: 10.0,
        maxYawRateRad: THREE.MathUtils.degToRad(150),
        horizResponsiveness: 6.0,
        brakeDamping: 3.5,
        attitudeGain: 11.5,
      },
    },
  },
  fpv5: {
    id: 'fpv5',
    name: 'DJI FPV / 5" O4 Freestyle',
    shortName: 'DJI FPV / 5"',
    summary: 'N: 15 m/s · S: 27 m/s · M: 39 m/s (87 mph) · 795g',
    weightGrams: 795,
    batteryLabel: '6S LIPO BATTERY',
    batteryFullVolts: 25.2,
    batteryEmptyVolts: 21.0,
    batteryInternalResistance: 0.032,
    windSensitivity: 0.85,
    acroMaxTwr: 5.2,
    acroMaxSpeedMs: 39.0,
    acroDragLinear: 0.22,
    acroDragQuad: 0.014,
    motorTauSec: 0.034,
    stabilized: {
      cine: {
        maxTiltRad: THREE.MathUtils.degToRad(16),
        maxHorizSpeed: 6.5,
        maxClimbSpeed: 3.5,
        maxDescentSpeed: 3.0,
        verticalResponsiveness: 2.8,
        maxVerticalAccel: 5.0,
        maxYawRateRad: THREE.MathUtils.degToRad(55),
        horizResponsiveness: 3.4,
        brakeDamping: 5.4,
        attitudeGain: 8.0,
      },
      normal: {
        maxTiltRad: THREE.MathUtils.degToRad(30),
        maxHorizSpeed: 15.0,
        maxClimbSpeed: 8.0,
        maxDescentSpeed: 5.0,
        verticalResponsiveness: 4.0,
        maxVerticalAccel: 10.5,
        maxYawRateRad: THREE.MathUtils.degToRad(115),
        horizResponsiveness: 5.2,
        brakeDamping: 4.5,
        attitudeGain: 10.5,
      },
      sport: {
        maxTiltRad: THREE.MathUtils.degToRad(48),
        maxHorizSpeed: 27.0,
        maxClimbSpeed: 15.0,
        maxDescentSpeed: 10.0,
        verticalResponsiveness: 5.4,
        maxVerticalAccel: 17.0,
        maxYawRateRad: THREE.MathUtils.degToRad(185),
        horizResponsiveness: 7.2,
        brakeDamping: 2.6,
        attitudeGain: 14.0,
      },
    },
  },
};
