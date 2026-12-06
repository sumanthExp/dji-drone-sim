import * as THREE from 'three';
import {
  LandingPad,
  RaceGate,
  ScenarioId,
  TimeOfDay,
  WeatherCondition,
  WorldObstacle,
} from '../types';
import { createWorldTextures, WorldTextures } from './ProceduralTextures';

export interface BuiltScenario {
  scenario: ScenarioId;
  homePosition: THREE.Vector3;
  obstacles: WorldObstacle[];
  gates: RaceGate[];
  pads: LandingPad[];
}

interface GateVisual {
  frameMat: THREE.MeshStandardMaterial;
  beaconMesh: THREE.Mesh;
  beaconMat: THREE.MeshBasicMaterial;
  baseY: number;
}

interface WindSockVisual {
  pivot: THREE.Group;
  cone: THREE.Mesh;
}

interface CloudItem {
  group: THREE.Group;
  speed: number;
}

export class SceneBuilder {
  private readonly scene: THREE.Scene;
  private readonly textures: WorldTextures;
  private readonly scenarioGroup = new THREE.Group();
  private readonly gateVisuals: GateVisual[] = [];
  private readonly windSocks: WindSockVisual[] = [];
  private readonly clouds: CloudItem[] = [];
  private lighthouseBeam: THREE.Group | null = null;
  private waterMesh: THREE.Mesh | null = null;

  private sunLight!: THREE.DirectionalLight;
  private hemiLight!: THREE.HemisphereLight;
  private skyMesh!: THREE.Mesh;
  private sunDisc!: THREE.Mesh;
  private groundMat!: THREE.MeshStandardMaterial;
  private currentTimeOfDay: TimeOfDay = 'golden';
  private currentWeather: WeatherCondition = 'partly_cloudy';

  constructor(
    scene: THREE.Scene,
    initialTimeOfDay: TimeOfDay = 'golden',
    initialWeather: WeatherCondition = 'partly_cloudy'
  ) {
    this.scene = scene;
    this.textures = createWorldTextures();

    this.setupLightingAndSky();
    this.setupBaseTerrain();
    this.setupClouds();
    this.currentWeather = initialWeather;
    this.setTimeOfDay(initialTimeOfDay, initialWeather);
    this.scene.add(this.scenarioGroup);
  }

  public getTextures(): WorldTextures {
    return this.textures;
  }

  private setupLightingAndSky(): void {
    // Sky dome mesh (gradient texture updated by setTimeOfDay)
    const skyGeo = new THREE.SphereGeometry(680, 32, 20);
    const skyMat = new THREE.MeshBasicMaterial({
      side: THREE.BackSide,
      depthWrite: false,
      fog: false,
    });
    this.skyMesh = new THREE.Mesh(skyGeo, skyMat);
    this.scene.add(this.skyMesh);

    // Visible glowing sun disc in the sky
    this.sunDisc = new THREE.Mesh(
      new THREE.CircleGeometry(22, 32),
      new THREE.MeshBasicMaterial({ color: 0xfff3d1, fog: false })
    );
    this.scene.add(this.sunDisc);

    // Ambient hemisphere + shadow-casting directional sun
    this.hemiLight = new THREE.HemisphereLight(0xdff2ff, 0x3b5234, 0.85);
    this.scene.add(this.hemiLight);

    this.sunLight = new THREE.DirectionalLight(0xffe7c2, 2.2);
    this.sunLight.castShadow = true;
    this.sunLight.shadow.mapSize.width = 2048;
    this.sunLight.shadow.mapSize.height = 2048;
    this.sunLight.shadow.camera.near = 20;
    this.sunLight.shadow.camera.far = 450;
    const extent = 145;
    this.sunLight.shadow.camera.left = -extent;
    this.sunLight.shadow.camera.right = extent;
    this.sunLight.shadow.camera.top = extent;
    this.sunLight.shadow.camera.bottom = -extent;
    this.sunLight.shadow.bias = -0.0005;
    this.scene.add(this.sunLight);
  }

