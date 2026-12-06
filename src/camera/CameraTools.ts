import * as THREE from 'three';
import { DroneState } from '../types';

export interface ReplayFrame {
  t: number;
  pos: THREE.Vector3;
  quat: THREE.Quaternion;
  gimbalPitchDeg: number;
  motorRpms: [number, number, number, number];
}

export interface ReplayStatus {
  active: boolean;
  progress: number; // 0..1
  durationSec: number;
  currentSec: number;
  slowMo: boolean;
  hasFrames: boolean;
}

export class FlightReplaySystem {
  private readonly maxFrames = 900; // 30 seconds at 30Hz
  private buffer: ReplayFrame[] = [];
  private recordAccum = 0;
  private clock = 0;

  private active = false;
  private playbackTime = 0;
  private slowMo = false;
  private snapshot: ReplayFrame[] = [];

  public recordFrame(dt: number, state: DroneState): void {
    if (this.active) return;
    this.clock += dt;
    this.recordAccum += dt;
    if (this.recordAccum < 1 / 30) return;
    this.recordAccum = 0;

    this.buffer.push({
      t: this.clock,
      pos: state.position.clone(),
      quat: state.quaternion.clone(),
      gimbalPitchDeg: state.gimbalPitchDeg,
      motorRpms: [...state.motorRpms] as [number, number, number, number],
    });
    if (this.buffer.length > this.maxFrames) {
      this.buffer.shift();
    }
  }

  public clear(): void {
    this.buffer = [];
    this.snapshot = [];
    this.active = false;
    this.playbackTime = 0;
  }

  public isActive(): boolean {
    return this.active;
  }

  public startReplay(): boolean {
    if (this.buffer.length < 15) return false;
    // Normalize timestamps to start at 0
    const t0 = this.buffer[0].t;
    this.snapshot = this.buffer.map((f) => ({
      ...f,
      t: f.t - t0,
    }));
    this.active = true;
    this.playbackTime = 0;
    this.slowMo = false;
    return true;
  }

  public stopReplay(): void {
    this.active = false;
  }

  public toggleSlowMo(): boolean {
    this.slowMo = !this.slowMo;
    return this.slowMo;
  }

  public getStatus(): ReplayStatus {
    const dur =
      this.snapshot.length > 1 ? this.snapshot[this.snapshot.length - 1].t : 0;
    return {
      active: this.active,
      progress: dur > 0 ? THREE.MathUtils.clamp(this.playbackTime / dur, 0, 1) : 0,
      durationSec: dur,
      currentSec: this.playbackTime,
      slowMo: this.slowMo,
      hasFrames: this.buffer.length >= 15,
    };
  }

  public sampleAndAdvance(dt: number): {
    pos: THREE.Vector3;
    quat: THREE.Quaternion;
    gimbalPitchDeg: number;
    motorRpms: [number, number, number, number];
  } | null {
    if (!this.active || this.snapshot.length < 2) return null;
    const dur = this.snapshot[this.snapshot.length - 1].t;
    this.playbackTime += dt * (this.slowMo ? 0.5 : 1.0);
    if (this.playbackTime > dur) {
      this.playbackTime = 0; // loop smoothly!
    }

    let lo = 0;
    let hi = this.snapshot.length - 1;
    while (lo + 1 < hi) {
      const mid = (lo + hi) >> 1;
      if (this.snapshot[mid].t <= this.playbackTime) lo = mid;
      else hi = mid;
    }
    const a = this.snapshot[lo];
    const b = this.snapshot[hi];
    const span = Math.max(0.0001, b.t - a.t);
    const alpha = THREE.MathUtils.clamp((this.playbackTime - a.t) / span, 0, 1);

    const pos = a.pos.clone().lerp(b.pos, alpha);
    const quat = a.quat.clone().slerp(b.quat, alpha);
    const gimbalPitchDeg = THREE.MathUtils.lerp(a.gimbalPitchDeg, b.gimbalPitchDeg, alpha);
    const motorRpms: [number, number, number, number] = [
      THREE.MathUtils.lerp(a.motorRpms[0], b.motorRpms[0], alpha),
      THREE.MathUtils.lerp(a.motorRpms[1], b.motorRpms[1], alpha),
      THREE.MathUtils.lerp(a.motorRpms[2], b.motorRpms[2], alpha),
      THREE.MathUtils.lerp(a.motorRpms[3], b.motorRpms[3], alpha),
    ];
    return { pos, quat, gimbalPitchDeg, motorRpms };
  }
}

export class VideoRecorder {
  private recorder: MediaRecorder | null = null;
  private chunks: Blob[] = [];
  private recording = false;
  private startedAtMs = 0;

  public isRecording(): boolean {
    return this.recording;
  }

