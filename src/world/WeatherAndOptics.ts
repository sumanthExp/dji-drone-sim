import * as THREE from 'three';
import { NdFilterType, WeatherCondition } from '../types';

export interface ExposureReadout {
  netEv: number; // 0 = optimal cinema exposure
  toneMappingExposure: number;
  cssFilter: string;
  shutterLabel: string; // e.g. "1/120"
  ndLabel: string; // e.g. "ND32"
  evLabel: string; // e.g. "EV 0.0"
  status: 'optimal' | 'over' | 'under';
  recommendedNd: NdFilterType;
}

const WEATHER_EV: Record<WeatherCondition, number> = {
  bright_sun: 5.0, // Harsh glare — needs ND32 or ND64
  partly_cloudy: 3.4, // Golden / mixed — needs ND8 or ND16
  overcast: 1.2, // Soft diffused — None or ND8
  rain: 0.2, // Dark storm — None
  snow: 4.0, // High snow albedo reflection — needs ND16!
};

const ND_STOPS: Record<NdFilterType, number> = {
  none: 0,
  nd8: 3,
  nd16: 4,
  nd32: 5,
  nd64: 6,
};

export const ND_LABELS: Record<NdFilterType, string> = {
  none: 'NO ND',
  nd8: 'ND8',
  nd16: 'ND16',
  nd32: 'ND32',
  nd64: 'ND64',
};

export const WEATHER_LABELS: Record<WeatherCondition, string> = {
  bright_sun: 'Harsh Sun (Glare)',
  partly_cloudy: 'Partly Cloudy',
  overcast: 'Overcast / Fog',
  rain: 'Light Rain',
  snow: 'Snowfall (Alpine)',
};

export function computeCameraExposure(
  weather: WeatherCondition,
  ndFilter: NdFilterType
): ExposureReadout {
  const weatherEv = WEATHER_EV[weather];
  const ndStops = ND_STOPS[ndFilter];
  const netEv = weatherEv - ndStops;

  // Map netEv to visual exposure:
  // netEv = 0 -> crisp 1.05 exposure
  // netEv = +5 (bright sun without ND) -> glaring 2.25 exposure + slight bloom wash
  // netEv = -5 (rain with ND64) -> dark 0.28 exposure
  const toneMappingExposure = THREE.MathUtils.clamp(
    1.05 * Math.pow(1.22, netEv),
    0.26,
    2.55
  );

  let cssFilter = 'none';
  if (netEv > 1.4) {
    const excess = Math.min(4, netEv - 1.4);
    const bright = 1 + excess * 0.14;
    const sat = Math.max(0.62, 1 - excess * 0.08);
    const contrast = 1 - excess * 0.04;
    cssFilter = `brightness(${bright.toFixed(2)}) saturate(${sat.toFixed(2)}) contrast(${contrast.toFixed(2)})`;
  } else if (netEv < -1.4) {
    const deficit = Math.min(4.5, -netEv - 1.4);
    const bright = Math.max(0.38, 1 - deficit * 0.13);
    const contrast = 1 + deficit * 0.04;
    cssFilter = `brightness(${bright.toFixed(2)}) contrast(${contrast.toFixed(2)})`;
  } else {
    // Optimal ND filter brings punchy cinema micro-contrast & rich color!
    cssFilter = 'contrast(1.06) saturate(1.08)';
  }

  // Real 180-degree shutter rule at 60fps = 1/120s when netEv ≈ 0
  const rawShutterDenom = Math.round(120 * Math.pow(2, Math.max(-1.5, netEv)));
  const standardShutters = [30, 50, 60, 100, 120, 240, 500, 1000, 2000, 4000];
  let nearestShutter = 120;
  let bestDiff = Infinity;
  for (const s of standardShutters) {
    const d = Math.abs(s - rawShutterDenom);
    if (d < bestDiff) {
      bestDiff = d;
      nearestShutter = s;
    }
  }

  const status: 'optimal' | 'over' | 'under' =
    netEv > 1.1 ? 'over' : netEv < -1.1 ? 'under' : 'optimal';

  const recommendedNd: NdFilterType =
    weather === 'bright_sun'
      ? 'nd32'
      : weather === 'snow'
        ? 'nd16'
        : weather === 'partly_cloudy'
          ? 'nd8'
          : 'none';

  const sign = netEv > 0.05 ? '+' : '';
  return {
    netEv,
    toneMappingExposure,
    cssFilter,
    shutterLabel: `1/${nearestShutter}`,
    ndLabel: ND_LABELS[ndFilter],
    evLabel: `EV ${sign}${netEv.toFixed(1)}`,
    status,
    recommendedNd,
  };
}

/** Lightweight 3D falling rain streak field centered around the active camera */
export class RainSystem {
  private readonly count = 420;
  private readonly positions: Float32Array;
  private readonly lineSegments: THREE.LineSegments;
  private readonly drops: Array<{ x: number; y: number; z: number; speed: number }> = [];