  public setTimeOfDay(tod: TimeOfDay, weather: WeatherCondition = this.currentWeather): void {
    this.currentTimeOfDay = tod;
    this.currentWeather = weather;
    const skyCanvas = document.createElement('canvas');
    skyCanvas.width = 4;
    skyCanvas.height = 256;
    const ctx = skyCanvas.getContext('2d')!;
    const grad = ctx.createLinearGradient(0, 0, 0, 256);

    if (weather === 'snow') {
      grad.addColorStop(0.0, '#6c85a3');
      grad.addColorStop(0.38, '#a6bdd4');
      grad.addColorStop(0.58, '#dce7f2');
      grad.addColorStop(1.0, '#c8d6e3');

      this.scene.background = new THREE.Color(0xcbdbe8);
      this.scene.fog = new THREE.FogExp2(0xd6e4f0, 0.0042);
      this.sunLight.position.set(110, 120, 60);
      this.sunLight.color.setHex(0xf2f7ff);
      this.sunLight.intensity = 1.95;
      this.hemiLight.color.setHex(0xe8f2ff);
      this.hemiLight.groundColor.setHex(0xcbd8e6);
      this.hemiLight.intensity = 1.15;
      this.sunDisc.visible = false;
    } else if (weather === 'rain') {
      grad.addColorStop(0.0, '#1e2736');
      grad.addColorStop(0.35, '#3b4859');
      grad.addColorStop(0.55, '#647282');
      grad.addColorStop(1.0, '#2e3836');

      this.scene.background = new THREE.Color(0x546272);
      this.scene.fog = new THREE.FogExp2(0x5c6a7a, 0.0052);
      this.sunLight.position.set(80, 110, 40);
      this.sunLight.color.setHex(0xb8c8d8);
      this.sunLight.intensity = 0.85;
      this.hemiLight.color.setHex(0x8899aa);
      this.hemiLight.groundColor.setHex(0x28322c);
      this.hemiLight.intensity = 0.75;
      this.sunDisc.visible = false;
    } else if (weather === 'overcast') {
      grad.addColorStop(0.0, '#5a6b7d');
      grad.addColorStop(0.38, '#8fa0b0');
      grad.addColorStop(0.56, '#c3ced6');
      grad.addColorStop(1.0, '#556159');

      this.scene.background = new THREE.Color(0xa9b7c2);
      this.scene.fog = new THREE.FogExp2(0xb8c4ce, 0.0042);
      this.sunLight.position.set(100, 140, 60);
      this.sunLight.color.setHex(0xe2e8f0);
      this.sunLight.intensity = 1.15;
      this.hemiLight.color.setHex(0xcbd5e1);
      this.hemiLight.groundColor.setHex(0x405040);
      this.hemiLight.intensity = 0.95;
      this.sunDisc.visible = false;
    } else if (weather === 'bright_sun') {
      grad.addColorStop(0.0, '#1261c4');
      grad.addColorStop(0.35, '#59a6f0');
      grad.addColorStop(0.52, '#d9f0ff');
      grad.addColorStop(0.62, '#f5fbff');
      grad.addColorStop(1.0, '#728d6b');

      this.scene.background = new THREE.Color(0xbce2fa);
      this.scene.fog = new THREE.FogExp2(0xd8eefc, 0.0014);
      this.sunLight.position.set(110, 185, 55);
      this.sunLight.color.setHex(0xffffff);
      this.sunLight.intensity = 3.1;
      this.hemiLight.color.setHex(0xf0f8ff);
      this.hemiLight.groundColor.setHex(0x527549);
      this.hemiLight.intensity = 1.15;
      this.sunDisc.visible = true;
      (this.sunDisc.material as THREE.MeshBasicMaterial).color.setHex(0xffffff);
    } else if (tod === 'golden') {
      grad.addColorStop(0.0, '#193b6b');
      grad.addColorStop(0.32, '#4178ad');
      grad.addColorStop(0.49, '#d8a57a');
      grad.addColorStop(0.56, '#f6c88e');
      grad.addColorStop(0.64, '#b88f76');
      grad.addColorStop(1.0, '#4d5c48');

      this.scene.background = new THREE.Color(0xdba980);
      this.scene.fog = new THREE.FogExp2(0xd8b290, 0.0021);
      this.sunLight.position.set(170, 68, -110);
      this.sunLight.color.setHex(0xffd296);
      this.sunLight.intensity = 2.45;
      this.hemiLight.color.setHex(0xffe5c4);
      this.hemiLight.groundColor.setHex(0x3a4a35);
      this.hemiLight.intensity = 0.85;
      this.sunDisc.visible = true;
      (this.sunDisc.material as THREE.MeshBasicMaterial).color.setHex(0xfff1cc);
    } else if (tod === 'sunset') {
      grad.addColorStop(0.0, '#131d3b');
      grad.addColorStop(0.28, '#3b3766');
      grad.addColorStop(0.46, '#a94f63');
      grad.addColorStop(0.54, '#f08754');
      grad.addColorStop(0.62, '#69414f');
      grad.addColorStop(1.0, '#272c2e');

      this.scene.background = new THREE.Color(0xb8665e);
      this.scene.fog = new THREE.FogExp2(0xa4625e, 0.0024);
      this.sunLight.position.set(190, 34, -135);
      this.sunLight.color.setHex(0xff8e53);
      this.sunLight.intensity = 2.1;
      this.hemiLight.color.setHex(0xd68989);
      this.hemiLight.groundColor.setHex(0x282936);
      this.hemiLight.intensity = 0.72;
      this.sunDisc.visible = true;
      (this.sunDisc.material as THREE.MeshBasicMaterial).color.setHex(0xffb47a);
    } else {
      grad.addColorStop(0.0, '#1754a8');
      grad.addColorStop(0.35, '#4c94de');
      grad.addColorStop(0.51, '#b0dcf7');
      grad.addColorStop(0.6, '#dceff9');
      grad.addColorStop(1.0, '#627d5f');

      this.scene.background = new THREE.Color(0x96cbe9);
      this.scene.fog = new THREE.FogExp2(0xaad5ee, 0.0018);
      this.sunLight.position.set(115, 165, 75);
      this.sunLight.color.setHex(0xfff9ed);
      this.sunLight.intensity = 2.1;
      this.hemiLight.color.setHex(0xe2f3ff);
      this.hemiLight.groundColor.setHex(0x456640);
      this.hemiLight.intensity = 0.92;
      this.sunDisc.visible = true;
      (this.sunDisc.material as THREE.MeshBasicMaterial).color.setHex(0xffffff);
    }

    // Snow-blanketed ground in snowfall weather vs lush meadow grass otherwise
    if (this.groundMat) {
      if (weather === 'snow') {
        this.groundMat.map = null;
        this.groundMat.color.setHex(0xe4edf5);
        this.groundMat.roughness = 0.78;
      } else {
        this.groundMat.map = this.textures.grassMap;
        this.groundMat.color.setHex(0xffffff);
        this.groundMat.roughness = 0.93;
      }
      this.groundMat.needsUpdate = true;
    }

    // Darken clouds in overcast/rain, brighten in snow
    for (const c of this.clouds) {
      for (const child of c.group.children) {
        const mesh = child as THREE.Mesh;
        const m = mesh.material as THREE.MeshStandardMaterial;
        m.color.setHex(
          weather === 'rain'
            ? 0x5c6878
            : weather === 'overcast'
              ? 0xb4bec9
              : weather === 'snow'
                ? 0xeef5fc
                : 0xffffff
        );
      }
    }

    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 4, 256);
    const skyTex = new THREE.CanvasTexture(skyCanvas);
    skyTex.colorSpace = THREE.SRGBColorSpace;
    const mat = this.skyMesh.material as THREE.MeshBasicMaterial;
    if (mat.map) mat.map.dispose();
    mat.map = skyTex;
    mat.needsUpdate = true;

