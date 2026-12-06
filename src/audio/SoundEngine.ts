import { DroneState, EnvironmentSettings } from '../types';

export class SoundEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private motorOscs: OscillatorNode[] = [];
  private motorGain: GainNode | null = null;
  private motorFilter: BiquadFilterNode | null = null;
  private windGain: GainNode | null = null;
  private windFilter: BiquadFilterNode | null = null;
  private initialized = false;
  private lowBattBeepTimer = 0;

  public unlock(): void {
    if (this.initialized) {
      if (this.ctx && this.ctx.state === 'suspended') {
        void this.ctx.resume();
      }
      return;
    }

    const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;

    try {
      const ctx = new AudioCtx();
      this.ctx = ctx;

      const master = ctx.createGain();
      master.gain.value = 0.35;
      master.connect(ctx.destination);
      this.masterGain = master;

      // 4 independent slightly-detuned brushless motor oscillators for authentic quadcopter chorus
      const mFilter = ctx.createBiquadFilter();
      mFilter.type = 'bandpass';
      mFilter.frequency.value = 340;
      mFilter.Q.value = 1.4;

      const mGain = ctx.createGain();
      mGain.gain.value = 0.0;

      mFilter.connect(mGain);
      mGain.connect(master);

      this.motorOscs = [];
      const types: OscillatorType[] = ['sawtooth', 'triangle', 'sawtooth', 'triangle'];
      for (let i = 0; i < 4; i++) {
        const osc = ctx.createOscillator();
        osc.type = types[i];
        osc.frequency.value = 110 + i * 3;
        osc.connect(mFilter);
        osc.start();
        this.motorOscs.push(osc);
      }

      this.motorFilter = mFilter;
      this.motorGain = mGain;

      // Filtered white noise for airspeed / wind rush
      const bufferSize = ctx.sampleRate * 2;
      const noiseBuffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
      const data = noiseBuffer.getChannelData(0);
      for (let i = 0; i < bufferSize; i++) {
        data[i] = Math.random() * 2 - 1;
      }
      const noise = ctx.createBufferSource();
      noise.buffer = noiseBuffer;
      noise.loop = true;

      const wFilter = ctx.createBiquadFilter();
      wFilter.type = 'bandpass';
      wFilter.frequency.value = 480;
      wFilter.Q.value = 0.8;

      const wGain = ctx.createGain();
      wGain.gain.value = 0.0;

      noise.connect(wFilter);
      wFilter.connect(wGain);
      wGain.connect(master);
      noise.start();

      this.windFilter = wFilter;
      this.windGain = wGain;
      this.initialized = true;
    } catch {
      // Audio unavailable
    }
  }

  public update(
    state: DroneState,
    env: EnvironmentSettings,
    dt: number,
    paused: boolean,
    propwashIntensity = 0
  ): void {
    if (!this.initialized || !this.ctx || !this.masterGain) return;

    const now = this.ctx.currentTime;
    const enabled = env.soundEnabled && !paused;
    this.masterGain.gain.setTargetAtTime(enabled ? env.soundVolume * 0.45 : 0, now, 0.05);

    if (!enabled) return;

    const avgRpm =
      (state.motorRpms[0] + state.motorRpms[1] + state.motorRpms[2] + state.motorRpms[3]) * 0.25;

    if (this.motorOscs.length === 4 && this.motorFilter && this.motorGain) {
      if (state.crashed || !state.armed || avgRpm < 0.02) {
        this.motorGain.gain.setTargetAtTime(0, now, 0.04);
      } else {
        const modeScale =
          state.flightMode === 'acro' ? 1.38 : state.flightMode === 'sport' ? 1.15 : 0.92;
        const detunes = [1.0, 1.018, 1.99, 2.025];
        for (let i = 0; i < 4; i++) {
          const rpm = state.motorRpms[i];
          const washWobble = propwashIntensity * Math.sin(now * (34 + i * 7)) * 18;
          const freq = (92 + rpm * 355) * modeScale * detunes[i] + washWobble;
          this.motorOscs[i].frequency.setTargetAtTime(Math.max(40, freq), now, 0.025);
        }
        this.motorFilter.frequency.setTargetAtTime(
          220 + avgRpm * 1550 * modeScale + propwashIntensity * 320,
          now,
          0.04
        );
        const targetGain = state.grounded ? 0.03 : 0.065 + avgRpm * 0.12 + propwashIntensity * 0.03;
        this.motorGain.gain.setTargetAtTime(targetGain, now, 0.04);
      }
    }

    if (this.windGain && this.windFilter) {
      const airSpeed = state.velocity.clone().sub(state.windVector).length();
      const windLevel = Math.min(1, airSpeed / 30);
      this.windGain.gain.setTargetAtTime(windLevel * 0.14, now, 0.06);
      this.windFilter.frequency.setTargetAtTime(300 + windLevel * 1100, now, 0.06);
    }

    // Periodic low-battery warning beep (<20%)
    if (env.batterySimulation && !state.crashed && !state.grounded && state.batteryPercent < 20) {
      this.lowBattBeepTimer += dt;
      const interval = state.batteryPercent < 10 ? 0.7 : 1.6;
      if (this.lowBattBeepTimer >= interval) {
        this.lowBattBeepTimer = 0;
        this.playTone(state.batteryPercent < 10 ? 1320 : 980, 0.09, 'sine', 0.18);
      }
    } else {
      this.lowBattBeepTimer = 0;
    }
  }

  public playArmChime(): void {
    // Iconic ascending DJI ESC startup chime
    const notes = [880, 1174.66, 1567.98];
    notes.forEach((f, idx) => {
      setTimeout(() => this.playTone(f, 0.09, 'sine', 0.24), idx * 75);
    });
  }

  public playDisarmChime(): void {
    const notes = [1174.66, 783.99];
    notes.forEach((f, idx) => {
      setTimeout(() => this.playTone(f, 0.1, 'sine', 0.18), idx * 85);
    });
  }

  public playShutterClick(): void {
    this.playTone(2200, 0.025, 'square', 0.18);
    setTimeout(() => this.playTone(1450, 0.03, 'triangle', 0.14), 32);
  }

  public playGateChime(gateIndex: number): void {
    const freq = 587 + (gateIndex % 10) * 52;
    this.playTone(freq, 0.12, 'triangle', 0.28);
    setTimeout(() => this.playTone(freq * 1.25, 0.16, 'sine', 0.22), 70);
  }

  public playLapFanfare(): void {
    const notes = [523.25, 659.25, 783.99, 1046.5];
    notes.forEach((f, idx) => {
      setTimeout(() => this.playTone(f, 0.18, 'triangle', 0.26), idx * 85);
    });
  }

  public playLandingSuccess(score: number): void {
    const base = score >= 90 ? 660 : 520;
    this.playTone(base, 0.14, 'sine', 0.24);
    setTimeout(() => this.playTone(base * 1.5, 0.22, 'sine', 0.22), 90);
  }

  public playCrash(): void {
    if (!this.initialized || !this.ctx || !this.masterGain) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(140, now);
    osc.frequency.exponentialRampToValueAtTime(28, now + 0.28);
    gain.gain.setValueAtTime(0.45, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.3);
    osc.connect(gain);
    gain.connect(this.masterGain);
    osc.start(now);
    osc.stop(now + 0.32);
  }

  private playTone(
    freq: number,
    durationSec: number,
    type: OscillatorType,
    volume: number
  ): void {
    if (!this.initialized || !this.ctx || !this.masterGain) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    gain.gain.setValueAtTime(volume, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + durationSec);
    osc.connect(gain);
    gain.connect(this.masterGain);
    osc.start(now);
    osc.stop(now + durationSec + 0.02);
  }
}