  public getElapsedSec(): number {
    if (!this.recording) return 0;
    return (performance.now() - this.startedAtMs) / 1000;
  }

  public toggle(canvas: HTMLCanvasElement): { started: boolean; supported: boolean } {
    if (this.recording && this.recorder) {
      this.recorder.stop();
      this.recording = false;
      return { started: false, supported: true };
    }

    if (typeof MediaRecorder === 'undefined' || !canvas.captureStream) {
      return { started: false, supported: false };
    }

    try {
      const stream = canvas.captureStream(60);
      const mimeType = MediaRecorder.isTypeSupported('video/webm;codecs=vp9')
        ? 'video/webm;codecs=vp9'
        : MediaRecorder.isTypeSupported('video/webm;codecs=vp8')
          ? 'video/webm;codecs=vp8'
          : 'video/webm';

      this.chunks = [];
      const rec = new MediaRecorder(stream, {
        mimeType,
        videoBitsPerSecond: 6_500_000,
      });
      rec.ondataavailable = (ev) => {
        if (ev.data && ev.data.size > 0) this.chunks.push(ev.data);
      };
      rec.onstop = () => {
        const blob = new Blob(this.chunks, { type: mimeType });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        const stamp = new Date().toISOString().replace(/[:.]/g, '-').slice(0, 19);
        a.href = url;
        a.download = `dji-sim-flight-${stamp}.webm`;
        document.body.appendChild(a);
        a.click();
        a.remove();
        setTimeout(() => URL.revokeObjectURL(url), 4000);
      };
      rec.start(250);
      this.recorder = rec;
      this.recording = true;
      this.startedAtMs = performance.now();
      return { started: true, supported: true };
    } catch {
      return { started: false, supported: false };
    }
  }
}

export function captureCanvasPhoto(canvas: HTMLCanvasElement): void {
  const url = canvas.toDataURL('image/png');
  const a = document.createElement('a');
  const stamp = new Date().toISOString().replace(/[:.]/g, '-').slice(0, 19);
  a.href = url;
  a.download = `dji-sim-photo-${stamp}.png`;
  document.body.appendChild(a);
  a.click();
  a.remove();
}

export class LuminanceHistogram {
  private readonly displayCanvas: HTMLCanvasElement;
  private readonly displayCtx: CanvasRenderingContext2D;
  private readonly sampleCanvas: HTMLCanvasElement;
  private readonly sampleCtx: CanvasRenderingContext2D;
  private accum = 0;

  constructor(displayCanvas: HTMLCanvasElement) {
    this.displayCanvas = displayCanvas;
    this.displayCanvas.width = 128;
    this.displayCanvas.height = 44;
    this.displayCtx = displayCanvas.getContext('2d')!;

    this.sampleCanvas = document.createElement('canvas');
    this.sampleCanvas.width = 48;
    this.sampleCanvas.height = 27;
    this.sampleCtx = this.sampleCanvas.getContext('2d', { willReadFrequently: true })!;
  }

  public update(dt: number, visible: boolean, sourceCanvas: HTMLCanvasElement, exposureMult: number): void {
    this.displayCanvas.style.display = visible ? 'block' : 'none';
    if (!visible) return;

    this.accum += dt;
    if (this.accum < 0.14) return;
    this.accum = 0;

    try {
      this.sampleCtx.drawImage(sourceCanvas, 0, 0, 48, 27);
      const data = this.sampleCtx.getImageData(0, 0, 48, 27).data;
      const bins = new Uint16Array(32);
      let maxBin = 1;

      for (let i = 0; i < data.length; i += 4) {
        // Perceived luminance adjusted by current optical exposure factor
        const lum = (0.299 * data[i] + 0.587 * data[i + 1] + 0.114 * data[i + 2]) * exposureMult;
        const idx = Math.max(0, Math.min(31, Math.floor((lum / 255) * 31)));
        bins[idx] += 1;
        if (bins[idx] > maxBin) maxBin = bins[idx];
      }

      const ctx = this.displayCtx;
      ctx.clearRect(0, 0, 128, 44);
      ctx.fillStyle = 'rgba(11, 17, 28, 0.72)';
      ctx.fillRect(0, 0, 128, 44);

      const barW = 128 / 32;
      for (let i = 0; i < 32; i++) {
        const h = Math.round((bins[i] / maxBin) * 38);
        // Highlight clipped whites in red, crushed blacks in amber, midtones in crisp cyan/white
        ctx.fillStyle = i >= 29 ? '#ef4444' : i <= 2 ? '#f59e0b' : 'rgba(226, 232, 240, 0.82)';
        ctx.fillRect(i * barW, 43 - h, barW - 0.6, h);
      }
    } catch {
      // Ignore canvas read errors
    }
  }
}
