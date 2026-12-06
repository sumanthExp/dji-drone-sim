import * as THREE from 'three';
import { ScenarioId } from '../types';

export interface TrackableTarget {
  id: string;
  label: string;
  position: THREE.Vector3;
  velocity: THREE.Vector3;
}

interface VehicleAgent {
  id: string;
  label: string;
  kind: 'car' | 'boat';
  group: THREE.Group;
  wheels: THREE.Mesh[];
  wakeMesh?: THREE.Mesh;
  path: THREE.CatmullRomCurve3;
  speedMs: number;
  t: number; // 0..1 curve param
  pathLength: number;
  prevPos: THREE.Vector3;
  velocity: THREE.Vector3;
}

const CAR_COLORS = [0xe11d48, 0x2563eb, 0xf59e0b, 0x10b981, 0xf8fafc, 0x8b5cf6];

export class MovingVehicles {
  private readonly group = new THREE.Group();
  private vehicles: VehicleAgent[] = [];
  private readonly tmpNext = new THREE.Vector3();

  constructor(scene: THREE.Scene) {
    scene.add(this.group);
  }

  public populateForScenario(scenario: ScenarioId): void {
    while (this.group.children.length > 0) {
      this.group.remove(this.group.children[0]);
    }
    this.vehicles = [];

    if (scenario === 'night_city') {
      // 4 cars cruising downtown boulevard north & south lanes with glowing headlights/taillights!
      const northLane = new THREE.CatmullRomCurve3(
        [
          new THREE.Vector3(5.2, 0, 26),
          new THREE.Vector3(5.2, 0, -40),
          new THREE.Vector3(5.2, 0, -122),
          new THREE.Vector3(16, 0, -130),
          new THREE.Vector3(46, 0, -110),
          new THREE.Vector3(46, 0, 12),
        ],
        true
      );
      const southLane = new THREE.CatmullRomCurve3(
        [
          new THREE.Vector3(-5.2, 0, -122),
          new THREE.Vector3(-5.2, 0, -40),
          new THREE.Vector3(-5.2, 0, 26),
          new THREE.Vector3(-44, 0, 18),
          new THREE.Vector3(-44, 0, -116),
        ],
        true
      );
      this.addCar('car-n1', 'City Cruiser', northLane, 10.5, 0.05, 0);
      this.addCar('car-n2', 'Sports Coupe', northLane, 13.0, 0.55, 1);
      this.addCar('car-s1', 'Night Sedan', southLane, 11.0, 0.12, 2);
      this.addCar('car-s2', 'Midnight GT', southLane, 12.5, 0.62, 4);
    } else if (scenario === 'mountain') {
      // Speedboat carving wide ovals across the turquoise waterfall canyon basin lake!
      const lakeLoop = new THREE.CatmullRomCurve3(
        [
          new THREE.Vector3(-28, 0.08, -55),
          new THREE.Vector3(24, 0.08, -54),
          new THREE.Vector3(30, 0.08, -94),
          new THREE.Vector3(-26, 0.08, -96),
        ],
        true
      );
      this.addBoat('boat-mtn', 'Canyon Speedboat', lakeLoop, 9.5, 0.1);
    } else if (scenario === 'cinematic') {
      // Coastal bay speedboat + plaza sports car for cinematic tracking practice!
      const bayLoop = new THREE.CatmullRomCurve3(
        [
          new THREE.Vector3(-90, 0.08, -165),
          new THREE.Vector3(90, 0.08, -168),
          new THREE.Vector3(95, 0.08, -225),
          new THREE.Vector3(-95, 0.08, -222),
        ],
        true
      );
      const plazaRoad = new THREE.CatmullRomCurve3(
        [
          new THREE.Vector3(-46, 0, -10),
          new THREE.Vector3(46, 0, -10),
          new THREE.Vector3(48, 0, -60),
          new THREE.Vector3(0, 0, -64),
          new THREE.Vector3(-48, 0, -60),
        ],
        true
      );
      this.addBoat('boat-bay', 'Coastal Speedboat', bayLoop, 11.5, 0.2);
      this.addCar('car-plaza', 'Coastal Sports Car', plazaRoad, 9.0, 0.0, 0);
    } else if (scenario === 'park') {
      // East pond speedboat + park perimeter cruiser
      const pondLoop = new THREE.CatmullRomCurve3(
        [
          new THREE.Vector3(52, 0.08, -4),
          new THREE.Vector3(78, 0.08, -6),
          new THREE.Vector3(78, 0.08, -44),
          new THREE.Vector3(52, 0.08, -42),
        ],
        true
      );
      const parkLoop = new THREE.CatmullRomCurve3(
        [
          new THREE.Vector3(-34, 0, 12),
          new THREE.Vector3(32, 0, 12),
          new THREE.Vector3(32, 0, -76),
          new THREE.Vector3(-34, 0, -76),
        ],
        true
      );
      this.addBoat('boat-pond', 'Lake Speedboat', pondLoop, 7.5, 0.0);
      this.addCar('car-park', 'Park Cruiser', parkLoop, 8.5, 0.25, 1);
    } else if (scenario === 'racing' || scenario === 'technical') {
      const roadLoop = new THREE.CatmullRomCurve3(
        [
          new THREE.Vector3(-42, 0, 18),
          new THREE.Vector3(58, 0, 18),
          new THREE.Vector3(64, 0, -110),
          new THREE.Vector3(-42, 0, -110),
        ],
        true
      );
      this.addCar('car-chase', 'Track Pace Car', roadLoop, 12.0, 0.1, 2);
    }
  }

