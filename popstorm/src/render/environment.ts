// Scenery: sky gradient, lights, floating islands far below and clouds.
// Islands live in world space; the camera rig flies forward over them.
import * as THREE from 'three';
import { Rng } from '../core/math';
import { buildIsland, cloudGeometry, type IslandModel, type IslandPalette } from './meshes';
import { makeSkyTexture } from './textures';

export type ThemeId = 'meadow' | 'orchard' | 'bonus' | 'boss';

interface Theme {
  sky: [number, string][];
  fog: number;
  fogNear: number;
  fogFar: number;
  hemiSky: number;
  hemiGround: number;
  hemiI: number;
  sun: number;
  sunI: number;
  cloud: number;
  palette: IslandPalette;
}

const MEADOW: IslandPalette = {
  rock: 0x9a8573,
  dirt: 0x9b6b43,
  grass: 0x7ed957,
  tree: 0x3fae5a,
  tree2: 0x5cc46e,
  roof: 0xe05a4f,
  flowers: [0xff6fae, 0xffe066, 0xffffff, 0xb69cff],
};

const THEMES: Record<ThemeId, Theme> = {
  meadow: {
    sky: [
      [0, '#cdeeff'],
      [0.45, '#8fd0f7'],
      [1, '#4c9fe0'],
    ],
    fog: 0xc6e9ff,
    fogNear: 70,
    fogFar: 230,
    hemiSky: 0xeaf7ff,
    hemiGround: 0x9c8466,
    hemiI: 1.35,
    sun: 0xfff3df,
    sunI: 2.0,
    cloud: 0xffffff,
    palette: MEADOW,
  },
  orchard: {
    sky: [
      [0, '#d8f2ff'],
      [0.5, '#9ad7f5'],
      [1, '#5aa9de'],
    ],
    fog: 0xd2efff,
    fogNear: 70,
    fogFar: 230,
    hemiSky: 0xf2fbff,
    hemiGround: 0xa18866,
    hemiI: 1.35,
    sun: 0xfff1d6,
    sunI: 2.0,
    cloud: 0xffffff,
    palette: { ...MEADOW, grass: 0x8fdc5a, tree2: 0x4fbf5e, fruit: 0xff3b3b, roof: 0xc0573a },
  },
  bonus: {
    sky: [
      [0, '#ffe6b0'],
      [0.5, '#ffb37e'],
      [1, '#ff7aa2'],
    ],
    fog: 0xffd8a8,
    fogNear: 70,
    fogFar: 230,
    hemiSky: 0xfff0d8,
    hemiGround: 0xb07a5a,
    hemiI: 1.3,
    sun: 0xffd08a,
    sunI: 2.2,
    cloud: 0xfff0e0,
    palette: { rock: 0xa07a62, dirt: 0x9b6b43, grass: 0xf0c94a, tree: 0xff9f43, tree2: 0xffc75f, roof: 0xd6336c, flowers: [0xffffff, 0xffe066, 0xff6fae] },
  },
  boss: {
    sky: [
      [0, '#e2c8ff'],
      [0.5, '#9d80e6'],
      [1, '#4e3d9e'],
    ],
    fog: 0xd3b8f7,
    fogNear: 70,
    fogFar: 220,
    hemiSky: 0xf1e6ff,
    hemiGround: 0x6d5a8a,
    hemiI: 1.25,
    sun: 0xffe6f0,
    sunI: 1.9,
    cloud: 0xf4ecff,
    palette: { rock: 0x7c6f8f, dirt: 0x7a5a6b, grass: 0x6fcf7a, tree: 0x3c9e7a, tree2: 0x58b88a, roof: 0x8a4fd6, flowers: [0xffffff, 0xff9bd5, 0xc8b6ff] },
  },
};

interface IslandSlot {
  model: IslandModel;
  x: number;
  y: number;
  z: number;
  rot: number;
  bobPhase: number;
}

interface CloudSlot {
  x: number;
  y: number;
  z: number;
  s: number;
  r: number;
  vx: number;
}

const N_ISLANDS = 9;
const N_CLOUDS = 22;
const AHEAD = 150; // how far ahead of the rig scenery is spawned
const BEHIND = 40;

export class Environment {
  scene: THREE.Scene;
  hemi: THREE.HemisphereLight;
  sun: THREE.DirectionalLight;
  private islandMat: THREE.MeshLambertMaterial;
  private cache = new Map<ThemeId, IslandModel[]>();
  private islands: IslandSlot[] = [];
  private clouds: THREE.InstancedMesh;
  private cloudSlots: CloudSlot[] = [];
  private rng = new Rng(99);
  private skyTex: THREE.Texture | null = null;
  theme: ThemeId = 'meadow';
  private m = new THREE.Matrix4();
  private q = new THREE.Quaternion();
  private e = new THREE.Euler();
  private v = new THREE.Vector3();
  private sc = new THREE.Vector3();
  private islandRoot = new THREE.Group();

