import * as THREE from 'three';
import { DroneState } from '../types';

export class DroneModel {
  public readonly group = new THREE.Group();
  public readonly gimbalPivot = new THREE.Group();
  public readonly trailLine: THREE.Line;

  private readonly propellers: THREE.Group[] = [];
  private readonly propDiscs: THREE.Mesh[] = [];
  private readonly rearLedMat: THREE.MeshBasicMaterial;
  private readonly trailPositions: Float32Array;
  private readonly maxTrailPoints = 220;
  private trailCount = 0;
  private trailTimer = 0;

  constructor(scene: THREE.Scene, carbonMap?: THREE.Texture) {
    const carbonMat = new THREE.MeshStandardMaterial({
      color: 0x262b34,
      map: carbonMap ?? null,
      roughness: 0.38,
      metalness: 0.42,
    });
    const shellMat = new THREE.MeshStandardMaterial({
      color: 0xd9dee6,
      roughness: 0.32,
      metalness: 0.15,
    });
    const accentMat = new THREE.MeshStandardMaterial({
      color: 0xff5a1f,
      roughness: 0.35,
      metalness: 0.2,
    });
    const motorMat = new THREE.MeshStandardMaterial({
      color: 0x3b4252,
      roughness: 0.25,
      metalness: 0.85,
    });

    // Central fuselage
    const body = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.08, 0.28), shellMat);
    body.castShadow = true;
    body.receiveShadow = true;
    this.group.add(body);

    // Top sleek canopy / battery pack
    const canopy = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.055, 0.2), carbonMat);
    canopy.position.set(0, 0.06, 0.01);
    canopy.castShadow = true;
    this.group.add(canopy);

    // Orange stripe accent on nose
    const noseTrim = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.025, 0.05), accentMat);
    noseTrim.position.set(0, 0.035, -0.125);
    this.group.add(noseTrim);

    // Landing skids
    for (const sx of [-0.09, 0.09]) {
      const skid = new THREE.Mesh(new THREE.BoxGeometry(0.018, 0.05, 0.22), carbonMat);
      skid.position.set(sx, -0.06, 0);
      skid.castShadow = true;
      this.group.add(skid);
    }

    // Articulated Front Gimbal Camera
    this.gimbalPivot.position.set(0, -0.01, -0.155);
    const camHousing = new THREE.Mesh(new THREE.BoxGeometry(0.065, 0.052, 0.06), carbonMat);
    const lensRing = new THREE.Mesh(
      new THREE.CylinderGeometry(0.02, 0.02, 0.025, 16),
      motorMat
    );
    lensRing.rotation.x = Math.PI / 2;
    lensRing.position.set(0, 0, -0.03);
    const lensGlass = new THREE.Mesh(
      new THREE.CircleGeometry(0.016, 16),
      new THREE.MeshBasicMaterial({ color: 0x152840 })
    );
    lensGlass.position.set(0, 0, -0.043);
    lensGlass.rotation.y = Math.PI;
    this.gimbalPivot.add(camHousing, lensRing, lensGlass);
    this.group.add(this.gimbalPivot);

    // 4 Arms, Motors, LEDs, and Propellers (X-frame layout)
    // Order: Front-Left, Front-Right, Rear-Left, Rear-Right
    const armConfigs: Array<{ x: number; z: number; front: boolean; cw: boolean }> = [
      { x: -0.2, z: -0.18, front: true, cw: true },
      { x: 0.2, z: -0.18, front: true, cw: false },
      { x: -0.2, z: 0.18, front: false, cw: false },
      { x: 0.2, z: 0.18, front: false, cw: true },
    ];

    const frontLedMat = new THREE.MeshBasicMaterial({ color: 0x22ff88 });
    this.rearLedMat = new THREE.MeshBasicMaterial({ color: 0xff3b30 });

    const bladeGeo = new THREE.BoxGeometry(0.22, 0.005, 0.022);
    const bladeMat = new THREE.MeshStandardMaterial({
      color: 0x161920,
      roughness: 0.4,
      metalness: 0.2,
    });
    const discGeo = new THREE.CircleGeometry(0.115, 24);
    discGeo.rotateX(-Math.PI / 2);

    for (const cfg of armConfigs) {
      // Diagonal arm beam
      const len = Math.hypot(cfg.x, cfg.z);
      const arm = new THREE.Mesh(new THREE.BoxGeometry(0.028, 0.02, len), carbonMat);
      arm.position.set(cfg.x * 0.5, 0.0, cfg.z * 0.5);
      arm.rotation.y = Math.atan2(cfg.x, cfg.z);
      arm.castShadow = true;
      this.group.add(arm);

      // Brushless motor bell
      const motor = new THREE.Mesh(new THREE.CylinderGeometry(0.026, 0.028, 0.036, 14), motorMat);
      motor.position.set(cfg.x, 0.022, cfg.z);
      motor.castShadow = true;
      this.group.add(motor);

      // Tip LED
      const led = new THREE.Mesh(
        new THREE.SphereGeometry(0.013, 8, 8),
        cfg.front ? frontLedMat : this.rearLedMat
      );
      led.position.set(cfg.x * 1.07, -0.006, cfg.z * 1.07);
      this.group.add(led);

      // Spinning tri-blade / bi-blade prop group
      const propGroup = new THREE.Group();
      propGroup.position.set(cfg.x, 0.044, cfg.z);
      const blade1 = new THREE.Mesh(bladeGeo, bladeMat);
      const blade2 = new THREE.Mesh(bladeGeo, bladeMat);
      blade2.rotation.y = Math.PI / 2;
      propGroup.add(blade1, blade2);
      propGroup.userData.spinDir = cfg.cw ? -1 : 1;
      this.group.add(propGroup);
      this.propellers.push(propGroup);

      // Motion blur disc (opacity scales with RPM)
      const discMat = new THREE.MeshBasicMaterial({
        color: cfg.front ? 0x99ffcc : 0xccd6e0,
        transparent: true,
        opacity: 0.14,
        side: THREE.DoubleSide,
        depthWrite: false,
      });
      const disc = new THREE.Mesh(discGeo, discMat);
      disc.position.set(cfg.x, 0.046, cfg.z);
      this.group.add(disc);
      this.propDiscs.push(disc);
    }

    scene.add(this.group);

    // Optional glowing flight trail ribbon
    this.trailPositions = new Float32Array(this.maxTrailPoints * 3);
    const trailGeo = new THREE.BufferGeometry();
    trailGeo.setAttribute('position', new THREE.BufferAttribute(this.trailPositions, 3));
    trailGeo.setDrawRange(0, 0);
    const trailMat = new THREE.LineBasicMaterial({
      color: 0x38bdf8,
      transparent: true,
      opacity: 0.72,
    });
    this.trailLine = new THREE.Line(trailGeo, trailMat);
    this.trailLine.frustumCulled = false;
    scene.add(this.trailLine);
  }

  public clearTrail(): void {
    this.trailCount = 0;
    this.trailLine.geometry.setDrawRange(0, 0);
  }

  public update(state: DroneState, dt: number, showTrail: boolean, visible: boolean): void {
    this.group.visible = visible;
    this.group.position.copy(state.position);
    this.group.quaternion.copy(state.quaternion);

    // Pitch front gimbal visually
    this.gimbalPivot.rotation.x = THREE.MathUtils.degToRad(state.gimbalPitchDeg);

    // Spin propellers according to individual motor RPMs (completely stationary when disarmed!)
    for (let i = 0; i < this.propellers.length; i++) {
      const rpm = state.motorRpms[i];
      const dir = this.propellers[i].userData.spinDir as number;
      if (rpm > 0.01) {
        this.propellers[i].rotation.y += dir * (8 + rpm * 98) * dt;
      }
      const mat = this.propDiscs[i].material as THREE.MeshBasicMaterial;
      mat.opacity = state.crashed || rpm < 0.04 ? 0 : Math.min(0.28, rpm * 0.28);
    }

    // Status LED color by flight mode / alerts
    if (state.crashed) {
      this.rearLedMat.color.setHex(0xff1111);
    } else if (state.rthActive) {
      const blink = Math.floor(performance.now() / 220) % 2 === 0;
      this.rearLedMat.color.setHex(blink ? 0xffbb00 : 0x332200);
    } else if (state.batteryPercent < 20) {
      const blink = Math.floor(performance.now() / 250) % 2 === 0;
      this.rearLedMat.color.setHex(blink ? 0xff2222 : 0x220000);
    } else if (state.flightMode === 'acro') {
      this.rearLedMat.color.setHex(0xff3b30);
    } else if (state.flightMode === 'sport') {
      this.rearLedMat.color.setHex(0xff9f0a);
    } else if (state.flightMode === 'cine') {
      this.rearLedMat.color.setHex(0x64d2ff);
    } else {
      this.rearLedMat.color.setHex(0x30d158);
    }

    // Update flight path trail
    this.trailLine.visible = showTrail;
    if (showTrail && !state.grounded) {
      this.trailTimer += dt;
      if (this.trailTimer >= 0.04) {
        this.trailTimer = 0;
        if (this.trailCount < this.maxTrailPoints) {
          const idx = this.trailCount * 3;
          this.trailPositions[idx] = state.position.x;
          this.trailPositions[idx + 1] = state.position.y;
          this.trailPositions[idx + 2] = state.position.z;
          this.trailCount++;
        } else {
          // Shift left by 1 point
          this.trailPositions.copyWithin(0, 3);
          const idx = (this.maxTrailPoints - 1) * 3;
          this.trailPositions[idx] = state.position.x;
          this.trailPositions[idx + 1] = state.position.y;
          this.trailPositions[idx + 2] = state.position.z;
        }
        const attr = this.trailLine.geometry.getAttribute('position') as THREE.BufferAttribute;
        attr.needsUpdate = true;
        this.trailLine.geometry.setDrawRange(0, this.trailCount);
      }
    }
  }
}
