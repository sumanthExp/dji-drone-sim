import * as THREE from 'three';
import { DroneState } from '../types';

interface Particle {
  pos: THREE.Vector3;
  vel: THREE.Vector3;
  age: number;
  maxAge: number;
  color: THREE.Color;
  gravity: number;
}

export class ParticleEffects {
  private readonly maxParticles = 140;
  private readonly particles: Particle[] = [];
  private readonly positions: Float32Array;
  private readonly colors: Float32Array;
  private readonly points: THREE.Points;
  private dustAccumulator = 0;

  constructor(scene: THREE.Scene) {
    this.positions = new Float32Array(this.maxParticles * 3);
    this.colors = new Float32Array(this.maxParticles * 3);

    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(this.positions, 3));
    geo.setAttribute('color', new THREE.BufferAttribute(this.colors, 3));
    geo.setDrawRange(0, 0);

    const mat = new THREE.PointsMaterial({
      size: 0.26,
      vertexColors: true,
      transparent: true,
      opacity: 0.78,
      depthWrite: false,
      sizeAttenuation: true,
    });

    this.points = new THREE.Points(geo, mat);
    this.points.frustumCulled = false;
    scene.add(this.points);
  }

  public emitCrashBurst(origin: THREE.Vector3): void {
    // Bright sparks
    for (let i = 0; i < 28; i++) {
      if (this.particles.length >= this.maxParticles) this.particles.shift();
      const angle = Math.random() * Math.PI * 2;
      const spd = 2.5 + Math.random() * 6.5;
      this.particles.push({
        pos: origin.clone().add(new THREE.Vector3(0, 0.1, 0)),
        vel: new THREE.Vector3(
          Math.cos(angle) * spd,
          2.0 + Math.random() * 5.2,
          Math.sin(angle) * spd
        ),
        age: 0,
        maxAge: 0.4 + Math.random() * 0.45,
        color: new THREE.Color(Math.random() > 0.35 ? 0xffae34 : 0xff5522),
        gravity: 11.5,
      });
    }
    // Light smoke puffs
    for (let i = 0; i < 12; i++) {
      if (this.particles.length >= this.maxParticles) this.particles.shift();
      this.particles.push({
        pos: origin.clone().add(
          new THREE.Vector3((Math.random() - 0.5) * 0.3, 0.12, (Math.random() - 0.5) * 0.3)
        ),
        vel: new THREE.Vector3(
          (Math.random() - 0.5) * 1.6,
          0.9 + Math.random() * 1.4,
          (Math.random() - 0.5) * 1.6
        ),
        age: 0,
        maxAge: 0.9 + Math.random() * 0.7,
        color: new THREE.Color(0x94a3b8),
        gravity: -0.4,
      });
    }
  }

  public clear(): void {
    this.particles.length = 0;
    this.points.geometry.setDrawRange(0, 0);
  }

  public update(dt: number, state: DroneState): void {
    // Emit rotor downwash dust ring when flying/hovering low (< 2.4m above ground)
    const avgRpm =
      (state.motorRpms[0] + state.motorRpms[1] + state.motorRpms[2] + state.motorRpms[3]) * 0.25;
    if (!state.crashed && state.position.y < 2.4 && avgRpm > 0.22) {
      const proximity = 1 - state.position.y / 2.4;
      const emitRate = (14 + avgRpm * 42) * proximity;
      this.dustAccumulator += emitRate * dt;

      while (this.dustAccumulator >= 1) {
        this.dustAccumulator -= 1;
        if (this.particles.length >= this.maxParticles) this.particles.shift();
        const a = Math.random() * Math.PI * 2;
        const r = 0.25 + Math.random() * 0.45;
        const outSpd = (1.6 + avgRpm * 4.2) * (0.6 + proximity * 0.6);
        this.particles.push({
          pos: new THREE.Vector3(
            state.position.x + Math.cos(a) * r,
            Math.max(0.06, state.position.y * 0.12),
            state.position.z + Math.sin(a) * r
          ),
          vel: new THREE.Vector3(
            Math.cos(a) * outSpd + state.windVector.x * 0.35,
            0.25 + Math.random() * 0.55,
            Math.sin(a) * outSpd + state.windVector.z * 0.35
          ),
          age: 0,
          maxAge: 0.45 + Math.random() * 0.35,
          color: new THREE.Color(0xc2b59b),
          gravity: 0.8,
        });
      }
    }

    // Advance & compact live particles
    let writeIdx = 0;
    for (let i = 0; i < this.particles.length; i++) {
      const p = this.particles[i];
      p.age += dt;
      if (p.age >= p.maxAge) continue;

      p.vel.y -= p.gravity * dt;
      p.vel.multiplyScalar(1 - 1.6 * dt);
      p.pos.addScaledVector(p.vel, dt);
      if (p.pos.y < 0.04) {
        p.pos.y = 0.04;
        p.vel.y = Math.abs(p.vel.y) * 0.35;
      }

      const fade = 1 - p.age / p.maxAge;
      const i3 = writeIdx * 3;
      this.positions[i3] = p.pos.x;
      this.positions[i3 + 1] = p.pos.y;
      this.positions[i3 + 2] = p.pos.z;
      this.colors[i3] = p.color.r * fade;
      this.colors[i3 + 1] = p.color.g * fade;
      this.colors[i3 + 2] = p.color.b * fade;

      this.particles[writeIdx] = p;
      writeIdx += 1;
    }
    this.particles.length = writeIdx;

    const posAttr = this.points.geometry.getAttribute('position') as THREE.BufferAttribute;
    const colAttr = this.points.geometry.getAttribute('color') as THREE.BufferAttribute;
    posAttr.needsUpdate = true;
    colAttr.needsUpdate = true;
    this.points.geometry.setDrawRange(0, writeIdx);
  }
}