  constructor(scene: THREE.Scene) {
    this.positions = new Float32Array(this.count * 2 * 3);
    for (let i = 0; i < this.count; i++) {
      this.drops.push({
        x: (Math.random() - 0.5) * 44,
        y: Math.random() * 28,
        z: (Math.random() - 0.5) * 44,
        speed: 19 + Math.random() * 8,
      });
    }

    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(this.positions, 3));
    const mat = new THREE.LineBasicMaterial({
      color: 0xcbe4f9,
      transparent: true,
      opacity: 0.42,
      depthWrite: false,
    });
    this.lineSegments = new THREE.LineSegments(geo, mat);
    this.lineSegments.frustumCulled = false;
    this.lineSegments.visible = false;
    scene.add(this.lineSegments);
  }

  public update(
    dt: number,
    active: boolean,
    anchorPos: THREE.Vector3,
    windVector: THREE.Vector3
  ): void {
    this.lineSegments.visible = active;
    if (!active) return;

    const span = 44;
    const half = span * 0.5;
    const heightSpan = 28;
    const streakLen = 0.72;

    for (let i = 0; i < this.count; i++) {
      const d = this.drops[i];
      d.y -= d.speed * dt;
      d.x += windVector.x * 0.65 * dt;
      d.z += windVector.z * 0.65 * dt;

      if (d.y < -6) d.y += heightSpan;
      if (d.x > half) d.x -= span;
      if (d.x < -half) d.x += span;
      if (d.z > half) d.z -= span;
      if (d.z < -half) d.z += span;

      const wx = anchorPos.x + d.x;
      const wy = Math.max(0.1, anchorPos.y + d.y);
      const wz = anchorPos.z + d.z;

      const idx = i * 6;
      this.positions[idx] = wx;
      this.positions[idx + 1] = wy;
      this.positions[idx + 2] = wz;
      this.positions[idx + 3] = wx - windVector.x * 0.03;
      this.positions[idx + 4] = wy + streakLen;
      this.positions[idx + 5] = wz - windVector.z * 0.03;
    }

    const attr = this.lineSegments.geometry.getAttribute('position') as THREE.BufferAttribute;
    attr.needsUpdate = true;
  }
}

/** Swirling 3D snowfall particle field centered around the active camera */
export class SnowSystem {
  private readonly count = 560;
  private readonly positions: Float32Array;
  private readonly points: THREE.Points;
  private readonly flakes: Array<{
    x: number;
    y: number;
    z: number;
    fallSpeed: number;
    phase: number;
    driftAmp: number;
  }> = [];

  constructor(scene: THREE.Scene) {
    this.positions = new Float32Array(this.count * 3);
    for (let i = 0; i < this.count; i++) {
      this.flakes.push({
        x: (Math.random() - 0.5) * 48,
        y: Math.random() * 28,
        z: (Math.random() - 0.5) * 48,
        fallSpeed: 1.6 + Math.random() * 1.9,
        phase: Math.random() * Math.PI * 2,
        driftAmp: 0.6 + Math.random() * 1.1,
      });
    }

    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(this.positions, 3));
    const mat = new THREE.PointsMaterial({
      color: 0xffffff,
      size: 0.16,
      transparent: true,
      opacity: 0.85,
      depthWrite: false,
      sizeAttenuation: true,
    });
    this.points = new THREE.Points(geo, mat);
    this.points.frustumCulled = false;
    this.points.visible = false;
    scene.add(this.points);
  }

  public update(
    dt: number,
    timeSec: number,
    active: boolean,
    anchorPos: THREE.Vector3,
    windVector: THREE.Vector3
  ): void {
    this.points.visible = active;
    if (!active) return;

    const span = 48;
    const half = span * 0.5;
    const heightSpan = 28;

    for (let i = 0; i < this.count; i++) {
      const f = this.flakes[i];
      f.y -= f.fallSpeed * dt;
      f.x += (windVector.x * 0.5 + Math.sin(timeSec * 1.6 + f.phase) * f.driftAmp) * dt;
      f.z += (windVector.z * 0.5 + Math.cos(timeSec * 1.3 + f.phase) * f.driftAmp) * dt;

      if (f.y < -5) f.y += heightSpan;
      if (f.x > half) f.x -= span;
      if (f.x < -half) f.x += span;
      if (f.z > half) f.z -= span;
      if (f.z < -half) f.z += span;

      const i3 = i * 3;
      this.positions[i3] = anchorPos.x + f.x;
      this.positions[i3 + 1] = Math.max(0.08, anchorPos.y + f.y);
      this.positions[i3 + 2] = anchorPos.z + f.z;
    }

    const attr = this.points.geometry.getAttribute('position') as THREE.BufferAttribute;
    attr.needsUpdate = true;
  }
}
