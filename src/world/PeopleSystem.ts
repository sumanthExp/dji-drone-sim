import * as THREE from 'three';
import { ScenarioId } from '../types';

type PersonMood = 'normal' | 'waving' | 'ducking';

interface PersonAgent {
  group: THREE.Group;
  torso: THREE.Mesh;
  head: THREE.Mesh;
  cap: THREE.Mesh;
  leftLeg: THREE.Mesh;
  rightLeg: THREE.Mesh;
  leftArm: THREE.Mesh;
  rightArm: THREE.Mesh;
  reactionRing: THREE.Mesh;
  waypoints: THREE.Vector3[];
  currentTargetIdx: number;
  speed: number;
  phase: number;
  role: 'walker' | 'jogger' | 'spectator';
  mood: PersonMood;
  wavePhase: number;
}

export interface PeopleProximityResult {
  tooClose: boolean;
  hitPerson: boolean;
  wavingCount: number;
  nearestDistanceM: number;
}

const JACKET_COLORS = [0xe11d48, 0x2563eb, 0xd97706, 0x059669, 0x7c3aed, 0x0891b2, 0xea580c, 0xf43f5e];
const PANTS_COLORS = [0x1e293b, 0x334155, 0x3f3f46, 0x1f2937, 0x475569];
const SKIN_TONES = [0xf1c27d, 0xe0ac69, 0xc68642, 0x8d5524, 0xffdbac];

export class PeopleSystem {
  private readonly group = new THREE.Group();
  private people: PersonAgent[] = [];

  constructor(scene: THREE.Scene) {
    scene.add(this.group);
  }

  public populateForScenario(scenario: ScenarioId): void {
    while (this.group.children.length > 0) {
      this.group.remove(this.group.children[0]);
    }
    this.people = [];

    if (scenario === 'park') {
      this.addPerson(
        [new THREE.Vector3(-14, 0, 8), new THREE.Vector3(-14, 0, -35), new THREE.Vector3(-8, 0, -35), new THREE.Vector3(-8, 0, 8)],
        1.4,
        'walker'
      );
      this.addPerson(
        [new THREE.Vector3(16, 0, 10), new THREE.Vector3(34, 0, -8), new THREE.Vector3(30, 0, -32), new THREE.Vector3(14, 0, -24)],
        2.9,
        'jogger'
      );
      this.addPerson(
        [new THREE.Vector3(-34, 0, -10), new THREE.Vector3(-12, 0, -48), new THREE.Vector3(18, 0, -48), new THREE.Vector3(12, 0, -14)],
        1.5,
        'walker'
      );
      this.addPerson(
        [new THREE.Vector3(38, 0, -20), new THREE.Vector3(38, 0, -52)],
        2.7,
        'jogger'
      );
      this.addPerson([new THREE.Vector3(-4.5, 0, 8.2)], 0, 'spectator');
      this.addPerson([new THREE.Vector3(4.2, 0, 8.5)], 0, 'spectator');
      this.addPerson([new THREE.Vector3(10.5, 0, 6.0)], 0, 'spectator');
    } else if (scenario === 'cinematic') {
      this.addPerson(
        [new THREE.Vector3(-18, 0, -28), new THREE.Vector3(18, 0, -28), new THREE.Vector3(18, 0, -64), new THREE.Vector3(-18, 0, -64)],
        1.5,
        'walker'
      );
      this.addPerson(
        [new THREE.Vector3(-42, 0, -16), new THREE.Vector3(-26, 0, -42), new THREE.Vector3(-10, 0, -38), new THREE.Vector3(-24, 0, -14)],
        3.0,
        'jogger'
      );
      this.addPerson(
        [new THREE.Vector3(24, 0, -14), new THREE.Vector3(42, 0, -34), new THREE.Vector3(28, 0, -54), new THREE.Vector3(14, 0, -34)],
        1.6,
        'walker'
      );
      this.addPerson(
        [new THREE.Vector3(-10, 0, -76), new THREE.Vector3(10, 0, -76), new THREE.Vector3(10, 0, -110), new THREE.Vector3(-10, 0, -110)],
        2.8,
        'jogger'
      );
      this.addPerson([new THREE.Vector3(-7.2, 0, -44)], 0, 'spectator');
      this.addPerson([new THREE.Vector3(7.5, 0, -46)], 0, 'spectator');
      this.addPerson([new THREE.Vector3(-4.8, 0, 8.2)], 0, 'spectator');
    } else {
      this.addPerson([new THREE.Vector3(-6.5, 0, 7.5)], 0, 'spectator');
      this.addPerson([new THREE.Vector3(-4.8, 0, 8.2)], 0, 'spectator');
      this.addPerson([new THREE.Vector3(6.8, 0, 7.8)], 0, 'spectator');
      this.addPerson(
        [new THREE.Vector3(-36, 0, -10), new THREE.Vector3(-36, 0, -58)],
        1.5,
        'walker'
      );
      this.addPerson(
        [new THREE.Vector3(56, 0, -12), new THREE.Vector3(56, 0, -48)],
        2.7,
        'jogger'
      );
    }
  }