  private addCar(
    id: string,
    label: string,
    path: THREE.CatmullRomCurve3,
    speedMs: number,
    startT: number,
    colorIdx: number
  ): void {
    const carGroup = new THREE.Group();
    const paintMat = new THREE.MeshStandardMaterial({
      color: CAR_COLORS[colorIdx % CAR_COLORS.length],
      roughness: 0.26,
      metalness: 0.55,
    });
    const glassMat = new THREE.MeshStandardMaterial({
      color: 0x0f172a,
      roughness: 0.1,
      metalness: 0.9,
    });
    const wheelMat = new THREE.MeshStandardMaterial({ color: 0x18181b, roughness: 0.85 });

    // Lower chassis & upper sporty cabin (forward is +Z in lookAt)
    const chassis = new THREE.Mesh(new THREE.BoxGeometry(1.9, 0.65, 4.3), paintMat);
    chassis.position.y = 0.58;
    chassis.castShadow = true;
    chassis.receiveShadow = true;

    const cabin = new THREE.Mesh(new THREE.BoxGeometry(1.62, 0.58, 2.2), glassMat);
    cabin.position.set(0, 1.15, -0.15);
    cabin.castShadow = true;

    const roof = new THREE.Mesh(new THREE.BoxGeometry(1.56, 0.1, 1.8), paintMat);
    roof.position.set(0, 1.46, -0.15);

    // Bright headlights (+Z front) & red taillights (-Z rear)
    const headMat = new THREE.MeshBasicMaterial({ color: 0xfef9c3 });
    const tailMat = new THREE.MeshBasicMaterial({ color: 0xef4444 });
    for (const sx of [-0.62, 0.62]) {
      const hl = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.16, 0.08), headMat);
      hl.position.set(sx, 0.64, 2.16);
      const tl = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.14, 0.08), tailMat);
      tl.position.set(sx, 0.66, -2.16);
      carGroup.add(hl, tl);
    }

    const wheels: THREE.Mesh[] = [];
    const wheelGeo = new THREE.CylinderGeometry(0.34, 0.34, 0.26, 14);
    wheelGeo.rotateZ(Math.PI / 2);
    for (const [wx, wz] of [
      [-0.96, 1.32],
      [0.96, 1.32],
      [-0.96, -1.32],
      [0.96, -1.32],
    ]) {
      const w = new THREE.Mesh(wheelGeo, wheelMat);
      w.position.set(wx, 0.34, wz);
      w.castShadow = true;
      carGroup.add(w);
      wheels.push(w);
    }

    carGroup.add(chassis, cabin, roof);
    const startPos = path.getPointAt(startT);
    carGroup.position.copy(startPos);
    this.group.add(carGroup);

    this.vehicles.push({
      id,
      label,
      kind: 'car',
      group: carGroup,
      wheels,
      path,
      speedMs,
      t: startT,
      pathLength: Math.max(1, path.getLength()),
      prevPos: startPos.clone(),
      velocity: new THREE.Vector3(),
    });
  }

  private addBoat(
    id: string,
    label: string,
    path: THREE.CatmullRomCurve3,
    speedMs: number,
    startT: number
  ): void {
    const boatGroup = new THREE.Group();
    const hullMat = new THREE.MeshStandardMaterial({
      color: 0xf8fafc,
      roughness: 0.24,
      metalness: 0.18,
    });
    const stripeMat = new THREE.MeshStandardMaterial({
      color: 0xe11d48,
      roughness: 0.3,
    });
    const glassMat = new THREE.MeshStandardMaterial({
      color: 0x0f172a,
      roughness: 0.08,
      metalness: 0.9,
    });

    // Sleek speedboat hull + tapered bow (+Z forward)
    const hull = new THREE.Mesh(new THREE.BoxGeometry(2.1, 0.72, 4.6), hullMat);
    hull.position.set(0, 0.38, -0.3);
    hull.castShadow = true;

    const bow = new THREE.Mesh(new THREE.ConeGeometry(1.48, 2.2, 4), hullMat);
    bow.rotation.x = Math.PI / 2;
    bow.rotation.y = Math.PI / 4;
    bow.scale.set(1.0, 0.48, 1.0);
    bow.position.set(0, 0.38, 3.05);
    bow.castShadow = true;

    const trim = new THREE.Mesh(new THREE.BoxGeometry(2.16, 0.16, 4.5), stripeMat);
    trim.position.set(0, 0.52, -0.3);

    const windshield = new THREE.Mesh(new THREE.BoxGeometry(1.65, 0.5, 1.3), glassMat);
    windshield.position.set(0, 0.94, 0.45);
    windshield.rotation.x = -0.25;

    // Foaming white V-wake behind stern
    const wakeGeo = new THREE.ConeGeometry(1.9, 6.2, 3, 1, true);
    wakeGeo.rotateX(-Math.PI / 2);
    const wakeMesh = new THREE.Mesh(
      wakeGeo,
      new THREE.MeshBasicMaterial({
        color: 0xe0f2fe,
        transparent: true,
        opacity: 0.42,
        side: THREE.DoubleSide,
        depthWrite: false,
      })
    );
    wakeMesh.scale.set(1, 0.05, 1);
    wakeMesh.position.set(0, 0.06, -5.6);

    boatGroup.add(hull, bow, trim, windshield, wakeMesh);
    const startPos = path.getPointAt(startT);
    boatGroup.position.copy(startPos);
    this.group.add(boatGroup);

    this.vehicles.push({
      id,
      label,
      kind: 'boat',
      group: boatGroup,
      wheels: [],
      wakeMesh,
      path,
      speedMs,
      t: startT,
      pathLength: Math.max(1, path.getLength()),
      prevPos: startPos.clone(),
      velocity: new THREE.Vector3(),
    });
  }

  public update(dt: number, timeSec: number): void {
    if (dt <= 0) return;

    for (const v of this.vehicles) {
      v.prevPos.copy(v.group.position);
      v.t = (v.t + (v.speedMs * dt) / v.pathLength) % 1;
      const pos = v.path.getPointAt(v.t);
      const ahead = v.path.getPointAt((v.t + 0.015) % 1);

      v.group.position.copy(pos);
      if (v.kind === 'boat') {
        v.group.position.y += Math.sin(timeSec * 3.8 + v.t * 12) * 0.06;
      }

      this.tmpNext.copy(ahead);
      this.tmpNext.y = v.group.position.y;
      v.group.lookAt(this.tmpNext);

      v.velocity.copy(v.group.position).sub(v.prevPos).divideScalar(Math.max(0.001, dt));

      for (const w of v.wheels) {
        w.rotation.x += (v.speedMs / 0.34) * dt;
      }
      if (v.wakeMesh) {
        const mat = v.wakeMesh.material as THREE.MeshBasicMaterial;
        mat.opacity = 0.34 + 0.1 * Math.sin(timeSec * 7);
      }
    }
  }

  public getTrackableTargets(): TrackableTarget[] {
    return this.vehicles.map((v) => ({
      id: v.id,
      label: v.label,
      position: v.group.position.clone().add(new THREE.Vector3(0, 1.0, 0)),
      velocity: v.velocity.clone(),
    }));
  }

  public getNearestTarget(fromPos: THREE.Vector3): TrackableTarget | null {
    const list = this.getTrackableTargets();
    if (list.length === 0) return null;
    let best = list[0];
    let bestDistSq = fromPos.distanceToSquared(best.position);
    for (let i = 1; i < list.length; i++) {
      const dSq = fromPos.distanceToSquared(list[i].position);
      if (dSq < bestDistSq) {
        bestDistSq = dSq;
        best = list[i];
      }
    }
    return best;
  }

  public getRadarMarkers(): Array<{ x: number; z: number; kind: 'car' | 'boat' }> {
    return this.vehicles.map((v) => ({
      x: v.group.position.x,
      z: v.group.position.z,
      kind: v.kind,
    }));
  }
}
