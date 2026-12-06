import * as THREE from 'three';
import { DroneState, LandingPad, RaceGate } from '../types';

export class MiniMapRadar {
  private readonly canvas: HTMLCanvasElement;
  private readonly ctx: CanvasRenderingContext2D;
  private readonly size = 136;
  private readonly tmpEuler = new THREE.Euler(0, 0, 0, 'YXZ');

  constructor(canvas: HTMLCanvasElement) {
    this.canvas = canvas;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    this.canvas.width = this.size * dpr;
    this.canvas.height = this.size * dpr;
    this.ctx = canvas.getContext('2d')!;
    this.ctx.scale(dpr, dpr);
  }

  public update(params: {
    visible: boolean;
    state: DroneState;
    gates: RaceGate[];
    activeGateIndex: number;
    pads: LandingPad[];
    people: Array<{ x: number; z: number; ducking: boolean }>;
    vehicles?: Array<{ x: number; z: number; kind: 'car' | 'boat' }>;
  }): void {
    this.canvas.style.display = params.visible ? 'block' : 'none';
    if (!params.visible) return;

    const { state, gates, activeGateIndex, pads, people, vehicles = [] } = params;
    const ctx = this.ctx;
    const s = this.size;
    const cx = s * 0.5;
    const cy = s * 0.5;
    const r = s * 0.46;

    ctx.clearRect(0, 0, s, s);

    // Glass circular radar disc
    ctx.save();
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(11, 17, 28, 0.78)';
    ctx.fill();
    ctx.lineWidth = 1.5;
    ctx.strokeStyle = 'rgba(148, 163, 184, 0.34)';
    ctx.stroke();
    ctx.clip();

    // Concentric range rings (45m & 90m)
    ctx.strokeStyle = 'rgba(148, 163, 184, 0.16)';
    ctx.lineWidth = 1;
    for (const frac of [0.38, 0.72]) {
      ctx.beginPath();
      ctx.arc(cx, cy, r * frac, 0, Math.PI * 2);
      ctx.stroke();
    }

    // Crosshairs
    ctx.beginPath();
    ctx.moveTo(cx - r, cy);
    ctx.lineTo(cx + r, cy);
    ctx.moveTo(cx, cy - r);
    ctx.lineTo(cx, cy + r);
    ctx.stroke();

    // Camera FOV wedge pointing straight UP (heading-up radar!)
    ctx.fillStyle = 'rgba(56, 189, 248, 0.14)';
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.arc(cx, cy, r * 0.88, -Math.PI * 0.5 - 0.42, -Math.PI * 0.5 + 0.42);
    ctx.closePath();
    ctx.fill();

    // Extract drone yaw heading
    this.tmpEuler.setFromQuaternion(state.quaternion, 'YXZ');
    const yaw = this.tmpEuler.y;
    const cosY = Math.cos(yaw);
    const sinY = Math.sin(yaw);

    // Dynamic range (90m default, expands smoothly if far from Home)
    const homeDist = Math.hypot(
      state.homePosition.x - state.position.x,
      state.homePosition.z - state.position.z
    );
    const rangeM = Math.max(95, Math.min(180, homeDist * 1.25));
    const scale = (r - 10) / rangeM;

    const toRadar = (wx: number, wz: number): { x: number; y: number; clamped: boolean } => {
      const dx = wx - state.position.x;
      const dz = wz - state.position.z;
      // Rotate world offset into drone-heading-up frame (drone forward = -Z -> screen UP = -Y)
      const rx = dx * cosY - dz * sinY;
      const rz = dx * sinY + dz * cosY;
      let px = rx * scale;
      let py = rz * scale;
      const d = Math.hypot(px, py);
      let clamped = false;
      if (d > r - 8) {
        const k = (r - 8) / d;
        px *= k;
        py *= k;
        clamped = true;
      }
      return { x: cx + px, y: cy + py, clamped };
    };

    // 1. Compass North indicator rotating on outer rim
    const northPt = toRadar(state.position.x, state.position.z - 500);
    ctx.fillStyle = '#f87171';
    ctx.font = 'bold 9px -apple-system, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('N', northPt.x, northPt.y);

    // 2. Landing Pads (green squares)
    for (const pad of pads) {
      const pt = toRadar(pad.position.x, pad.position.z);
      ctx.fillStyle = pad.id === 'home' ? '#f59e0b' : '#22c55e';
      ctx.fillRect(pt.x - 2.5, pt.y - 2.5, 5, 5);
    }

    // 3. Pedestrians (orange dots) & Moving Vehicles (magenta cars / cyan boats)
    for (const p of people) {
      const pt = toRadar(p.x, p.z);
      if (pt.clamped) continue;
      ctx.fillStyle = p.ducking ? '#ef4444' : '#fb923c';
      ctx.beginPath();
      ctx.arc(pt.x, pt.y, p.ducking ? 3.2 : 2.1, 0, Math.PI * 2);
      ctx.fill();
    }
    for (const v of vehicles) {
      const pt = toRadar(v.x, v.z);
      if (pt.clamped) continue;
      ctx.fillStyle = v.kind === 'boat' ? '#22d3ee' : '#e879f9';
      ctx.fillRect(pt.x - 2.5, pt.y - 2.5, 5, 5);
    }

    // 4. Racing Gates (dim cyan, active gate glowing amber diamond!)
    for (let i = 0; i < gates.length; i++) {
      const pt = toRadar(gates[i].position.x, gates[i].position.z);
      if (i === activeGateIndex) {
        ctx.save();
        ctx.translate(pt.x, pt.y);
        ctx.rotate(Math.PI / 4);
        ctx.fillStyle = '#fbbf24';
        ctx.fillRect(-3.5, -3.5, 7, 7);
        ctx.restore();
      } else {
        ctx.fillStyle = i < activeGateIndex ? 'rgba(52,211,153,0.5)' : 'rgba(56,189,248,0.55)';
        ctx.beginPath();
        ctx.arc(pt.x, pt.y, 2, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    // 5. Home ("H") Marker
    const homePt = toRadar(state.homePosition.x, state.homePosition.z);
    ctx.fillStyle = '#f59e0b';
    ctx.beginPath();
    ctx.arc(homePt.x, homePt.y, 6, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#0b111c';
    ctx.font = 'bold 8px -apple-system, sans-serif';
    ctx.fillText('H', homePt.x, homePt.y + 0.5);

    // 6. Wind direction arrow (top-right inside radar)
    const windSpd = Math.hypot(state.windVector.x, state.windVector.z);
    if (windSpd > 0.4) {
      const wx = state.windVector.x * cosY - state.windVector.z * sinY;
      const wz = state.windVector.x * sinY + state.windVector.z * cosY;
      const wAngle = Math.atan2(wz, wx);
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(wAngle);
      ctx.strokeStyle = 'rgba(103, 232, 249, 0.72)';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(-14, 0);
      ctx.lineTo(14, 0);
      ctx.lineTo(9, -3.5);
      ctx.moveTo(14, 0);
      ctx.lineTo(9, 3.5);
      ctx.stroke();
      ctx.restore();
    }

    // 7. Center Drone Arrow
    ctx.fillStyle = '#38bdf8';
    ctx.beginPath();
    ctx.moveTo(cx, cy - 7);
    ctx.lineTo(cx + 5, cy + 5);
    ctx.lineTo(cx, cy + 2.5);
    ctx.lineTo(cx - 5, cy + 5);
    ctx.closePath();
    ctx.fill();

    ctx.restore();
  }
}