    // Place sun disc far along the light vector
    const sunDir = this.sunLight.position.clone().normalize();
    this.sunDisc.position.copy(sunDir.multiplyScalar(580));
    this.sunDisc.lookAt(0, 0, 0);
  }

  private setupBaseTerrain(): void {
    const groundGeo = new THREE.PlaneGeometry(1200, 1200);
    groundGeo.rotateX(-Math.PI / 2);
    this.groundMat = new THREE.MeshStandardMaterial({
      map: this.textures.grassMap,
      bumpMap: this.textures.grassBump,
      bumpScale: 0.14,
      roughness: 0.93,
      metalness: 0.0,
    });
    const ground = new THREE.Mesh(groundGeo, this.groundMat);
    ground.receiveShadow = true;
    this.scene.add(ground);

    // Distant layered mountain range with alpine peaks & foothills
    const foothillMat = new THREE.MeshStandardMaterial({
      color: 0x455f4c,
      roughness: 0.95,
      flatShading: true,
    });
    const peakMat = new THREE.MeshStandardMaterial({
      color: 0x57666b,
      roughness: 0.92,
      flatShading: true,
    });
    const snowMat = new THREE.MeshStandardMaterial({
      color: 0xe6eff5,
      roughness: 0.8,
      flatShading: true,
    });

    const count = 42;
    for (let i = 0; i < count; i++) {
      const angle = (i / count) * Math.PI * 2;
      const dist = 330 + (i % 4) * 42;
      const h = 48 + ((i * 37) % 82);
      const r = 44 + ((i * 23) % 38);
      const peak = new THREE.Mesh(
        new THREE.ConeGeometry(r, h, 7),
        i % 3 === 0 ? foothillMat : peakMat
      );
      peak.position.set(Math.cos(angle) * dist, h * 0.44, Math.sin(angle) * dist);
      peak.rotation.y = i * 0.9;
      this.scene.add(peak);

      if (h > 86) {
        const cap = new THREE.Mesh(new THREE.ConeGeometry(r * 0.34, h * 0.34, 7), snowMat);
        cap.position.set(Math.cos(angle) * dist, h * 0.78, Math.sin(angle) * dist);
        cap.rotation.y = i * 0.9;
        this.scene.add(cap);
      }
    }
  }

  private setupClouds(): void {
    const cloudMat = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      roughness: 0.95,
      metalness: 0.0,
      transparent: true,
      opacity: 0.84,
    });

    for (let i = 0; i < 22; i++) {
      const group = new THREE.Group();
      const puffs = 4 + (i % 4);
      for (let p = 0; p < puffs; p++) {
        const r = 10 + ((i * 7 + p * 11) % 14);
        const puff = new THREE.Mesh(new THREE.DodecahedronGeometry(r, 1), cloudMat);
        puff.position.set(
          (p - puffs * 0.5) * 11,
          ((p * 5) % 4) - 2,
          ((p * 13) % 10) - 5
        );
        puff.scale.set(1.35, 0.55, 1.0);
        group.add(puff);
      }
      group.position.set(
        ((i * 97) % 620) - 310,
        92 + ((i * 29) % 58),
        ((i * 131) % 620) - 310
      );
      this.scene.add(group);
      this.clouds.push({ group, speed: 1.2 + (i % 5) * 0.45 });
    }
  }

  public buildScenario(scenario: ScenarioId): BuiltScenario {
    while (this.scenarioGroup.children.length > 0) {
      this.scenarioGroup.remove(this.scenarioGroup.children[0]);
    }
    this.gateVisuals.length = 0;
    this.windSocks.length = 0;
    this.lighthouseBeam = null;
    this.waterMesh = null;

    const obstacles: WorldObstacle[] = [];
    const gates: RaceGate[] = [];
    const pads: LandingPad[] = [];
    const homePosition = new THREE.Vector3(0, 0.08, 0);

    // Textured asphalt launch apron + curb border
    const apron = new THREE.Mesh(
      new THREE.BoxGeometry(11, 0.04, 15),
      new THREE.MeshStandardMaterial({
        map: this.textures.asphaltMap,
        roughness: 0.88,
      })
    );
    apron.position.set(0, 0.02, -1);
    apron.receiveShadow = true;
    this.scenarioGroup.add(apron);

    // Launch Home Pad + Windsock always present
    this.addLandingPad(
      {
        id: 'home',
        name: 'Home Launch Pad',
        position: new THREE.Vector3(0, 0.08, 0),
        radius: 2.2,
        difficulty: 'Easy',
      },
      0.08,
      pads,
      obstacles
    );
    this.addWindSock(new THREE.Vector3(6.5, 0, -4.5), obstacles);

    if (scenario === 'park') {
      this.buildParkScenario(obstacles, gates, pads);
    } else if (scenario === 'racing') {
      this.buildRacingScenario(obstacles, gates, pads);
    } else if (scenario === 'technical') {
      this.buildTechnicalScenario(obstacles, gates, pads);
    } else {
      this.buildCinematicScenario(obstacles, gates, pads);
    }

    return { scenario, homePosition, obstacles, gates, pads };
  }

  private addWaterPlane(center: THREE.Vector3, width: number, depth: number): void {
    const geo = new THREE.PlaneGeometry(width, depth);
    geo.rotateX(-Math.PI / 2);
    const mat = new THREE.MeshStandardMaterial({
      color: this.currentTimeOfDay === 'sunset' ? 0x26445e : 0x1e5c78,
      normalMap: this.textures.waterNormalMap,
      normalScale: new THREE.Vector2(0.42, 0.42),
      roughness: 0.14,
      metalness: 0.55,
      transparent: true,
      opacity: 0.92,
    });
    const mesh = new THREE.Mesh(geo, mat);
    mesh.position.copy(center);
    mesh.receiveShadow = true;
    this.scenarioGroup.add(mesh);
    this.waterMesh = mesh;
  }

  private buildParkScenario(
    obstacles: WorldObstacle[],
    gates: RaceGate[],
    pads: LandingPad[]
  ): void {
    // Scenic reflecting pond on the east flank
    this.addWaterPlane(new THREE.Vector3(66, 0.03, -24), 56, 84);

    // 4 Precision Landing Pads of increasing challenge
    this.addLandingPad(
      {
        id: 'east-pad',
        name: 'East Lawn Pad',
        position: new THREE.Vector3(24, 0.1, -18),
        radius: 2.0,
        difficulty: 'Easy',
      },
      0.1,
      pads,
      obstacles
    );

    this.addArchitecturalBuilding(
      new THREE.Vector3(-24, 2.75, -24),
      new THREE.Vector3(7, 5.5, 7),
      'concrete',
      'Training Deck',
      obstacles
    );
    this.addLandingPad(
      {
        id: 'deck-pad',
        name: 'Elevated Deck Pad (5.5m)',
        position: new THREE.Vector3(-24, 5.58, -24),
        radius: 1.9,
        difficulty: 'Medium',
      },
      0.08,
      pads,
      obstacles
    );

    this.addArchitecturalBuilding(
      new THREE.Vector3(0, 7, -56),
      new THREE.Vector3(9, 14, 9),
      'glass',
      'Observation Tower',
      obstacles
    );
    this.addLandingPad(
      {
        id: 'tower-pad',
        name: 'Tower Rooftop Pad (14m)',
        position: new THREE.Vector3(0, 14.08, -56),
        radius: 2.1,
        difficulty: 'Medium',
      },
      0.08,
      pads,
      obstacles
    );

    this.addCylinderStructure(
      new THREE.Vector3(34, 0, -48),
      1.6,
      9.0,
      0x94a3b8,
      'Precision Pillar',
      obstacles,
      true
    );
    this.addLandingPad(
      {
        id: 'pillar-pad',
        name: 'Precision Pillar (9m)',
        position: new THREE.Vector3(34, 9.08, -48),
        radius: 1.35,
        difficulty: 'Hard',
      },
      0.08,
      pads,
      obstacles
    );

    const parkGates: Array<{ pos: [number, number, number]; rotY: number }> = [
      { pos: [0, 4.2, -22], rotY: 0 },
      { pos: [20, 5.5, -36], rotY: -0.6 },
      { pos: [16, 6.5, -62], rotY: -1.7 },
      { pos: [-18, 6.0, -64], rotY: -2.9 },
      { pos: [-20, 4.5, -40], rotY: 2.8 },
    ];
    parkGates.forEach((g, idx) => {
      this.addRaceGate(idx, new THREE.Vector3(...g.pos), g.rotY, 7.2, 5.8, gates, obstacles);
    });

    this.addSlalomPylons(
      [
        new THREE.Vector3(-12, 0, -12),
        new THREE.Vector3(-12, 0, -28),
        new THREE.Vector3(14, 0, -10),
      ],
      obstacles
    );

    this.addWindSock(new THREE.Vector3(-19, 5.5, -20.5), obstacles);
    this.addBoulders([
      [18, -8, 1.4],
      [-16, -42, 1.8],
      [26, -64, 2.2],
      [-35, -14, 1.6],
    ]);

    const treeCoords: Array<[number, number, number]> = [
      [-45, 0, -12], [-52, 0, -34], [-42, 0, -58], [-32, 0, -82],
      [42, 0, -16], [38, 0, -68], [26, 0, -86],
      [-15, 0, 26], [18, 0, 28], [-38, 0, 18], [40, 0, 16],
      [-65, 0, -48], [4, 0, -96], [-24, 0, -98],
    ];
    for (const [x, y, z] of treeCoords) {
      this.addRealisticTree(
        new THREE.Vector3(x, y, z),
        1.0 + ((Math.abs(x * 7 + z) % 5) * 0.14),
        obstacles
      );
    }
  }

  private buildRacingScenario(
    obstacles: WorldObstacle[],
    gates: RaceGate[],
    pads: LandingPad[]
  ): void {
    const trackGates: Array<{ pos: [number, number, number]; rotY: number; w?: number; h?: number }> = [
      { pos: [0, 3.8, -24], rotY: 0 },
      { pos: [0, 5.0, -56], rotY: 0.12 },
      { pos: [18, 7.5, -86], rotY: -0.65 },
      { pos: [52, 10.5, -96], rotY: -1.45 },
      { pos: [82, 7.0, -76], rotY: -2.4 },
      { pos: [74, 4.2, -38], rotY: -3.0 },
      { pos: [48, 12.0, -18], rotY: 2.35, w: 7.4, h: 6.2 },
      { pos: [30, 4.0, 14], rotY: 2.0 },
      { pos: [-16, 5.2, 24], rotY: 1.15 },
      { pos: [-26, 4.2, -6], rotY: 0.45 },
    ];

    trackGates.forEach((g, idx) => {
      this.addRaceGate(
        idx,
        new THREE.Vector3(...g.pos),
        g.rotY,
        g.w ?? 6.8,
        g.h ?? 5.6,
        gates,
        obstacles
      );
    });

    this.addSlalomPylons(
      [
        new THREE.Vector3(10, 0, -40),
        new THREE.Vector3(-10, 0, -40),
        new THREE.Vector3(38, 0, -65),
        new THREE.Vector3(56, 0, -56),
        new THREE.Vector3(12, 0, 8),
      ],
      obstacles
    );

    this.addLandingPad(
      {
        id: 'pit-pad',
        name: 'Pit Stop Pad',
        position: new THREE.Vector3(-11, 0.08, -10),
        radius: 1.9,
        difficulty: 'Easy',
      },
      0.08,
      pads,
      obstacles
    );

    for (let i = 0; i < 24; i++) {
      const angle = (i / 24) * Math.PI * 2;
      const dist = 118 + (i % 3) * 16;
      const x = 25 + Math.cos(angle) * dist;
      const z = -35 + Math.sin(angle) * dist;
      this.addRealisticTree(new THREE.Vector3(x, 0, z), 1.15, obstacles);
    }
  }

  private buildTechnicalScenario(
    obstacles: WorldObstacle[],
    gates: RaceGate[],
    pads: LandingPad[]
  ): void {
    // 1. Concrete Low-Clearance Launch Tunnel Bridge at z = -42
    this.addBridgeArch(new THREE.Vector3(0, 0, -42), 0, obstacles);

    // 2. Sideways Chicane Obstacle Pillars forcing sharp Left -> Right -> Left weaves
    this.addArchitecturalBuilding(
      new THREE.Vector3(0, 8, -58),
      new THREE.Vector3(6.5, 16, 6.5),
      'concrete',
      'Chicane Center Pillar',
      obstacles
    );
    this.addArchitecturalBuilding(
      new THREE.Vector3(-4, 9.5, -75),
      new THREE.Vector3(6.5, 19, 6.5),
      'concrete',
      'Chicane West Pillar',
      obstacles
    );
    this.addArchitecturalBuilding(
      new THREE.Vector3(6, 11, -92),
      new THREE.Vector3(6.5, 22, 6.5),
      'concrete',
      'Chicane East Pillar',
      obstacles
    );

    // 3. Twin Tall Glass Skyscrapers framing the Climb Chimney & Power-Dive Shaft!
    this.addArchitecturalBuilding(
      new THREE.Vector3(8, 13, -124),
      new THREE.Vector3(14, 26, 12),
      'glass',
      'North Skybridge Tower',
      obstacles
    );
    this.addLandingPad(
      {
        id: 'tech-roof-pad',
        name: 'Skybridge Rooftop Pad (26m)',
        position: new THREE.Vector3(8, 26.08, -124),
        radius: 2.2,
        difficulty: 'Hard',
      },
      0.08,
      pads,
      obstacles
    );

    // Canyon walls framing the Power-Dive pullout (x = 28)
    this.addArchitecturalBuilding(
      new THREE.Vector3(15, 14, -86),
      new THREE.Vector3(9, 28, 14),
      'glass',
      'Canyon West Wall',
      obstacles
    );
    this.addArchitecturalBuilding(
      new THREE.Vector3(41, 14, -86),
      new THREE.Vector3(9, 28, 14),
      'glass',
      'Canyon East Wall',
      obstacles
    );

    // 4. Corkscrew Spiral Tower (fly sweeping ascending spiral around it!)
    this.addCylinderStructure(
      new THREE.Vector3(32, 0, -56),
      4.5,
      24,
      0x475569,
      'Corkscrew Tower',
      obstacles,
      true
    );
    this.addLandingPad(
      {
        id: 'corkscrew-pad',
        name: 'Corkscrew Tower Top (24m)',
        position: new THREE.Vector3(32, 24.08, -56),
        radius: 2.1,
        difficulty: 'Hard',
      },
      0.08,
      pads,
      obstacles
    );

    // 5. Tight Slalom Pylons along the chicane & final sprint
    this.addSlalomPylons(
      [
        new THREE.Vector3(-22, 0, -58),
        new THREE.Vector3(22, 0, -74),
        new THREE.Vector3(-22, 0, -92),
        new THREE.Vector3(-24, 0, -24),
        new THREE.Vector3(-6, 0, -18),
      ],
      obstacles
    );

    // 6. 16-Gate True 3D Technical Course: Up, Down, Sideways, Spiral & Split-S!
    const techGates: Array<{
      pos: [number, number, number];
      rotY: number;
      pitchX?: number;
      rollZ?: number;
      w?: number;
      h?: number;
      tag?: string;
    }> = [
      { pos: [0, 3.8, -20], rotY: 0, w: 6.4, h: 5.2, tag: 'LAUNCH' },
      { pos: [0, 3.8, -42], rotY: 0, w: 6.8, h: 5.2, tag: 'LOW TUNNEL' },
      { pos: [-14, 5.5, -58], rotY: 0.35, rollZ: -0.18, w: 6.2, h: 5.2, tag: 'SIDEWAYS LEFT' },
      { pos: [14, 7.5, -74], rotY: -0.35, rollZ: 0.18, w: 6.2, h: 5.2, tag: 'SIDEWAYS RIGHT' },
      { pos: [-12, 10.5, -92], rotY: 0.25, rollZ: -0.15, w: 6.2, h: 5.2, tag: 'WEAVE LEFT' },
      // Vertical Climb Chimney — Horizontal glowing rings to punch STRAIGHT UP through!
      { pos: [-12, 16.5, -108], rotY: 0, pitchX: Math.PI / 2, w: 7.4, h: 7.4, tag: 'CLIMB UP ↑' },
      { pos: [-12, 27.5, -108], rotY: 0, pitchX: Math.PI / 2, w: 7.4, h: 7.4, tag: 'CLIMB TOP ↑' },
      // High Skybridge Crest
      { pos: [8, 30.0, -108], rotY: -Math.PI / 2, w: 6.8, h: 5.4, tag: 'HIGH CREST →' },
      // Vertical Power-Dive Shaft — Horizontal glowing rings to DIVE STRAIGHT DOWN through!
      { pos: [28, 25.5, -108], rotY: 0, pitchX: -Math.PI / 2, w: 7.6, h: 7.6, tag: 'DIVE DOWN ↓' },
      { pos: [28, 13.5, -108], rotY: 0, pitchX: -Math.PI / 2, w: 7.6, h: 7.6, tag: 'PULL OUT ↓' },
      // Low Canyon Pullout between twin skyscrapers
      { pos: [28, 4.8, -86], rotY: Math.PI, w: 6.8, h: 5.4, tag: 'CANYON LOW' },
      // Corkscrew Spiral Climb around the central tower
      { pos: [45, 9.5, -60], rotY: Math.PI - 0.5, rollZ: 0.2, w: 6.4, h: 5.4, tag: 'SPIRAL UP' },
      { pos: [34, 17.0, -40], rotY: Math.PI / 2 + 0.3, rollZ: 0.18, w: 6.4, h: 5.4, tag: 'CORKSCREW' },
      // Double-Decker Split-S Gate: Over the TOP, flip/turn 180°, thread RIGHT BACK underneath!
      { pos: [12, 16.5, -24], rotY: Math.PI / 2, w: 7.0, h: 5.4, tag: 'SPLIT-S TOP' },
      { pos: [12, 4.5, -24], rotY: -Math.PI / 2, w: 7.0, h: 5.4, tag: 'SPLIT-S UNDER' },
      // Final Banked Sideways Sprint back toward Launch
      { pos: [-14, 4.4, -18], rotY: 0.75, rollZ: -0.22, w: 6.4, h: 5.2, tag: 'FINAL BANK' },
    ];

    techGates.forEach((g, idx) => {
      this.addRaceGate(
        idx,
        new THREE.Vector3(...g.pos),
        g.rotY,
        g.w ?? 6.5,
        g.h ?? 5.4,
        gates,
        obstacles,
        g.pitchX ?? 0,
        g.rollZ ?? 0,
        g.tag
      );
    });

    // Translucent glowing 3D course flow ribbon showing the up/down/sideways trajectory!
    const ribbonPoints = techGates.map((g) => new THREE.Vector3(...g.pos));
    const flowCurve = new THREE.CatmullRomCurve3(ribbonPoints, true, 'catmullrom', 0.35);
    const flowGeo = new THREE.TubeGeometry(flowCurve, 200, 0.14, 6, true);
    const flowMat = new THREE.MeshBasicMaterial({
      color: 0x38bdf8,
      transparent: true,
      opacity: 0.24,
    });
    this.scenarioGroup.add(new THREE.Mesh(flowGeo, flowMat));

    // Scenic backdrop water & perimeter trees
    this.addWaterPlane(new THREE.Vector3(12, 0.03, -200), 320, 110);
    for (let i = 0; i < 20; i++) {
      const angle = (i / 20) * Math.PI * 2;
      const dist = 115 + (i % 3) * 18;
      this.addRealisticTree(
        new THREE.Vector3(12 + Math.cos(angle) * dist, 0, -65 + Math.sin(angle) * dist),
        1.2,
        obstacles
      );
    }
  }

  private buildCinematicScenario(
    obstacles: WorldObstacle[],
    gates: RaceGate[],
    pads: LandingPad[]
  ): void {
    // Shimmering coastal bay surrounding the northern skyline!
    this.addWaterPlane(new THREE.Vector3(0, 0.03, -210), 420, 140);

    // 1. Detailed Coastal Lighthouse with balcony railing & rotating volumetric light beam!
    const lhX = 0;
    const lhZ = -48;
    // Stone foundation plinth
    this.addCylinderStructure(
      new THREE.Vector3(lhX, 0, lhZ),
      5.4,
      2.2,
      0x7c7f85,
      'Lighthouse Plinth',
      obstacles,
      true
    );
    this.addCylinderStructure(
      new THREE.Vector3(lhX, 2.2, lhZ),
      4.2,
      8.0,
      0xf1f5f9,
      'Lighthouse Base',
      obstacles,
      true
    );
    this.addCylinderStructure(
      new THREE.Vector3(lhX, 10.2, lhZ),
      3.5,
      9.8,
      0xc92a2a,
      'Lighthouse Mid',
      obstacles,
      true
    );
    this.addCylinderStructure(
      new THREE.Vector3(lhX, 20, lhZ),
      2.9,
      9.0,
      0xf1f5f9,
      'Lighthouse Upper',
      obstacles,
      true
    );

    // Observation gallery ring
    const gallery = new THREE.Mesh(
      new THREE.CylinderGeometry(3.6, 3.2, 0.65, 24),
      new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.5, metalness: 0.5 })
    );
    gallery.position.set(lhX, 29.1, lhZ);
    gallery.castShadow = true;
    this.scenarioGroup.add(gallery);

    // Glowing lantern room
    const lantern = new THREE.Mesh(
      new THREE.CylinderGeometry(2.4, 2.4, 3.6, 16),
      new THREE.MeshStandardMaterial({
        color: 0xfef3c7,
        emissive: 0xf59e0b,
        emissiveIntensity: 1.25,
        roughness: 0.15,
      })
    );
    lantern.position.set(lhX, 31.1, lhZ);
    this.scenarioGroup.add(lantern);

    // Rotating translucent searchlight beam cones
    const beamGroup = new THREE.Group();
    beamGroup.position.set(lhX, 31.1, lhZ);
    const beamMat = new THREE.MeshBasicMaterial({
      color: 0xffe9a3,
      transparent: true,
      opacity: 0.14,
      depthWrite: false,
      side: THREE.DoubleSide,
    });
    for (const dir of [-1, 1]) {
      const cone = new THREE.Mesh(new THREE.ConeGeometry(6.5, 42, 16, 1, true), beamMat);
      cone.rotation.z = dir * (Math.PI / 2);
      cone.position.x = dir * 21;
      beamGroup.add(cone);
    }
    this.scenarioGroup.add(beamGroup);
    this.lighthouseBeam = beamGroup;

    const roof = new THREE.Mesh(
      new THREE.ConeGeometry(3.2, 3.6, 16),
      new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.45, metalness: 0.35 })
    );
    roof.position.set(lhX, 34.6, lhZ);
    roof.castShadow = true;
    this.scenarioGroup.add(roof);

    // 2. Twin Architectural Concrete/Stone Bridge Arches
    this.addBridgeArch(new THREE.Vector3(-34, 0, -28), 0, obstacles);
    this.addBridgeArch(new THREE.Vector3(34, 0, -28), 0, obstacles);

    // 3. Reflective Glass Curtain-Wall Skyscrapers forming the Urban Canyon Alley
    const buildings: Array<{
      pos: [number, number, number];
      size: [number, number, number];
      style: 'glass' | 'concrete';
      name: string;
      hasPad?: boolean;
    }> = [
      { pos: [-26, 9, -76], size: [14, 18, 14], style: 'glass', name: 'West Glass Tower', hasPad: true },
      { pos: [26, 12, -76], size: [14, 24, 14], style: 'glass', name: 'East Skyscraper', hasPad: true },
      { pos: [-22, 6.5, -108], size: [12, 13, 12], style: 'concrete', name: 'North-West Loft' },
      { pos: [22, 8, -108], size: [12, 16, 12], style: 'glass', name: 'North-East Studio' },
      { pos: [0, 14, -132], size: [22, 28, 12], style: 'glass', name: 'Canyon Backdrop' },
    ];

    for (const b of buildings) {
      this.addArchitecturalBuilding(
        new THREE.Vector3(...b.pos),
        new THREE.Vector3(...b.size),
        b.style,
        b.name,
        obstacles
      );
      if (b.hasPad) {
        const topY = b.pos[1] + b.size[1] * 0.5;
        this.addLandingPad(
          {
            id: `roof-${b.name}`,
            name: `${b.name} Helipad (${topY.toFixed(0)}m)`,
            position: new THREE.Vector3(b.pos[0], topY + 0.08, b.pos[2]),
            radius: 2.3,
            difficulty: 'Medium',
          },
          0.08,
          pads,
          obstacles
        );
      }
    }

    const cineGates: Array<{ pos: [number, number, number]; rotY: number }> = [
      { pos: [-34, 4.5, -28], rotY: 0 },
      { pos: [-16, 11.0, -56], rotY: -0.4 },
      { pos: [0, 9.0, -92], rotY: 0 },
      { pos: [16, 11.0, -56], rotY: -2.7 },
      { pos: [34, 4.5, -28], rotY: Math.PI },
    ];
    cineGates.forEach((g, idx) => {
      this.addRaceGate(idx, new THREE.Vector3(...g.pos), g.rotY, 7.5, 6.0, gates, obstacles);
    });

    this.addBoulders([
      [-14, -42, 1.5],
      [15, -45, 1.9],
      [-48, -32, 2.3],
      [48, -34, 2.0],
    ]);

    for (const [x, z] of [
      [-54, -18], [-58, -48], [-50, -82], [54, -18], [58, -48], [50, -82],
    ]) {
      this.addRealisticTree(new THREE.Vector3(x, 0, z), 1.25, obstacles);
    }
  }

  private addArchitecturalBuilding(
    center: THREE.Vector3,
    size: THREE.Vector3,
    style: 'glass' | 'concrete',
    label: string,
    obstacles: WorldObstacle[]
  ): void {
    const sideMat =
      style === 'glass'
        ? new THREE.MeshStandardMaterial({
            map: this.textures.buildingGlassMap,
            roughnessMap: this.textures.buildingGlassRoughness,
            roughness: 0.45,
            metalness: 0.62,
          })
        : new THREE.MeshStandardMaterial({
            map: this.textures.concreteMap,
            roughness: 0.85,
            metalness: 0.08,
          });
    const roofMat = new THREE.MeshStandardMaterial({
      map: this.textures.concreteMap,
      color: 0x64748b,
      roughness: 0.9,
    });

    const mesh = new THREE.Mesh(
      new THREE.BoxGeometry(size.x, size.y, size.z),
      [sideMat, sideMat, roofMat, roofMat, sideMat, sideMat]
    );
    mesh.position.copy(center);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    this.scenarioGroup.add(mesh);

    // Subtle rooftop parapet rim for visual realism
    const topY = center.y + size.y * 0.5;
    const rimMat = new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.7 });
    const rimH = 0.4;
    const rimT = 0.25;
    const rimN = new THREE.Mesh(new THREE.BoxGeometry(size.x, rimH, rimT), rimMat);
    rimN.position.set(center.x, topY + rimH * 0.5, center.z - size.z * 0.5 + rimT * 0.5);
    const rimS = rimN.clone();
    rimS.position.z = center.z + size.z * 0.5 - rimT * 0.5;
    const rimE = new THREE.Mesh(new THREE.BoxGeometry(rimT, rimH, size.z), rimMat);
    rimE.position.set(center.x + size.x * 0.5 - rimT * 0.5, topY + rimH * 0.5, center.z);
    const rimW = rimE.clone();
    rimW.position.x = center.x - size.x * 0.5 + rimT * 0.5;
    this.scenarioGroup.add(rimN, rimS, rimE, rimW);

    obstacles.push({
      type: 'box',
      min: new THREE.Vector3(
        center.x - size.x * 0.5,
        center.y - size.y * 0.5,
        center.z - size.z * 0.5
      ),
      max: new THREE.Vector3(
        center.x + size.x * 0.5,
        center.y + size.y * 0.5,
        center.z + size.z * 0.5
      ),
      label,
    });
  }

  private addLandingPad(
    pad: LandingPad,
    thickness: number,
    pads: LandingPad[],
    obstacles: WorldObstacle[]
  ): void {
    const geo = new THREE.CylinderGeometry(pad.radius, pad.radius * 1.04, thickness, 32);
    const topMat = new THREE.MeshStandardMaterial({
      map: this.textures.helipadMap,
      roughness: 0.75,
    });
    const sideMat = new THREE.MeshStandardMaterial({ color: 0xf59e0b, roughness: 0.5 });
    const mesh = new THREE.Mesh(geo, [sideMat, topMat, sideMat]);
    mesh.position.set(pad.position.x, pad.position.y - thickness * 0.5, pad.position.z);
    mesh.receiveShadow = true;
    mesh.castShadow = true;
    this.scenarioGroup.add(mesh);

    const ledMat = new THREE.MeshBasicMaterial({
      color:
        pad.difficulty === 'Hard'
          ? 0xf43f5e
          : pad.difficulty === 'Medium'
            ? 0xf59e0b
            : 0x22c55e,
    });
    for (let i = 0; i < 4; i++) {
      const a = (i / 4) * Math.PI * 2 + Math.PI / 4;
      const led = new THREE.Mesh(new THREE.SphereGeometry(0.11, 8, 8), ledMat);
      led.position.set(
        pad.position.x + Math.cos(a) * (pad.radius - 0.12),
        pad.position.y + 0.08,
        pad.position.z + Math.sin(a) * (pad.radius - 0.12)
      );
      this.scenarioGroup.add(led);
    }

    pads.push(pad);
    if (pad.position.y > 0.2) {
      obstacles.push({
        type: 'cylinder',
        center: new THREE.Vector3(pad.position.x, pad.position.y - thickness, pad.position.z),
        radius: pad.radius,
        height: thickness,
        label: pad.name,
      });
    }
  }

  private addRaceGate(
    id: number,
    center: THREE.Vector3,
    rotationY: number,
    width: number,
    height: number,
    gates: RaceGate[],
    obstacles: WorldObstacle[],
    pitchX = 0,
    rollZ = 0,
    tag?: string
  ): void {
    const group = new THREE.Group();
    group.position.copy(center);
    const euler = new THREE.Euler(pitchX, rotationY, rollZ, 'YXZ');
    const quat = new THREE.Quaternion().setFromEuler(euler);
    group.quaternion.copy(quat);

    const frameThickness = 0.42;
    const isHorizontalShaft = Math.abs(pitchX) > 0.7;
    const frameMat = new THREE.MeshStandardMaterial({
      color: isHorizontalShaft ? 0xa855f7 : 0x38bdf8,
      emissive: isHorizontalShaft ? 0x7e22ce : 0x0284c7,
      emissiveIntensity: 0.45,
      roughness: 0.3,
    });
    const darkMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.6 });

    const topBar = new THREE.Mesh(
      new THREE.BoxGeometry(width + frameThickness * 2, frameThickness, frameThickness),
      frameMat
    );
    topBar.position.set(0, height * 0.5 + frameThickness * 0.5, 0);
    topBar.castShadow = true;
    group.add(topBar);

    const botBar = new THREE.Mesh(
      new THREE.BoxGeometry(width + frameThickness * 2, frameThickness, frameThickness),
      frameMat
    );
    botBar.position.set(0, -height * 0.5 - frameThickness * 0.5, 0);
    botBar.castShadow = true;
    group.add(botBar);

    for (const side of [-1, 1]) {
      const sideBar = new THREE.Mesh(
        new THREE.BoxGeometry(frameThickness, height, frameThickness),
        frameMat
      );
      sideBar.position.set(side * (width * 0.5 + frameThickness * 0.5), 0, 0);
      sideBar.castShadow = true;
      group.add(sideBar);

      // Vertical support legs only for upright gates (so horizontal climb/dive rings stay unobstructed!)
      if (!isHorizontalShaft && Math.abs(rollZ) < 0.05) {
        const bottomWorldY = center.y - height * 0.5 - frameThickness;
        if (bottomWorldY > 0.1) {
          const leg = new THREE.Mesh(
            new THREE.CylinderGeometry(0.14, 0.18, bottomWorldY, 8),
            darkMat
          );
          leg.position.set(
            side * (width * 0.5 + frameThickness * 0.5),
            -height * 0.5 - frameThickness - bottomWorldY * 0.5,
            0
          );
          leg.castShadow = true;
          group.add(leg);
        }
      }
    }

    const beaconMat = new THREE.MeshBasicMaterial({ color: 0xf59e0b });
    const beaconMesh = new THREE.Mesh(new THREE.OctahedronGeometry(0.65, 0), beaconMat);
    const baseY = isHorizontalShaft ? 0 : height * 0.5 + 1.8;
    beaconMesh.position.set(0, baseY, isHorizontalShaft ? -1.4 : 0);
    group.add(beaconMesh);

    this.scenarioGroup.add(group);
    this.gateVisuals.push({ frameMat, beaconMesh, beaconMat, baseY });

    const normal = new THREE.Vector3(0, 0, -1).applyQuaternion(quat).normalize();
    const right = new THREE.Vector3(1, 0, 0).applyQuaternion(quat).normalize();
    const up = new THREE.Vector3(0, 1, 0).applyQuaternion(quat).normalize();

    gates.push({
      id,
      position: center.clone(),
      normal,
      right,
      up,
      width,
      height,
      rotationY,
      pitchX,
      rollZ,
      tag,
    });

    // Side post colliders for upright gates
    if (!isHorizontalShaft) {
      for (const side of [-1, 1]) {
        const postPos = center
          .clone()
          .addScaledVector(right, side * (width * 0.5 + frameThickness * 0.5));
        obstacles.push({
          type: 'cylinder',
          center: new THREE.Vector3(postPos.x, 0, postPos.z),
          radius: 0.28,
          height: center.y + height * 0.5 + frameThickness,
          label: `Gate ${id + 1} Post`,
        });
      }
    }
  }

  private addCylinderStructure(
    basePos: THREE.Vector3,
    radius: number,
    height: number,
    color: number,
    label: string,
    obstacles: WorldObstacle[],
    textured = false
  ): void {
    const mesh = new THREE.Mesh(
      new THREE.CylinderGeometry(radius, radius, height, 24),
      new THREE.MeshStandardMaterial({
        color,
        map: textured ? this.textures.concreteMap : null,
        roughness: 0.72,
        metalness: 0.08,
      })
    );
    mesh.position.set(basePos.x, basePos.y + height * 0.5, basePos.z);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    this.scenarioGroup.add(mesh);

    obstacles.push({
      type: 'cylinder',
      center: basePos.clone(),
      radius,
      height,
      label,
    });
  }

  private addBridgeArch(
    baseCenter: THREE.Vector3,
    rotationY: number,
    obstacles: WorldObstacle[]
  ): void {
    const span = 12;
    const pillarW = 2.6;
    const pillarH = 9.5;
    const depth = 4.4;
    const right = new THREE.Vector3(Math.cos(rotationY), 0, -Math.sin(rotationY));

    for (const side of [-1, 1]) {
      const pPos = baseCenter
        .clone()
        .addScaledVector(right, side * (span * 0.5 + pillarW * 0.5));
      pPos.y = pillarH * 0.5;
      this.addArchitecturalBuilding(
        pPos,
        new THREE.Vector3(pillarW, pillarH, depth),
        'concrete',
        'Bridge Pillar',
        obstacles
      );
    }

    const deckCenter = baseCenter.clone();
    deckCenter.y = pillarH + 1.1;
    this.addArchitecturalBuilding(
      deckCenter,
      new THREE.Vector3(span + pillarW * 2, 2.2, depth + 0.6),
      'concrete',
      'Bridge Deck',
      obstacles
    );
  }

  private addSlalomPylons(positions: THREE.Vector3[], obstacles: WorldObstacle[]): void {
    const pylonMat = new THREE.MeshStandardMaterial({
      color: 0xf97316,
      roughness: 0.35,
    });
    const stripeMat = new THREE.MeshStandardMaterial({
      color: 0xf8fafc,
      roughness: 0.35,
    });
    for (const p of positions) {
      const height = 8.5;
      const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.4, height, 12), pylonMat);
      pole.position.set(p.x, height * 0.5, p.z);
      pole.castShadow = true;
      this.scenarioGroup.add(pole);

      const band = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.34, 1.2, 12), stripeMat);
      band.position.set(p.x, height * 0.72, p.z);
      this.scenarioGroup.add(band);

      obstacles.push({
        type: 'cylinder',
        center: new THREE.Vector3(p.x, 0, p.z),
        radius: 0.38,
        height,
        label: 'Slalom Pylon',
      });
    }
  }

  private addBoulders(coords: Array<[number, number, number]>): void {
    const rockMat = new THREE.MeshStandardMaterial({
      map: this.textures.concreteMap,
      color: 0x7c7a74,
      roughness: 0.92,
      flatShading: true,
    });
    for (const [x, z, r] of coords) {
      const rock = new THREE.Mesh(new THREE.DodecahedronGeometry(r, 1), rockMat);
      rock.position.set(x, r * 0.42, z);
      rock.scale.set(1.25, 0.68, 1.05);
      rock.rotation.set(x * 0.3, z * 0.2, 0.1);
      rock.castShadow = true;
      rock.receiveShadow = true;
      this.scenarioGroup.add(rock);
    }
  }

  private addRealisticTree(basePos: THREE.Vector3, scale: number, obstacles: WorldObstacle[]): void {
    const trunkH = 3.4 * scale;
    const trunk = new THREE.Mesh(
      new THREE.CylinderGeometry(0.24 * scale, 0.44 * scale, trunkH, 9),
      new THREE.MeshStandardMaterial({ color: 0x5c3c24, roughness: 0.94 })
    );
    trunk.position.set(basePos.x, trunkH * 0.5, basePos.z);
    trunk.castShadow = true;
    trunk.receiveShadow = true;
    this.scenarioGroup.add(trunk);

    const greens = [0x265432, 0x2f683c, 0x3b7844];
    const tiers = [
      { y: trunkH + 1.2 * scale, r: 2.8 * scale, h: 3.8 * scale },
      { y: trunkH + 3.2 * scale, r: 2.2 * scale, h: 3.4 * scale },
      { y: trunkH + 5.0 * scale, r: 1.45 * scale, h: 2.8 * scale },
    ];
    tiers.forEach((t, idx) => {
      const mat = new THREE.MeshStandardMaterial({
        color: greens[idx % greens.length],
        roughness: 0.88,
        flatShading: true,
      });
      const cone = new THREE.Mesh(new THREE.ConeGeometry(t.r, t.h, 9), mat);
      cone.position.set(basePos.x, t.y, basePos.z);
      cone.rotation.y = idx * 0.7;
      cone.castShadow = true;
      cone.receiveShadow = true;
      this.scenarioGroup.add(cone);
    });

    obstacles.push({
      type: 'cylinder',
      center: new THREE.Vector3(basePos.x, 0, basePos.z),
      radius: 1.55 * scale,
      height: trunkH + 6.0 * scale,
      label: 'Tree',
    });
  }

  private addWindSock(basePos: THREE.Vector3, obstacles: WorldObstacle[]): void {
    const poleH = 5.0;
    const pole = new THREE.Mesh(
      new THREE.CylinderGeometry(0.06, 0.08, poleH, 8),
      new THREE.MeshStandardMaterial({ color: 0xe2e8f0, metalness: 0.45, roughness: 0.35 })
    );
    pole.position.set(basePos.x, basePos.y + poleH * 0.5, basePos.z);
    pole.castShadow = true;
    this.scenarioGroup.add(pole);

    const pivot = new THREE.Group();
    pivot.position.set(basePos.x, basePos.y + poleH - 0.15, basePos.z);

    const coneGeo = new THREE.CylinderGeometry(0.12, 0.32, 1.9, 12, 1, true);
    coneGeo.rotateX(Math.PI / 2);
    coneGeo.translate(0, 0, 1.0);
    const coneMat = new THREE.MeshStandardMaterial({
      color: 0xff5a1f,
      side: THREE.DoubleSide,
      roughness: 0.6,
    });
    const cone = new THREE.Mesh(coneGeo, coneMat);
    cone.castShadow = true;
    pivot.add(cone);

    this.scenarioGroup.add(pivot);
    this.windSocks.push({ pivot, cone });

    obstacles.push({
      type: 'cylinder',
      center: basePos.clone(),
      radius: 0.14,
      height: poleH,
      label: 'Windsock Pole',
    });
  }

  public updateVisuals(
    dt: number,
    timeSec: number,
    activeGateIndex: number,
    windVector: THREE.Vector3
  ): void {
    // Drift clouds gently across sky
    for (const c of this.clouds) {
      c.group.position.x += (c.speed + windVector.x * 0.25) * dt;
      c.group.position.z += windVector.z * 0.25 * dt;
      if (c.group.position.x > 340) c.group.position.x = -340;
      if (c.group.position.x < -340) c.group.position.x = 340;
      if (c.group.position.z > 340) c.group.position.z = -340;
      if (c.group.position.z < -340) c.group.position.z = 340;
    }

    // Animate shimmering water wave normal scroll
    if (this.waterMesh) {
      this.textures.waterNormalMap.offset.x = (timeSec * 0.035) % 1;
      this.textures.waterNormalMap.offset.y = (timeSec * 0.022) % 1;
    }

    // Rotate lighthouse searchlight beam slowly
    if (this.lighthouseBeam) {
      this.lighthouseBeam.rotation.y = timeSec * 0.42;
    }

    // Animate gate highlights
    for (let i = 0; i < this.gateVisuals.length; i++) {
      const gv = this.gateVisuals[i];
      if (i === activeGateIndex) {
        const pulse = 0.65 + 0.35 * Math.sin(timeSec * 6.0);
        gv.frameMat.color.setHex(0xfbbf24);
        gv.frameMat.emissive.setHex(0xf59e0b);
        gv.frameMat.emissiveIntensity = 0.55 + pulse * 0.65;
        gv.beaconMesh.visible = true;
        gv.beaconMat.color.setHex(0xfbbf24);
        gv.beaconMesh.position.y = gv.baseY + Math.sin(timeSec * 4.5) * 0.45;
        gv.beaconMesh.rotation.y = timeSec * 2.4;
      } else if (i === (activeGateIndex + 1) % this.gateVisuals.length) {
        gv.frameMat.color.setHex(0x38bdf8);
        gv.frameMat.emissive.setHex(0x0284c7);
        gv.frameMat.emissiveIntensity = 0.4;
        gv.beaconMesh.visible = false;
      } else if (i < activeGateIndex) {
        gv.frameMat.color.setHex(0x34d399);
        gv.frameMat.emissive.setHex(0x059669);
        gv.frameMat.emissiveIntensity = 0.3;
        gv.beaconMesh.visible = false;
      } else {
        gv.frameMat.color.setHex(0x64748b);
        gv.frameMat.emissive.setHex(0x1e293b);
        gv.frameMat.emissiveIntensity = 0.15;
        gv.beaconMesh.visible = false;
      }
    }

    // Animate wind socks pointing downwind
    const horizWind = Math.hypot(windVector.x, windVector.z);
    for (const ws of this.windSocks) {
      if (horizWind > 0.15) {
        const yaw = Math.atan2(windVector.x, windVector.z);
        ws.pivot.rotation.y = yaw + Math.sin(timeSec * 4.2) * 0.08;
        const lift = THREE.MathUtils.clamp(horizWind / 9.0, 0, 1);
        ws.cone.rotation.x =
          THREE.MathUtils.lerp(1.15, 0.05, lift) + Math.sin(timeSec * 8) * 0.04 * lift;
      } else {
        ws.cone.rotation.x = 1.25;
      }
    }
  }
}