  constructor(scene: THREE.Scene) {
    this.scene = scene;
    this.hemi = new THREE.HemisphereLight(0xffffff, 0x888888, 1.3);
    this.sun = new THREE.DirectionalLight(0xffffff, 2);
    this.sun.position.set(-6, 12, 7);
    scene.add(this.hemi, this.sun, this.sun.target);
    this.islandMat = new THREE.MeshLambertMaterial({ vertexColors: true });
    const cloudMat = new THREE.MeshLambertMaterial({ color: 0xf4f9ff, emissive: 0x5a7090, emissiveIntensity: 0.22, transparent: true, opacity: 0.88 });
    this.clouds = new THREE.InstancedMesh(cloudGeometry(5), cloudMat, N_CLOUDS);
    this.clouds.frustumCulled = false;
    scene.add(this.clouds, this.islandRoot);
    scene.fog = new THREE.Fog(0xffffff, 70, 230);
  }

  private islandsFor(theme: ThemeId): IslandModel[] {
    let list = this.cache.get(theme);
    if (!list) {
      list = [];
      const pal = THEMES[theme].palette;
      for (let i = 0; i < 6; i++) list.push(buildIsland(100 + i * 17 + theme.length * 3, this.islandMat, pal));
      this.cache.set(theme, list);
    }
    return list;
  }

  setTheme(id: ThemeId, rigZ: number): void {
    this.theme = id;
    const t = THEMES[id];
    this.skyTex?.dispose();
    this.skyTex = makeSkyTexture(t.sky);
    this.scene.background = this.skyTex;
    const fog = this.scene.fog as THREE.Fog;
    fog.color.setHex(t.fog);
    fog.near = t.fogNear;
    fog.far = t.fogFar;
    this.hemi.color.setHex(t.hemiSky);
    this.hemi.groundColor.setHex(t.hemiGround);
    this.hemi.intensity = t.hemiI;
    this.sun.color.setHex(t.sun);
    this.sun.intensity = t.sunI;
    (this.clouds.material as THREE.MeshLambertMaterial).color.setHex(t.cloud);
    // swap island models
    for (const s of this.islands) this.islandRoot.remove(s.model.group);
    this.islands = [];
    const models = this.islandsFor(id);
    for (let i = 0; i < N_ISLANDS; i++) {
      const model = i < models.length ? models[i] : { ...models[i % models.length], group: models[i % models.length].group.clone() };
      const slot: IslandSlot = { model, x: 0, y: 0, z: 0, rot: 0, bobPhase: this.rng.range(0, 6) };
      this.placeIsland(slot, rigZ + BEHIND - ((i + 0.5) / N_ISLANDS) * (AHEAD + BEHIND));
      this.islands.push(slot);
      this.islandRoot.add(model.group);
      if (i >= models.length) {
        // cloned groups share geometry; collect blades from the clone
        const blades: THREE.Object3D[] = [];
        model.group.traverse((o) => {
          if (o !== model.group && (o as THREE.Mesh).isMesh && o.position.lengthSq() > 0) blades.push(o);
        });
        model.blades = blades;
      }
    }
    this.cloudSlots = [];
    for (let i = 0; i < N_CLOUDS; i++) {
      const c: CloudSlot = { x: 0, y: 0, z: 0, s: 1, r: 0, vx: 0 };
      this.placeCloud(c, rigZ + BEHIND - (i / N_CLOUDS) * (AHEAD + BEHIND));
      this.cloudSlots.push(c);
    }
  }

  private placeIsland(s: IslandSlot, z: number): void {
    const side = this.rng.chance(0.5) ? -1 : 1;
    s.x = side * this.rng.range(8, 46);
    s.y = this.rng.range(-46, -26);
    s.z = z;
    s.rot = this.rng.range(0, Math.PI * 2);
  }

  private placeCloud(c: CloudSlot, z: number): void {
    c.x = this.rng.range(-55, 55);
    c.y = this.rng.range(-40, -14);
    c.z = z;
    c.s = this.rng.range(1.2, 2.6);
    c.r = this.rng.range(0, Math.PI * 2);
    c.vx = this.rng.range(-0.6, 0.6);
  }

  update(dt: number, rigZ: number, time: number): void {
    for (const s of this.islands) {
      if (s.z > rigZ + BEHIND) this.placeIsland(s, rigZ - AHEAD - this.rng.range(0, 30));
      const g = s.model.group;
      g.position.set(s.x, s.y + Math.sin(time * 0.4 + s.bobPhase) * 0.6, s.z);
      g.rotation.y = s.rot + Math.sin(time * 0.1 + s.bobPhase) * 0.05;
      for (const b of s.model.blades) b.rotation.z += dt * 1.6;
    }
    for (let i = 0; i < this.cloudSlots.length; i++) {
      const c = this.cloudSlots[i];
      c.x += c.vx * dt;
      if (c.z > rigZ + BEHIND) this.placeCloud(c, rigZ - AHEAD - this.rng.range(0, 30));
      this.e.set(0, c.r, 0);
      this.q.setFromEuler(this.e);
      this.v.set(c.x, c.y, c.z);
      this.sc.set(c.s, c.s * 0.8, c.s);
      this.m.compose(this.v, this.q, this.sc);
      this.clouds.setMatrixAt(i, this.m);
    }
    this.clouds.count = this.cloudSlots.length;
    this.clouds.instanceMatrix.needsUpdate = true;
  }
}

export function themeForStage(id: string): ThemeId {
  if (id === '1-5') return 'orchard';
  if (id === '1-B') return 'bonus';
  if (id === '1-6') return 'boss';
  return 'meadow';
}
