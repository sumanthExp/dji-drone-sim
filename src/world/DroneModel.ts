import * as THREE from 'three';
import { DroneProfileId, DroneState } from '../types';

export class DroneModel {
  public readonly group = new THREE.Group();
  public readonly gimbalPivot = new THREE.Group();
  public readonly trailLine: THREE.Line;

  private readonly airframeRoot = new THREE.Group();
  private readonly carbonMap?: THREE.Texture;
  private readonly propBlurTex: THREE.CanvasTexture;
  private propellers: THREE.Group[] = [];
  private propDiscs: THREE.Mesh[] = [];
  private rearLedMat!: THREE.MeshBasicMaterial;
  private batteryLedMats: THREE.MeshBasicMaterial[] = [];
  private currentProfile: DroneProfileId = 'avata2';

  private readonly trailPositions: Float32Array;
  private readonly maxTrailPoints = 220;
  private trailCount = 0;
  private trailTimer = 0;

  constructor(scene: THREE.Scene, carbonMap?: THREE.Texture, initialProfile: DroneProfileId = 'avata2') {
    this.carbonMap = carbonMap;
    this.propBlurTex = this.createPropBlurTexture();

    this.group.add(this.airframeRoot);
    this.group.add(this.gimbalPivot);
    this.buildProfileMesh(initialProfile);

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

  private createPropBlurTexture(): THREE.CanvasTexture {
    const size = 256;
    const c = document.createElement('canvas');
    c.width = size;
    c.height = size;
    const ctx = c.getContext('2d')!;
    const cx = size / 2;
    const cy = size / 2;

    // Radial translucent swept prop disc with subtle orange/bright tip accent
    const rad = ctx.createRadialGradient(cx, cy, 12, cx, cy, 122);
    rad.addColorStop(0.0, 'rgba(30, 36, 46, 0.55)');
    rad.addColorStop(0.22, 'rgba(60, 72, 88, 0.25)');
    rad.addColorStop(0.78, 'rgba(180, 195, 215, 0.14)');
    rad.addColorStop(0.91, 'rgba(255, 115, 45, 0.55)');
    rad.addColorStop(0.97, 'rgba(255, 115, 45, 0.2)');
    rad.addColorStop(1.0, 'rgba(255, 115, 45, 0.0)');
    ctx.fillStyle = rad;
    ctx.beginPath();
    ctx.arc(cx, cy, 124, 0, Math.PI * 2);
    ctx.fill();

    // Subtle motion-streak wedges
    for (let i = 0; i < 3; i++) {
      const a0 = (i / 3) * Math.PI * 2;
      ctx.fillStyle = 'rgba(255, 255, 255, 0.12)';
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.arc(cx, cy, 118, a0, a0 + 0.45);
      ctx.closePath();
      ctx.fill();
    }

    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    return tex;
  }

  public setProfile(profile: DroneProfileId): void {
    if (this.currentProfile === profile) return;
    this.buildProfileMesh(profile);
  }

  private buildProfileMesh(profile: DroneProfileId): void {
    this.currentProfile = profile;
    while (this.airframeRoot.children.length > 0) {
      this.airframeRoot.remove(this.airframeRoot.children[0]);
    }
    while (this.gimbalPivot.children.length > 0) {
      this.gimbalPivot.remove(this.gimbalPivot.children[0]);
    }
    this.propellers = [];
    this.propDiscs = [];
    this.batteryLedMats = [];

    const isAvata1 = profile === 'avata';
    const isDucted = isAvata1 || profile === 'avata2' || profile === 'neo';
    const isMini = profile === 'mini4pro';
    const scale = profile === 'neo' ? 0.78 : profile === 'fpv5' ? 1.15 : isAvata1 ? 1.03 : 1.0;
    this.airframeRoot.scale.setScalar(scale);
    this.gimbalPivot.scale.setScalar(scale);

    // Rich PBR materials
    const carbonMat = new THREE.MeshStandardMaterial({
      color: 0x262c36,
      map: this.carbonMap ?? null,
      roughness: 0.34,
      metalness: 0.45,
    });
    const djiGreyShellMat = new THREE.MeshStandardMaterial({
      color: isMini ? 0xdde3eb : isAvata1 ? 0x3b424e : isDucted ? 0x525a66 : 0x2f3640,
      roughness: isMini ? 0.28 : 0.38,
      metalness: 0.22,
    });
    const darkTrimMat = new THREE.MeshStandardMaterial({
      color: 0x181c22,
      roughness: 0.45,
      metalness: 0.3,
    });
    const accentMat = new THREE.MeshStandardMaterial({
      color: 0xff5e1a,
      roughness: 0.32,
      metalness: 0.2,
    });
    const motorBellMat = new THREE.MeshStandardMaterial({
      color: 0x4b5563,
      roughness: 0.2,
      metalness: 0.9,
    });
    const copperCoilMat = new THREE.MeshStandardMaterial({
      color: 0xb8622a,
      roughness: 0.35,
      metalness: 0.85,
    });

    // ---- 1. Sculpted Central Fuselage ----
    const coreH = isAvata1 ? 0.088 : isDucted ? 0.072 : isMini ? 0.068 : 0.056;
    const coreW = isAvata1 ? 0.142 : isDucted ? 0.135 : isMini ? 0.125 : 0.14;
    const coreL = isAvata1 ? 0.275 : isDucted ? 0.29 : isMini ? 0.27 : 0.28;

    // Lower chassis belly
    const belly = new THREE.Mesh(
      new THREE.BoxGeometry(coreW * 0.92, coreH * 0.45, coreL * 0.88),
      darkTrimMat
    );
    belly.position.set(0, -coreH * 0.25, 0.005);
    belly.castShadow = true;
    this.airframeRoot.add(belly);

    // Sculpted aerodynamic upper canopy (tapered rounded hull!)
    const canopyGeo = new THREE.CapsuleGeometry(coreW * 0.46, coreL * 0.56, 8, 16);
    canopyGeo.rotateX(Math.PI / 2);
    canopyGeo.scale(1.06, 0.58, 1.0);
    const canopy = new THREE.Mesh(canopyGeo, djiGreyShellMat);
    canopy.position.set(0, coreH * 0.28, 0.01);
    canopy.castShadow = true;
    canopy.receiveShadow = true;
    this.airframeRoot.add(canopy);

    // Carbon top spine + intake cooling louver slats
    const topPlate = new THREE.Mesh(
      new THREE.BoxGeometry(coreW * 0.56, 0.014, coreL * 0.62),
      carbonMat
    );
    topPlate.position.set(0, coreH * 0.62, 0.01);
    topPlate.castShadow = true;
    this.airframeRoot.add(topPlate);

    for (let v = 0; v < 4; v++) {
      const louver = new THREE.Mesh(
        new THREE.BoxGeometry(coreW * 0.42, 0.006, 0.012),
        darkTrimMat
      );
      louver.position.set(0, coreH * 0.72, -0.055 + v * 0.026);
      this.airframeRoot.add(louver);
    }

    // DJI-style orange/accent brow stripe & nose camera cowl
    const brow = new THREE.Mesh(
      new THREE.BoxGeometry(coreW * 0.72, 0.014, 0.026),
      accentMat
    );
    brow.position.set(0, coreH * 0.42, -coreL * 0.44);
    this.airframeRoot.add(brow);

    // Downward optical flow & ToF obstacle vision lenses on belly
    const sensorMat = new THREE.MeshStandardMaterial({
      color: 0x0b1220,
      roughness: 0.1,
      metalness: 0.9,
    });
    for (const sx of [-0.024, 0.024]) {
      const sensor = new THREE.Mesh(new THREE.CylinderGeometry(0.011, 0.011, 0.01, 12), sensorMat);
      sensor.position.set(sx, -coreH * 0.5, -0.02);
      this.airframeRoot.add(sensor);
    }

    // Forward binocular vision sensors (iconic on Mini 4 Pro & Avata 2!)
    if (isMini || isDucted) {
      for (const sx of [-0.036, 0.036]) {
        const eye = new THREE.Mesh(new THREE.SphereGeometry(0.013, 12, 12), sensorMat);
        eye.position.set(sx, coreH * 0.24, -coreL * 0.47);
        this.airframeRoot.add(eye);
      }
    }

    // Rear slide-in Intelligent Flight Battery Pack (Avata 1 has iconic top-mounted battery hump!)
    const battPack = new THREE.Mesh(
      new THREE.BoxGeometry(coreW * 0.76, coreH * 0.85, 0.115),
      profile === 'fpv5' ? darkTrimMat : carbonMat
    );
    battPack.position.set(
      0,
      profile === 'fpv5' ? coreH * 0.95 : isAvata1 ? coreH * 0.56 : coreH * 0.16,
      isAvata1 ? coreL * 0.14 : coreL * 0.24
    );
    battPack.castShadow = true;
    this.airframeRoot.add(battPack);

    for (let b = 0; b < 4; b++) {
      const ledMat = new THREE.MeshBasicMaterial({ color: 0x22ff88 });
      this.batteryLedMats.push(ledMat);
      const dot = new THREE.Mesh(new THREE.BoxGeometry(0.012, 0.006, 0.006), ledMat);
      dot.position.set(-0.024 + b * 0.016, coreH * 0.52, coreL * 0.44);
      this.airframeRoot.add(dot);
    }

    // Twin angled rear O4 / VTX antennas
    for (const sx of [-0.036, 0.036]) {
      const ant = new THREE.Mesh(new THREE.CylinderGeometry(0.0035, 0.005, 0.075, 8), darkTrimMat);
      ant.position.set(sx, coreH * 0.72, coreL * 0.42);
      ant.rotation.x = 0.55;
      ant.rotation.z = sx > 0 ? -0.25 : 0.25;
      this.airframeRoot.add(ant);
    }

    // ---- 2. Articulated Front 3-Axis Gimbal Camera ----
    this.gimbalPivot.position.set(0, -0.008 * scale, -(coreL * 0.52) * scale);
    const gimbalYoke = new THREE.Mesh(new THREE.BoxGeometry(0.078, 0.014, 0.024), darkTrimMat);
    gimbalYoke.position.set(0, 0.026, 0.01);
    const camBody = new THREE.Mesh(new THREE.BoxGeometry(0.062, 0.05, 0.056), darkTrimMat);
    const lensBarrel = new THREE.Mesh(
      new THREE.CylinderGeometry(0.022, 0.024, 0.028, 20),
      motorBellMat
    );
    lensBarrel.rotation.x = Math.PI / 2;
    lensBarrel.position.set(0, 0, -0.032);
    // Anodized ND filter bezel ring
    const ndRing = new THREE.Mesh(
      new THREE.TorusGeometry(0.021, 0.0035, 8, 20),
      accentMat
    );
    ndRing.position.set(0, 0, -0.044);
    // Multi-coated dark glass optic with subtle sapphire sheen
    const lensGlass = new THREE.Mesh(
      new THREE.SphereGeometry(0.017, 16, 12, 0, Math.PI * 2, 0, Math.PI * 0.45),
      new THREE.MeshStandardMaterial({
        color: 0x0b1c36,
        emissive: 0x091a30,
        roughness: 0.06,
        metalness: 0.95,
      })
    );
    lensGlass.rotation.x = -Math.PI / 2;
    lensGlass.position.set(0, 0, -0.037);
    this.gimbalPivot.add(gimbalYoke, camBody, lensBarrel, ndRing, lensGlass);

    // ---- 3. Arms, Ducted Prop Guards (Avata 2 / Neo), Motors, LEDs & 3-Blade Pitched Props ----
    const armConfigs: Array<{ x: number; z: number; front: boolean; cw: boolean }> = isDucted
      ? [
          { x: -0.155, z: -0.145, front: true, cw: true },
          { x: 0.155, z: -0.145, front: true, cw: false },
          { x: -0.155, z: 0.145, front: false, cw: false },
          { x: 0.155, z: 0.145, front: false, cw: true },
        ]
      : [
          { x: -0.215, z: -0.185, front: true, cw: true },
          { x: 0.215, z: -0.185, front: true, cw: false },
          { x: -0.205, z: 0.195, front: false, cw: false },
          { x: 0.205, z: 0.195, front: false, cw: true },
        ];

    const frontLedMat = new THREE.MeshBasicMaterial({ color: 0x22ff88 });
    this.rearLedMat = new THREE.MeshBasicMaterial({ color: 0xff3b30 });

    const bladeCount = isMini ? 2 : 3;
    const propRadius = isDucted ? 0.095 : 0.125;
    const bladeMat = new THREE.MeshStandardMaterial({
      color: 0x181d25,
      roughness: 0.28,
      metalness: 0.35,
    });
    const bladeTipMat = new THREE.MeshStandardMaterial({
      color: 0xff6b2b,
      roughness: 0.35,
      metalness: 0.15,
    });

    const discGeo = new THREE.CircleGeometry(propRadius * 1.03, 28);
    discGeo.rotateX(-Math.PI / 2);

    // Landing skids / legs
    if (!isDucted) {
      for (const sx of [-0.085, 0.085]) {
        const skid = new THREE.Mesh(new THREE.BoxGeometry(0.014, 0.048, 0.21), carbonMat);
        skid.position.set(sx, -0.056, 0.01);
        skid.castShadow = true;
        this.airframeRoot.add(skid);
      }
    }

    for (const cfg of armConfigs) {
      // Tapered aerodynamic arm strut
      const len = Math.hypot(cfg.x, cfg.z);
      const arm = new THREE.Mesh(
        new THREE.BoxGeometry(isDucted ? 0.022 : 0.028, 0.018, len),
        isMini ? djiGreyShellMat : carbonMat
      );
      arm.position.set(cfg.x * 0.5, -0.004, cfg.z * 0.5);
      arm.rotation.y = Math.atan2(cfg.x, cfg.z);
      arm.castShadow = true;
      this.airframeRoot.add(arm);

      // Iconic Cinewhoop Ducted Prop Guard Shrouds (taller full-height guards on Avata 1st Gen!)
      if (isDucted) {
        const ductR = propRadius + 0.015;
        const ductH = isAvata1 ? 0.064 : 0.048;
        const ductWall = new THREE.Mesh(
          new THREE.CylinderGeometry(ductR, ductR * 0.96, ductH, 28, 1, true),
          new THREE.MeshStandardMaterial({
            color: 0x3b424d,
            roughness: 0.42,
            metalness: 0.22,
            side: THREE.DoubleSide,
          })
        );
        ductWall.position.set(cfg.x, 0.014, cfg.z);
        ductWall.castShadow = true;
        this.airframeRoot.add(ductWall);

        // Top & bottom beveled shroud rims (gives solid thickness!)
        for (const ry of [0.038, -0.01]) {
          const rim = new THREE.Mesh(
            new THREE.TorusGeometry(ductR * (ry > 0 ? 1.0 : 0.96), 0.007, 8, 28),
            ry > 0 ? djiGreyShellMat : darkTrimMat
          );
          rim.rotation.x = Math.PI / 2;
          rim.position.set(cfg.x, ry, cfg.z);
          this.airframeRoot.add(rim);
        }

        // Cross motor-mount support struts under the duct
        const strut = new THREE.Mesh(new THREE.BoxGeometry(ductR * 1.9, 0.008, 0.012), darkTrimMat);
        strut.position.set(cfg.x, -0.008, cfg.z);
        strut.rotation.y = Math.atan2(cfg.x, cfg.z) + Math.PI / 2;
        this.airframeRoot.add(strut);
      }

      // Detailed brushless motor (copper stator core + metallic bell + spinner nut!)
      const stator = new THREE.Mesh(
        new THREE.CylinderGeometry(0.022, 0.022, 0.018, 16),
        copperCoilMat
      );
      stator.position.set(cfg.x, 0.014, cfg.z);
      const bell = new THREE.Mesh(
        new THREE.CylinderGeometry(0.025, 0.026, 0.02, 16),
        motorBellMat
      );
      bell.position.set(cfg.x, 0.026, cfg.z);
      bell.castShadow = true;
      const nut = new THREE.Mesh(
        new THREE.ConeGeometry(0.009, 0.014, 12),
        motorBellMat
      );
      nut.position.set(cfg.x, 0.044, cfg.z);
      this.airframeRoot.add(stator, bell, nut);

      // Sleek arm-tip LED lens
      const led = new THREE.Mesh(
        new THREE.SphereGeometry(0.011, 10, 10),
        cfg.front ? frontLedMat : this.rearLedMat
      );
      const ledMul = isDucted ? 1.32 : 1.08;
      led.position.set(cfg.x * ledMul, -0.006, cfg.z * ledMul);
      this.airframeRoot.add(led);

      // Multi-blade pitched aerodynamic propeller
      const propGroup = new THREE.Group();
      propGroup.position.set(cfg.x, 0.039, cfg.z);
      const pitchAngle = cfg.cw ? 0.24 : -0.24;

      for (let b = 0; b < bladeCount; b++) {
        const bladeHolder = new THREE.Group();
        bladeHolder.rotation.y = (b / bladeCount) * Math.PI * 2;

        const blade = new THREE.Mesh(
          new THREE.BoxGeometry(propRadius * 0.92, 0.0038, 0.021),
          bladeMat
        );
        blade.position.set(propRadius * 0.48, 0, 0);
        blade.rotation.x = pitchAngle;

        const tip = new THREE.Mesh(
          new THREE.BoxGeometry(0.016, 0.004, 0.019),
          bladeTipMat
        );
        tip.position.set(propRadius * 0.93, 0, 0);
        tip.rotation.x = pitchAngle;

        bladeHolder.add(blade, tip);
        propGroup.add(bladeHolder);
      }

      propGroup.userData.spinDir = cfg.cw ? -1 : 1;
      this.airframeRoot.add(propGroup);
      this.propellers.push(propGroup);

      // Radial motion-blur disc with orange tip ring
      const discMat = new THREE.MeshBasicMaterial({
        map: this.propBlurTex,
        transparent: true,
        opacity: 0.0,
        side: THREE.DoubleSide,
        depthWrite: false,
      });
      const disc = new THREE.Mesh(discGeo, discMat);
      disc.position.set(cfg.x, 0.041, cfg.z);
      this.airframeRoot.add(disc);
      this.propDiscs.push(disc);
    }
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
        this.propellers[i].rotation.y += dir * (10 + rpm * 105) * dt;
      }
      // Fade solid blades slightly as blur disc kicks in at high RPM!
      this.propellers[i].visible = rpm < 0.72 || state.crashed;
      const mat = this.propDiscs[i].material as THREE.MeshBasicMaterial;
      mat.opacity = state.crashed || rpm < 0.06 ? 0 : Math.min(0.75, rpm * 0.85);
      this.propDiscs[i].rotation.y += dir * rpm * 18 * dt;
    }

    // Update 4 rear DJI battery charge-bar LEDs
    const litBars = Math.ceil((state.batteryPercent / 100) * 4);
    for (let i = 0; i < this.batteryLedMats.length; i++) {
      if (i < litBars) {
        this.batteryLedMats[i].color.setHex(
          state.batteryPercent < 20 ? 0xff3b30 : 0x22ff88
        );
      } else {
        this.batteryLedMats[i].color.setHex(0x1f2937);
      }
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
