import * as THREE from 'three';
import { ScenarioId } from '../types';

export interface GhostSample {
  t: number;
  x: number;
  y: number;
  z: number;
  qx: number;
  qy: number;
  qz: number;
  qw: number;
}

interface SavedGhostRun {
  lapTimeSec: number;
  samples: GhostSample[];
}

const GHOST_STORAGE_KEY = 'dji_drone_sim_ghosts_v1';

export class GhostPacer {
  private readonly ghostMesh: THREE.Group;
  private scenario: ScenarioId = 'park';
  private recording: GhostSample[] = [];
  private recordAccum = 0;
  private bestRun: SavedGhostRun | null = null;
  private allSaved: Partial<Record<ScenarioId, SavedGhostRun>> = {};

  private readonly tmpPosA = new THREE.Vector3();
  private readonly tmpPosB = new THREE.Vector3();
  private readonly tmpQuatA = new THREE.Quaternion();
  private readonly tmpQuatB = new THREE.Quaternion();

  constructor(scene: THREE.Scene) {
    this.ghostMesh = this.buildGhostQuadMesh();
    this.ghostMesh.visible = false;
    scene.add(this.ghostMesh);
    this.loadAll();
  }

  private buildGhostQuadMesh(): THREE.Group {
    const g = new THREE.Group();
    const holoMat = new THREE.MeshBasicMaterial({
      color: 0x38bdf8,
      transparent: true,
      opacity: 0.42,
      wireframe: false,
      depthWrite: false,
    });
    const wireMat = new THREE.MeshBasicMaterial({
      color: 0x7dd3fc,
      transparent: true,
      opacity: 0.75,
      wireframe: true,
      depthWrite: false,
    });

    const body = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.08, 0.3), holoMat);
    const bodyWire = new THREE.Mesh(new THREE.BoxGeometry(0.19, 0.09, 0.31), wireMat);
    g.add(body, bodyWire);

    const ductGeo = new THREE.TorusGeometry(0.11, 0.016, 8, 20);
    ductGeo.rotateX(Math.PI / 2);
    for (const [x, z] of [
      [-0.17, -0.16],
      [0.17, -0.16],
      [-0.17, 0.16],
      [0.17, 0.16],
    ]) {
      const ring = new THREE.Mesh(ductGeo, wireMat);
      ring.position.set(x, 0.02, z);
      g.add(ring);
    }
    return g;
  }

  private loadAll(): void {
    try {
      const raw = localStorage.getItem(GHOST_STORAGE_KEY);
      if (raw) {
        this.allSaved = JSON.parse(raw);
      }
    } catch {
      // Ignore corrupt storage
    }
  }

  private saveAll(): void {
    try {
      localStorage.setItem(GHOST_STORAGE_KEY, JSON.stringify(this.allSaved));
    } catch {
      // Ignore storage quota
    }
  }

  public setScenario(scenario: ScenarioId): void {
    this.scenario = scenario;
    this.bestRun = this.allSaved[scenario] ?? null;
    this.resetCurrentLap();
  }

  public resetCurrentLap(): void {
    this.recording = [];
    this.recordAccum = 0;
    this.ghostMesh.visible = false;
  }

  public hasBestGhost(): boolean {
    return this.bestRun !== null && this.bestRun.samples.length > 2;
  }

  public getBestLapTime(): number | null {
    return this.bestRun ? this.bestRun.lapTimeSec : null;
  }

  public onLapComplete(lapTimeSec: number): boolean {
    if (this.recording.length < 3) {
      this.resetCurrentLap();
      return false;
    }
    const isBest = !this.bestRun || lapTimeSec < this.bestRun.lapTimeSec;
    if (isBest) {
      // Round coordinates slightly to keep localStorage lightweight
      const compact: GhostSample[] = this.recording.map((s) => ({
        t: Math.round(s.t * 100) / 100,
        x: Math.round(s.x * 100) / 100,
        y: Math.round(s.y * 100) / 100,
        z: Math.round(s.z * 100) / 100,
        qx: Math.round(s.qx * 1000) / 1000,
        qy: Math.round(s.qy * 1000) / 1000,
        qz: Math.round(s.qz * 1000) / 1000,
        qw: Math.round(s.qw * 1000) / 1000,
      }));
      this.bestRun = { lapTimeSec, samples: compact };
      this.allSaved[this.scenario] = this.bestRun;
      this.saveAll();
    }
    this.recording = [];
    this.recordAccum = 0;
    return isBest;
  }

  public update(
    dt: number,
    raceRunning: boolean,
    lapTimeSec: number,
    dronePos: THREE.Vector3,
    droneQuat: THREE.Quaternion
  ): { ghostActive: boolean; distanceDeltaM: number | null } {
    if (!raceRunning) {
      this.ghostMesh.visible = false;
      return { ghostActive: false, distanceDeltaM: null };
    }

    // Record current lap trajectory at ~20Hz (cap at 3 minutes = 3600 samples)
    this.recordAccum += dt;
    if (this.recordAccum >= 0.05 && this.recording.length < 3600) {
      this.recordAccum = 0;
      this.recording.push({
        t: lapTimeSec,
        x: dronePos.x,
        y: dronePos.y,
        z: dronePos.z,
        qx: droneQuat.x,
        qy: droneQuat.y,
        qz: droneQuat.z,
        qw: droneQuat.w,
      });
    }

    // Replay personal best ghost if available!
    if (!this.bestRun || this.bestRun.samples.length < 2) {
      this.ghostMesh.visible = false;
      return { ghostActive: false, distanceDeltaM: null };
    }

    const samples = this.bestRun.samples;
    if (lapTimeSec > samples[samples.length - 1].t) {
      this.ghostMesh.visible = false;
      return { ghostActive: false, distanceDeltaM: null };
    }

    // Binary/linear search for bracketing frames
    let hi = samples.length - 1;
    let lo = 0;
    while (lo + 1 < hi) {
      const mid = (lo + hi) >> 1;
      if (samples[mid].t <= lapTimeSec) lo = mid;
      else hi = mid;
    }

    const a = samples[lo];
    const b = samples[hi];
    const span = Math.max(0.0001, b.t - a.t);
    const alpha = THREE.MathUtils.clamp((lapTimeSec - a.t) / span, 0, 1);

    this.tmpPosA.set(a.x, a.y, a.z);
    this.tmpPosB.set(b.x, b.y, b.z);
    this.ghostMesh.position.lerpVectors(this.tmpPosA, this.tmpPosB, alpha);

    this.tmpQuatA.set(a.qx, a.qy, a.qz, a.qw);
    this.tmpQuatB.set(b.qx, b.qy, b.qz, b.qw);
    this.ghostMesh.quaternion.slerpQuaternions(this.tmpQuatA, this.tmpQuatB, alpha);
    this.ghostMesh.visible = true;

    const distToGhost = dronePos.distanceTo(this.ghostMesh.position);
    return { ghostActive: true, distanceDeltaM: distToGhost };
  }
}
