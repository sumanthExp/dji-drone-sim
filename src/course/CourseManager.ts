import * as THREE from 'three';
import { CourseStatus, LandingPad, RaceGate, ScenarioId } from '../types';

export interface CourseEvent {
  type: 'gate_passed' | 'lap_complete' | 'landing_scored';
  title: string;
  subtitle: string;
  gateIndex?: number;
  score?: number;
  lapTimeSec?: number;
}

export class CourseManager {
  private scenario: ScenarioId = 'park';
  private gates: RaceGate[] = [];
  private pads: LandingPad[] = [];

  private activeGateIndex = 0;
  private lapNumber = 1;
  private currentLapTimeSec = 0;
  private bestLapTimeSec: number | null = null;
  private lastSplitTimeSec: number | null = null;
  private raceRunning = false;
  private prevDronePos = new THREE.Vector3();
  private hasPrevPos = false;

  private landingsCompleted = 0;
  private bestLandingScore = 0;
  private lastLandingScore: number | null = null;
  private lastLandingPadName: string | null = null;

  public configure(scenario: ScenarioId, gates: RaceGate[], pads: LandingPad[]): void {
    this.scenario = scenario;
    this.gates = gates;
    this.pads = pads;
    this.resetRun();
  }

  public resetRun(): void {
    this.activeGateIndex = 0;
    this.lapNumber = 1;
    this.currentLapTimeSec = 0;
    this.lastSplitTimeSec = null;
    this.raceRunning = false;
    this.hasPrevPos = false;
  }

  public getStatus(): CourseStatus {
    return {
      scenario: this.scenario,
      activeGateIndex: this.activeGateIndex,
      totalGates: this.gates.length,
      lapNumber: this.lapNumber,
      currentLapTimeSec: this.currentLapTimeSec,
      bestLapTimeSec: this.bestLapTimeSec,
      lastSplitTimeSec: this.lastSplitTimeSec,
      raceRunning: this.raceRunning,
      landingsCompleted: this.landingsCompleted,
      bestLandingScore: this.bestLandingScore,
      lastLandingScore: this.lastLandingScore,
      lastLandingPadName: this.lastLandingPadName,
    };
  }

  public getActiveGate(): RaceGate | null {
    if (this.gates.length === 0) return null;
    return this.gates[this.activeGateIndex] ?? null;
  }

  public update(
    dt: number,
    dronePos: THREE.Vector3,
    justLanded: boolean,
    landingVerticalSpeed: number
  ): CourseEvent[] {
    const events: CourseEvent[] = [];

    if (this.raceRunning) {
      this.currentLapTimeSec += dt;
    }

    // 1. Check active racing gate crossing (plane intersection through gate aperture)
    if (this.gates.length > 0 && this.hasPrevPos) {
      const gate = this.gates[this.activeGateIndex];
      const prevRel = this.prevDronePos.clone().sub(gate.position);
      const currRel = dronePos.clone().sub(gate.position);
      const prevDot = prevRel.dot(gate.normal);
      const currDot = currRel.dot(gate.normal);

      // Crossed the gate plane in either direction (forward preferred, allow both for forgiving practice)
      if ((prevDot <= 0 && currDot > 0) || (prevDot >= 0 && currDot < 0)) {
        const denom = Math.abs(prevDot - currDot) || 1e-6;
        const frac = Math.abs(prevDot) / denom;
        const crossPoint = this.prevDronePos.clone().lerp(dronePos, frac);
        const localOffset = crossPoint.sub(gate.position);

        // Compute lateral & vertical distances inside the 3D-oriented gate opening (supports horizontal dive/climb gates!)
        const lateral = Math.abs(localOffset.dot(gate.right));
        const vertical = Math.abs(localOffset.dot(gate.up));

        if (lateral <= gate.width * 0.54 && vertical <= gate.height * 0.54) {
          if (!this.raceRunning && this.activeGateIndex === 0) {
            this.raceRunning = true;
            this.currentLapTimeSec = 0;
          }
          this.lastSplitTimeSec = this.currentLapTimeSec;
          const passedGateNum = this.activeGateIndex + 1;
          this.activeGateIndex += 1;

          if (this.activeGateIndex >= this.gates.length) {
            // Lap finished!
            const lapTime = this.currentLapTimeSec;
            const isBest = this.bestLapTimeSec === null || lapTime < this.bestLapTimeSec;
            if (isBest) this.bestLapTimeSec = lapTime;

            events.push({
              type: 'lap_complete',
              title: isBest ? `NEW BEST LAP! ${lapTime.toFixed(2)}s` : `LAP ${this.lapNumber} COMPLETE`,
              subtitle: `Time: ${lapTime.toFixed(2)}s · Best: ${this.bestLapTimeSec!.toFixed(2)}s`,
              gateIndex: passedGateNum,
              lapTimeSec: lapTime,
            });

            this.lapNumber += 1;
            this.activeGateIndex = 0;
            this.currentLapTimeSec = 0;
          } else {
            events.push({
              type: 'gate_passed',
              title: `GATE ${passedGateNum} / ${this.gates.length}`,
              subtitle: `Split ${this.currentLapTimeSec.toFixed(2)}s`,
              gateIndex: passedGateNum,
            });
          }
        }
      }
    }

    this.prevDronePos.copy(dronePos);
    this.hasPrevPos = true;

    // 2. Check precision landing pads when touching down
    if (justLanded) {
      for (const pad of this.pads) {
        const horizDist = Math.hypot(dronePos.x - pad.position.x, dronePos.z - pad.position.z);
        const vertDist = Math.abs(dronePos.y - (pad.position.y + 0.12));
        if (horizDist <= pad.radius && vertDist < 0.85) {
          const centerAccuracy = Math.max(0, 1 - horizDist / pad.radius);
          const softness = THREE.MathUtils.clamp(1 - Math.max(0, landingVerticalSpeed - 0.8) / 4.2, 0.4, 1);
          const score = Math.round((centerAccuracy * 0.78 + softness * 0.22) * 100);

          this.landingsCompleted += 1;
          this.lastLandingScore = score;
          this.lastLandingPadName = pad.name;
          if (score > this.bestLandingScore) this.bestLandingScore = score;

          const grade =
            score >= 92 ? 'BULLSEYE!' : score >= 75 ? 'CLEAN LANDING' : 'TOUCHDOWN';
          events.push({
            type: 'landing_scored',
            title: `${grade} · ${score}%`,
            subtitle: `${pad.name} (${horizDist.toFixed(2)}m from center · ${landingVerticalSpeed.toFixed(1)} m/s)`,
            score,
          });
          break;
        }
      }
    }

    return events;
  }
}