  public getPeopleMarkers(): Array<{ x: number; z: number; ducking: boolean }> {
    return this.people.map((p) => ({
      x: p.group.position.x,
      z: p.group.position.z,
      ducking: p.mood === 'ducking',
    }));
  }

  private addPerson(
    waypoints: THREE.Vector3[],
    speed: number,
    role: 'walker' | 'jogger' | 'spectator'
  ): void {
    const idx = this.people.length;
    const personGroup = new THREE.Group();
    personGroup.position.copy(waypoints[0]);

    const jacketMat = new THREE.MeshStandardMaterial({
      color: JACKET_COLORS[idx % JACKET_COLORS.length],
      roughness: 0.78,
    });
    const pantsMat = new THREE.MeshStandardMaterial({
      color: PANTS_COLORS[idx % PANTS_COLORS.length],
      roughness: 0.85,
    });
    const skinMat = new THREE.MeshStandardMaterial({
      color: SKIN_TONES[idx % SKIN_TONES.length],
      roughness: 0.7,
    });
    const hairMat = new THREE.MeshStandardMaterial({ color: 0x1c1917, roughness: 0.9 });

    const legGeo = new THREE.BoxGeometry(0.14, 0.78, 0.16);
    legGeo.translate(0, -0.39, 0);
    const leftLeg = new THREE.Mesh(legGeo, pantsMat);
    leftLeg.position.set(-0.11, 0.82, 0);
    leftLeg.castShadow = true;
    const rightLeg = new THREE.Mesh(legGeo, pantsMat);
    rightLeg.position.set(0.11, 0.82, 0);
    rightLeg.castShadow = true;

    const torso = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.56, 0.22), jacketMat);
    torso.position.set(0, 1.1, 0);
    torso.castShadow = true;

    const armGeo = new THREE.BoxGeometry(0.12, 0.54, 0.12);
    armGeo.translate(0, -0.25, 0);
    const leftArm = new THREE.Mesh(armGeo, jacketMat);
    leftArm.position.set(-0.28, 1.34, 0);
    leftArm.castShadow = true;
    const rightArm = new THREE.Mesh(armGeo, jacketMat);
    rightArm.position.set(0.28, 1.34, 0);
    rightArm.castShadow = true;

    const head = new THREE.Mesh(new THREE.SphereGeometry(0.145, 12, 12), skinMat);
    head.position.set(0, 1.54, 0);
    head.castShadow = true;
    const cap = new THREE.Mesh(
      new THREE.SphereGeometry(0.152, 12, 8, 0, Math.PI * 2, 0, Math.PI * 0.52),
      hairMat
    );
    cap.position.set(0, 1.56, 0);

    // Ground reaction halo (green when waving at safe filming distance, red when ducking!)
    const ringGeo = new THREE.RingGeometry(0.75, 0.95, 24);
    ringGeo.rotateX(-Math.PI / 2);
    const reactionRing = new THREE.Mesh(
      ringGeo,
      new THREE.MeshBasicMaterial({
        color: 0x22c55e,
        transparent: true,
        opacity: 0.0,
        side: THREE.DoubleSide,
        depthWrite: false,
      })
    );
    reactionRing.position.y = 0.05;

    personGroup.add(leftLeg, rightLeg, torso, leftArm, rightArm, head, cap, reactionRing);
    this.group.add(personGroup);

    this.people.push({
      group: personGroup,
      torso,
      head,
      cap,
      leftLeg,
      rightLeg,
      leftArm,
      rightArm,
      reactionRing,
      waypoints,
      currentTargetIdx: waypoints.length > 1 ? 1 : 0,
      speed,
      phase: Math.random() * Math.PI * 2,
      role,
      mood: 'normal',
      wavePhase: Math.random() * Math.PI * 2,
    });
  }

  public update(dt: number, dronePos: THREE.Vector3, droneGrounded: boolean): PeopleProximityResult {
    let nearestDist = Infinity;
    let tooClose = false;
    let hitPerson = false;
    let wavingCount = 0;

    for (const p of this.people) {
      const dxDrone = dronePos.x - p.group.position.x;
      const dzDrone = dronePos.z - p.group.position.z;
      const hDist = Math.hypot(dxDrone, dzDrone);
      if (hDist < nearestDist) nearestDist = hDist;

      // Determine person's live reaction to your drone!
      const isDirectContact = !droneGrounded && hDist < 0.65 && dronePos.y < 1.85;
      const isTooClose = !droneGrounded && hDist < 3.8 && dronePos.y < 5.2;
      const isSafeWaveZone = !droneGrounded && hDist >= 3.8 && hDist <= 12.5 && dronePos.y >= 1.5 && dronePos.y <= 11.0;

      if (isDirectContact) {
        hitPerson = true;
      }

      if (isTooClose) {
        tooClose = true;
        p.mood = 'ducking';
      } else if (isSafeWaveZone) {
        p.mood = 'waving';
        wavingCount += 1;
      } else {
        p.mood = 'normal';
      }

      const ringMat = p.reactionRing.material as THREE.MeshBasicMaterial;

      if (dt > 0) {
        if (p.mood === 'ducking') {
          // Duck down, raise both arms defensively over head, and quickly step away from drone!
          const awayLen = hDist || 0.01;
          p.group.position.x -= (dxDrone / awayLen) * 2.4 * dt;
          p.group.position.z -= (dzDrone / awayLen) * 2.4 * dt;
          p.group.position.y = THREE.MathUtils.lerp(p.group.position.y, -0.28, Math.min(1, dt * 10));

          // Face away or shield head
          const faceDroneYaw = Math.atan2(dxDrone, dzDrone);
          p.group.rotation.y += Math.atan2(Math.sin(faceDroneYaw - p.group.rotation.y), Math.cos(faceDroneYaw - p.group.rotation.y)) * Math.min(1, dt * 8);

          // Both arms raised over head shielding from prop wash!
          p.leftArm.rotation.x = THREE.MathUtils.lerp(p.leftArm.rotation.x, -2.55, Math.min(1, dt * 12));
          p.rightArm.rotation.x = THREE.MathUtils.lerp(p.rightArm.rotation.x, -2.55, Math.min(1, dt * 12));
          p.leftArm.rotation.z = THREE.MathUtils.lerp(p.leftArm.rotation.z, -0.45, Math.min(1, dt * 12));
          p.rightArm.rotation.z = THREE.MathUtils.lerp(p.rightArm.rotation.z, 0.45, Math.min(1, dt * 12));
          p.leftLeg.rotation.x = THREE.MathUtils.lerp(p.leftLeg.rotation.x, 0.35, Math.min(1, dt * 10));
          p.rightLeg.rotation.x = THREE.MathUtils.lerp(p.rightLeg.rotation.x, -0.35, Math.min(1, dt * 10));

          ringMat.color.setHex(0xef4444);
          ringMat.opacity = 0.7;
          p.reactionRing.scale.setScalar(1.35);
        } else if (p.mood === 'waving') {
          // Turn toward your drone & wave right arm enthusiastically overhead!
          p.group.position.y = THREE.MathUtils.lerp(p.group.position.y, 0, Math.min(1, dt * 8));
          const faceDroneYaw = Math.atan2(dxDrone, dzDrone);
          const diff = Math.atan2(
            Math.sin(faceDroneYaw - p.group.rotation.y),
            Math.cos(faceDroneYaw - p.group.rotation.y)
          );
          p.group.rotation.y += diff * Math.min(1, dt * 6);

          p.wavePhase += dt * 9.5;
          p.rightArm.rotation.x = THREE.MathUtils.lerp(p.rightArm.rotation.x, -2.75, Math.min(1, dt * 10));
          p.rightArm.rotation.z = 0.25 + Math.sin(p.wavePhase) * 0.42;
          p.leftArm.rotation.x = THREE.MathUtils.lerp(p.leftArm.rotation.x, 0, Math.min(1, dt * 8));
          p.leftArm.rotation.z = THREE.MathUtils.lerp(p.leftArm.rotation.z, 0, Math.min(1, dt * 8));
          p.leftLeg.rotation.x = THREE.MathUtils.lerp(p.leftLeg.rotation.x, 0, Math.min(1, dt * 8));
          p.rightLeg.rotation.x = THREE.MathUtils.lerp(p.rightLeg.rotation.x, 0, Math.min(1, dt * 8));

          ringMat.color.setHex(0x22c55e);
          ringMat.opacity = 0.45;
          p.reactionRing.scale.setScalar(1.0);
        } else {
          // Normal walking, jogging, or spectating
          ringMat.opacity = THREE.MathUtils.lerp(ringMat.opacity, 0, Math.min(1, dt * 6));
          p.leftArm.rotation.z = THREE.MathUtils.lerp(p.leftArm.rotation.z, 0, Math.min(1, dt * 8));
          p.rightArm.rotation.z = THREE.MathUtils.lerp(p.rightArm.rotation.z, 0, Math.min(1, dt * 8));

          if (p.role !== 'spectator' && p.waypoints.length > 1) {
            const target = p.waypoints[p.currentTargetIdx];
            const dx = target.x - p.group.position.x;
            const dz = target.z - p.group.position.z;
            const dist = Math.hypot(dx, dz);

            if (dist < 0.45) {
              p.currentTargetIdx = (p.currentTargetIdx + 1) % p.waypoints.length;
            } else {
              const step = Math.min(dist, p.speed * dt);
              p.group.position.x += (dx / dist) * step;
              p.group.position.z += (dz / dist) * step;

              const desiredYaw = Math.atan2(dx, dz);
              const diff = Math.atan2(
                Math.sin(desiredYaw - p.group.rotation.y),
                Math.cos(desiredYaw - p.group.rotation.y)
              );
              p.group.rotation.y += diff * Math.min(1, dt * 7);
            }

            const strideFreq = p.role === 'jogger' ? 10.5 : 5.6;
            const swingAmp = p.role === 'jogger' ? 0.68 : 0.42;
            p.phase += strideFreq * dt;
            const swing = Math.sin(p.phase) * swingAmp;
            p.leftLeg.rotation.x = swing;
            p.rightLeg.rotation.x = -swing;
            p.leftArm.rotation.x = -swing * 0.9;
            p.rightArm.rotation.x = swing * 0.9;
            p.group.position.y = Math.abs(Math.cos(p.phase)) * (p.role === 'jogger' ? 0.08 : 0.025);
          } else {
            p.group.position.y = THREE.MathUtils.lerp(p.group.position.y, 0, Math.min(1, dt * 8));
            p.leftArm.rotation.x = THREE.MathUtils.lerp(p.leftArm.rotation.x, 0, Math.min(1, dt * 6));
            p.rightArm.rotation.x = THREE.MathUtils.lerp(p.rightArm.rotation.x, 0, Math.min(1, dt * 6));
            p.leftLeg.rotation.x = THREE.MathUtils.lerp(p.leftLeg.rotation.x, 0, Math.min(1, dt * 6));
            p.rightLeg.rotation.x = THREE.MathUtils.lerp(p.rightLeg.rotation.x, 0, Math.min(1, dt * 6));
            const desiredYaw = Math.atan2(dxDrone, dzDrone);
            const diff = Math.atan2(
              Math.sin(desiredYaw - p.group.rotation.y),
              Math.cos(desiredYaw - p.group.rotation.y)
            );
            p.group.rotation.y += diff * Math.min(1, dt * 3.5);
          }
        }
      }
    }

    return { tooClose, hitPerson, wavingCount, nearestDistanceM: nearestDist };
  }
}
