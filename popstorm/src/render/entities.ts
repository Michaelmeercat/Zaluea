// Draws the simulation: instanced balloons and shots, pickups, cargo,
// bosses and the hero. Everything lives in the camera rig's local space.
import * as THREE from 'three';
import { BALLOONS } from '../content/balloons';
import { clamp, lerp } from '../core/math';
import type { BigBobbina } from '../sim/bosses';
import type { Balloon, BalloonKind, PowerUpId } from '../sim/types';
import type { SimWorld } from '../sim/world';
import { POD_OFFSET } from '../sim/weapons';
import {
  balloonGeometry,
  balloonMaterial,
  barnGeometry,
  buildHero,
  crownGeometry,
  duckGeometry,
  giftBoxGeometry,
  missileGeometry,
  parachuteGeometry,
  pupGeometry,
  quillGeometry,
  sheepGeometry,
  stringGeometry,
  zipperGeometry,
  type HeroModel,
} from './meshes';
import { FACE, makeFaceAtlas, makeGlowTexture, makePowerupTextures, makeToonRamp } from './textures';

const TILT = -0.95; // balloons lean back so their faces look up at the camera
/** The hero is drawn a bit larger than its hitbox, so it reads well on a phone. */
const HERO_SCALE = 1.3;
const GUMBALL_COLORS = [0xff3d8b, 0xa155ff, 0xff7a1a, 0x22c7ff];

function faceOf(kind: BalloonKind): number {
  switch (kind) {
    case 'nester':
    case 'lifter':
      return FACE.grumpy;
    case 'zipper':
      return FACE.zippy;
    case 'popper':
      return FACE.worried;
    case 'golden':
      return FACE.golden;
    case 'gift':
      return FACE.gift;
    case 'dummy':
      return FACE.target;
    default:
      return FACE.happy;
  }
}

class Inst {
  mesh: THREE.InstancedMesh;
  n = 0;
  face: THREE.InstancedBufferAttribute | null = null;
  constructor(geo: THREE.BufferGeometry, mat: THREE.Material, public cap: number, withFace = false, parent: THREE.Object3D) {
    if (withFace) {
      this.face = new THREE.InstancedBufferAttribute(new Float32Array(cap), 1);
      this.face.setUsage(THREE.DynamicDrawUsage);
      geo.setAttribute('aFace', this.face);
    }
    this.mesh = new THREE.InstancedMesh(geo, mat, cap);
    this.mesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    this.mesh.instanceColor = new THREE.InstancedBufferAttribute(new Float32Array(cap * 3), 3);
    this.mesh.instanceColor.setUsage(THREE.DynamicDrawUsage);
    this.mesh.frustumCulled = false;
    this.mesh.count = 0;
    parent.add(this.mesh);
  }
  begin(): void {
    this.n = 0;
  }
  add(m: THREE.Matrix4, c: THREE.Color, face = 0): boolean {
    if (this.n >= this.cap) return false;
    this.mesh.setMatrixAt(this.n, m);
    this.mesh.setColorAt(this.n, c);
    if (this.face) this.face.setX(this.n, face);
    this.n++;
    return true;
  }
  end(): void {
    this.mesh.count = this.n;
    this.mesh.instanceMatrix.needsUpdate = true;
    if (this.mesh.instanceColor) this.mesh.instanceColor.needsUpdate = true;
    if (this.face) this.face.needsUpdate = true;
  }
}

interface PickupView {
  g: THREE.Group;
  icon: THREE.Sprite;
  ring: THREE.Mesh;
}

export interface LoadoutView {
  podL: 'needle' | 'frost' | null;
  podR: 'needle' | 'frost' | null;
  backpack: boolean;
}

export class Entities {
  root = new THREE.Group();
  hero: HeroModel;
  heroPos = new THREE.Vector3();
  private balloons: Inst;
  private zippers: Inst;
  private shells: Inst;
  private ducks: Inst;
  private pups: Inst;
  private boxes: Inst;
  private strings: Inst;
  private quills: Inst;
  private missiles: Inst;
  private gumballs: Inst;
  private sheep: Inst;
  private chutes: Inst;
  private barns: THREE.Mesh[] = [];
  private rings: THREE.Mesh[] = [];
  private pickups: PickupView[] = [];
  private puTex: Record<PowerUpId, THREE.Texture>;
  private duke: THREE.Group;
  private dukeMat: THREE.MeshPhongMaterial;
  private bobbina: THREE.Group;
  private bobbinaMat: THREE.MeshPhongMaterial;
  private bobbinaBody: THREE.Mesh;
  private telegraph: THREE.Mesh;
  private frostCones: THREE.Mesh[] = [];
  private rails: { mesh: THREE.Mesh; t: number }[] = [];
  private reticle: THREE.Mesh;
  loadout: LoadoutView = { podL: null, podR: null, backpack: false };
  // temps
  private m = new THREE.Matrix4();
  private q = new THREE.Quaternion();
  private q2 = new THREE.Quaternion();
  private e = new THREE.Euler(0, 0, 0, 'YXZ');
  private p = new THREE.Vector3();
  private s = new THREE.Vector3();
  private v = new THREE.Vector3();
  private v2 = new THREE.Vector3();
  private c = new THREE.Color();
  private c2 = new THREE.Color();
  private zAxis = new THREE.Vector3(0, 0, 1);
  private white = new THREE.Color(0xffffff);
  private ice = new THREE.Color(0xbff0ff);
  atlas: THREE.Texture;
  glow: THREE.Texture;

  constructor() {
    this.atlas = makeFaceAtlas();
    this.glow = makeGlowTexture();
    const ramp = makeToonRamp();
    this.puTex = makePowerupTextures();
    const r = this.root;
    const balloonMat = balloonMaterial(this.atlas, { instanced: true });
    this.balloons = new Inst(balloonGeometry(), balloonMat, 460, true, r);
    this.zippers = new Inst(zipperGeometry(), balloonMat, 120, true, r);
    this.shells = new Inst(balloonGeometry(1, 20, 12), balloonMaterial(null, { instanced: true, transparent: true, opacity: 0.38, face: false, rim: 0.9 }), 220, false, r);
    this.shells.mesh.renderOrder = 5;
    const phongVC = new THREE.MeshPhongMaterial({ vertexColors: true, shininess: 60, specular: 0x555555 });
    this.ducks = new Inst(duckGeometry(), phongVC, 80, false, r);
    this.pups = new Inst(pupGeometry(), phongVC, 50, false, r);
    this.boxes = new Inst(giftBoxGeometry(), new THREE.MeshLambertMaterial({ vertexColors: true }), 24, false, r);
    this.strings = new Inst(stringGeometry(), new THREE.MeshLambertMaterial({ color: 0xffffff }), 700, false, r);
    const shotMat = new THREE.MeshBasicMaterial({ vertexColors: true });
    this.quills = new Inst(quillGeometry(), shotMat, 1100, false, r);
    this.missiles = new Inst(missileGeometry(), new THREE.MeshLambertMaterial({ vertexColors: true, emissive: 0x331100 }), 160, false, r);
    this.gumballs = new Inst(
      new THREE.SphereGeometry(1, 14, 10),
      new THREE.MeshPhongMaterial({ color: 0xffffff, shininess: 110, specular: 0xffffff, emissive: 0x220011 }),
      340,
      false,
      r,
    );
    this.sheep = new Inst(sheepGeometry(), phongVC, 40, false, r);
    this.chutes = new Inst(parachuteGeometry(), new THREE.MeshLambertMaterial({ vertexColors: true, side: THREE.DoubleSide }), 40, false, r);
    const barnGeo = barnGeometry();
    for (let i = 0; i < 2; i++) {
      const b = new THREE.Mesh(barnGeo, phongVC);
      b.visible = false;
      r.add(b);
      this.barns.push(b);
    }
    const ringGeo = new THREE.TorusGeometry(1, 0.13, 6, 56);
    for (let i = 0; i < 8; i++) {
      const ring = new THREE.Mesh(ringGeo, new THREE.MeshBasicMaterial({ color: 0xff4d8b, transparent: true, opacity: 0.9, depthWrite: false }));
      ring.rotation.x = Math.PI / 2;
      ring.visible = false;
      r.add(ring);
      this.rings.push(ring);
    }
    // pickups
    const bubbleGeo = new THREE.SphereGeometry(0.85, 18, 12);
    const ringPU = new THREE.RingGeometry(0.95, 1.12, 32);
    for (let i = 0; i < 10; i++) {
      const g = new THREE.Group();
      const bubble = new THREE.Mesh(
        bubbleGeo,
        new THREE.MeshPhongMaterial({ color: 0xffffff, transparent: true, opacity: 0.3, shininess: 120, specular: 0xffffff, depthWrite: false }),
      );
      const icon = new THREE.Sprite(new THREE.SpriteMaterial({ map: this.puTex.frenzy, depthWrite: false }));
      icon.scale.set(1.25, 1.25, 1);
      const ring = new THREE.Mesh(ringPU, new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.7, side: THREE.DoubleSide, depthWrite: false }));
      g.add(bubble, icon, ring);
      g.visible = false;
      r.add(g);
      this.pickups.push({ g, icon, ring });
    }
    // Duke Quackers
    this.dukeMat = new THREE.MeshPhongMaterial({ vertexColors: true, shininess: 70, specular: 0x666666, emissive: 0x000000 });
    this.duke = new THREE.Group();
    const dukeBody = new THREE.Mesh(duckGeometry(), this.dukeMat);
    const crownMat = new THREE.MeshPhongMaterial({ vertexColors: true, shininess: 100, specular: 0xffffff, emissive: 0x332200 });
    const crown = new THREE.Mesh(crownGeometry(), crownMat);
    crown.position.set(0, 1.35, 0.4);
    crown.scale.setScalar(0.8);
    const monocle = new THREE.Mesh(new THREE.TorusGeometry(0.17, 0.035, 6, 20), new THREE.MeshPhongMaterial({ color: 0xffd23f, shininess: 100 }));
    monocle.position.set(0.26, 0.95, 0.99);
    this.duke.add(dukeBody, crown, monocle);
    this.duke.visible = false;
    r.add(this.duke);
    // Big Bobbina
    this.bobbinaMat = balloonMaterial(this.atlas, { instanced: false, rim: 0.7 });
    (this.bobbinaMat as any).userData.uniforms.uFace.value = FACE.boss;
    this.bobbina = new THREE.Group();
    this.bobbinaBody = new THREE.Mesh(balloonGeometry(1, 36, 22), this.bobbinaMat);
    const crown2 = new THREE.Mesh(crownGeometry(), crownMat);
    crown2.position.set(0, 1.0, -0.2);
    crown2.rotation.x = -0.3;
    crown2.scale.setScalar(0.6);
    const bow = new THREE.Mesh(
      new THREE.TorusKnotGeometry(0.12, 0.06, 32, 6, 2, 3),
      new THREE.MeshPhongMaterial({ color: 0xff6fd8, shininess: 80 }),
    );
    bow.position.set(0, -1.15, 0);
    bow.scale.set(1.6, 0.8, 0.8);
    this.bobbina.add(this.bobbinaBody, crown2, bow);
    this.bobbina.visible = false;
    r.add(this.bobbina);
    // telegraph
    this.telegraph = new THREE.Mesh(
      new THREE.RingGeometry(0.75, 1, 48),
      new THREE.MeshBasicMaterial({ color: 0xff3355, transparent: true, opacity: 0.8, depthWrite: false, side: THREE.DoubleSide }),
    );
    this.telegraph.rotation.x = -Math.PI / 2;
    this.telegraph.visible = false;
    r.add(this.telegraph);
    // frost cones
    for (let i = 0; i < 2; i++) {
      const cone = new THREE.Mesh(
        new THREE.CircleGeometry(1, 20, Math.PI / 2 - 0.42, 0.84),
        new THREE.MeshBasicMaterial({ map: this.glow, color: 0x9fe8ff, transparent: true, opacity: 0.45, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide }),
      );
      cone.rotation.order = 'YXZ';
      cone.visible = false;
      r.add(cone);
      this.frostCones.push(cone);
    }
    // rails
    for (let i = 0; i < 4; i++) {
      const mesh = new THREE.Mesh(
        new THREE.PlaneGeometry(1, 1),
        new THREE.MeshBasicMaterial({ map: this.glow, color: 0x9ff3ff, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide }),
      );
      mesh.rotation.order = 'YXZ';
      mesh.visible = false;
      r.add(mesh);
      this.rails.push({ mesh, t: 0 });
    }
    this.reticle = new THREE.Mesh(
      new THREE.RingGeometry(0.85, 1.0, 4, 1),
      new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.55, depthWrite: false, side: THREE.DoubleSide }),
    );
    this.reticle.rotation.x = -Math.PI / 2;
    this.reticle.visible = false;
    r.add(this.reticle);
    // hero
    this.hero = buildHero(ramp, this.glow);
    r.add(this.hero.root);
  }

  setLoadout(l: LoadoutView): void {
    this.loadout = l;
    const pod = (g: THREE.Group, fam: 'needle' | 'frost' | null) => {
      g.visible = !!fam;
      for (const ch of g.children) ch.visible = !!fam && ch.name.startsWith(fam);
    };
    pod(this.hero.pods.left, l.podL);
    pod(this.hero.pods.right, l.podR);
    this.hero.backpack.visible = l.backpack;
  }

  addRail(x0: number, z0: number, x1: number, z1: number): void {
    const slot = this.rails.find((r) => r.t <= 0) ?? this.rails[0];
    slot.t = 0.28;
    const mesh = slot.mesh;
    const len = Math.hypot(x1 - x0, z1 - z0);
    mesh.position.set((x0 + x1) / 2, 0.3, (z0 + z1) / 2);
    mesh.rotation.set(-Math.PI / 2, 0, 0);
    mesh.rotation.y = Math.atan2(x1 - x0, z1 - z0);
    mesh.scale.set(0.9, len, 1);
    mesh.visible = true;
  }

  /** Update every mesh from the simulation. alpha blends the last two steps. */
  sync(w: SimWorld, alpha: number, time: number, dt: number, heroVisible: boolean): void {
    this.syncHero(w, alpha, time, dt, heroVisible);
    this.syncBalloons(w, alpha, time);
    this.syncShots(w, alpha);
    this.syncEnemy(w, alpha, time);
    this.syncPickups(w, alpha, time);
    this.syncBoss(w, alpha, time);
    this.syncWeaponsFx(w, alpha, time, dt);
  }

  private lp(a: number, b: number, t: number): number {
    return a + (b - a) * t;
  }

  private syncHero(w: SimWorld, a: number, time: number, dt: number, visible: boolean): void {
    const h = w.hero;
    const H = this.hero;
    const x = this.lp(h.px, h.x, a);
    const z = this.lp(h.pz, h.z, a);
    const bob = Math.sin(time * 3.2) * 0.12;
    H.root.visible = visible;
    H.root.position.set(x, 0.35 + bob, z);
    H.root.scale.setScalar(HERO_SCALE);
    this.heroPos.set(x, 0.6 + bob, z);
    const lean = clamp(h.vz * -0.02, -0.35, 0.35);
    H.body.rotation.set(-0.25 + lean, -h.aim * 0.45, h.tilt + Math.sin(time * 2.1) * 0.04, 'YXZ');
    H.blaster.rotation.y = -h.aim;
    H.blaster.position.set(Math.sin(h.aim) * 0.55, -0.1, -Math.cos(h.aim) * 0.55);
    const recoil = Math.max(0, 1 - w.weapons.quillFireT * 12);
    H.blaster.position.x -= Math.sin(h.aim) * recoil * 0.12;
    H.blaster.position.z += Math.cos(h.aim) * recoil * 0.12;
    const boost = h.dashT > 0 ? 2.2 : 1 + clamp(-h.vz * 0.05, 0, 0.6);
    for (let i = 0; i < H.flames.length; i++) {
      const f = H.flames[i];
      const fl = 0.75 + Math.sin(time * 40 + i * 2) * 0.15 + Math.random() * 0.15;
      f.scale.set(1, fl * boost, 1);
    }
    // blink while invulnerable after a hit
    const blink = h.iframes > 0 && h.hurtT < 1.4 && h.specialT <= 0 && Math.floor(time * 16) % 2 === 0;
    H.body.visible = !blink;
    H.bubble.visible = h.bubble;
    if (h.bubble) {
      const s = 1 + Math.sin(time * 4) * 0.04;
      H.bubble.scale.setScalar(s);
    }
    // pods aim on their own
    const pods = w.weapons.pods;
    for (const p of pods) {
      const g = p.side < 0 ? H.pods.left : H.pods.right;
      g.rotation.y = -p.aim;
      const kick = p.fam === 'needle' ? Math.max(0, 1 - p.fireT * 14) * 0.12 : 0;
      g.position.z = 0.15 + kick;
      g.position.y = Math.sin(time * 3 + p.side) * 0.08;
    }
    const bp = H.backpack;
    if (bp.visible) bp.position.y = Math.max(0, 1 - w.weapons.missileFireT * 4) * 0.15;
    void dt;
  }

  private balloonColor(b: Balloon, out: THREE.Color): THREE.Color {
    out.setHex(b.color);
    if (b.frozen > 0) out.lerp(this.ice, 0.65);
    else if (b.chill > 0) out.lerp(this.ice, b.chill * 0.5);
    if (b.flash > 0) out.lerp(this.white, 0.6);
    if (b.rise > 0) out.multiplyScalar(0.75 + 0.25 * (1 - b.rise / b.riseDur));
    return out;
  }

  private syncBalloons(w: SimWorld, a: number, time: number): void {
    this.balloons.begin();
    this.zippers.begin();
    this.shells.begin();
    this.ducks.begin();
    this.pups.begin();
    this.boxes.begin();
    this.strings.begin();
    this.sheep.begin();
    this.chutes.begin();
    const groupsKnots = new Map<number, number>();
    for (const b of w.balloons.items) {
      if (!b.alive) continue;
      const def = BALLOONS[b.kind];
      const x = this.lp(b.px, b.x, a);
      const z = this.lp(b.pz, b.z, a);
      const vx = b.x - b.px;
      const riseU = b.rise > 0 ? b.rise / b.riseDur : 0;
      const bob = Math.sin(time * 2 + b.id * 1.7) * 0.15;
      const y = b.y + bob;
      let scale = b.scale * (1 - riseU * 0.35);
      const wob = b.wob > 0.01 ? Math.sin(b.age * 38) * b.wob * 0.12 : 0;
      const roll = Math.sin(time * 1.3 + b.id * 0.7) * 0.1 - clamp(vx * 3, -0.4, 0.4);
      this.balloonColor(b, this.c);
      if (b.kind === 'duck' || b.kind === 'duckling') {
        const yaw = clamp(vx * 4, -0.5, 0.5);
        this.e.set(-0.55, yaw, roll * 0.6);
        this.q.setFromEuler(this.e);
        this.p.set(x, y, z);
        const sc = b.kind === 'duck' ? 1.25 : 0.62;
        this.s.set(sc * (1 + wob), sc * (1 - wob), sc * (1 + wob));
        this.m.compose(this.p, this.q, this.s);
        this.c.setHex(0xffffff);
        if (b.flash > 0) this.c.setRGB(1.6, 1.6, 1.6);
        if (b.frozen > 0) this.c.copy(this.ice);
        this.ducks.add(this.m, this.c);
        continue;
      }
      if (b.kind === 'pup') {
        this.e.set(-0.45, b.state === 1 ? b.heading : 0, roll * 0.5);
        this.q.setFromEuler(this.e);
        this.p.set(x, y + Math.abs(Math.sin(time * 9 + b.id)) * 0.25, z);
        const sc = 0.95;
        this.s.set(sc * (1 + wob), sc * (1 - wob), sc);
        this.m.compose(this.p, this.q, this.s);
        this.pups.add(this.m, this.c);
        continue;
      }
      // round balloons and zippers
      const isZip = b.kind === 'zipper';
      this.e.set(TILT, 0, roll + (isZip ? clamp(-Math.sin(b.heading) * 0.6, -0.6, 0.6) : 0));
      this.q.setFromEuler(this.e);
      this.p.set(x, y, z);
      if (isZip) scale *= 0.78;
      this.s.set(scale * (1 + wob), scale * (1 - wob), scale * (1 + wob));
      this.m.compose(this.p, this.q, this.s);
      if (isZip) this.zippers.add(this.m, this.c, faceOf(b.kind));
      else this.balloons.add(this.m, this.c, faceOf(b.kind));
      // outer shell for Nesters, ice shell for frozen balloons
      if (b.shell > 0 || b.frozen > 0) {
        const ss = scale * 1.32;
        this.s.set(ss, ss, ss);
        this.m.compose(this.p, this.q, this.s);
        if (b.frozen > 0) this.c2.setHex(0xd8f6ff);
        else {
          this.c2.setHex(b.color).lerp(this.white, 0.35);
          if (b.flash > 0) this.c2.lerp(this.white, 0.6);
        }
        this.shells.add(this.m, this.c2);
      }
      // knot position (local 0, -1.2, 0) after rotation
      this.v.set(0, (isZip ? -1.7 : -1.22) * scale, 0).applyQuaternion(this.q).add(this.p);
      if (b.kind === 'lifter') {
        const g = w.groups.get(b.group);
        if (g) {
          this.v2.set(g.x, g.cargo.y - 1.1 + (g.kind === 'barn' ? 0.6 : 0), g.z + 0.2);
          groupsKnots.set(b.group, (groupsKnots.get(b.group) ?? 0) + 1);
        } else this.v2.set(this.v.x, this.v.y - 1.2, this.v.z + 1);
      } else {
        const sway = Math.sin(time * 2.4 + b.id) * 0.15;
        this.v2.set(this.v.x + sway - vx * 2, this.v.y - 0.7 * scale, this.v.z + 1.15 * scale);
      }
      this.stringTo(this.v, this.v2);
      if (b.kind === 'gift') {
        this.e.set(-0.4, time * 0.8 + b.id, 0);
        this.q2.setFromEuler(this.e);
        this.s.set(1, 1, 1);
        this.m.compose(this.v2, this.q2, this.s);
        this.c2.setHex(0xffffff);
        this.boxes.add(this.m, this.c2);
      }
    }
    // cargo: sheep and barns
    let barnIdx = 0;
    for (const bn of this.barns) bn.visible = false;
    for (const c of w.cargo.items) {
      if (!c.alive) continue;
      const x = this.lp(c.px, c.x, a);
      const z = this.lp(c.pz, c.z, a);
      const swing = Math.sin(time * 2.2 + c.id) * 0.15;
      this.p.set(x, c.y - 1.9, z + 0.4);
      if (c.kind === 'barn') {
        const bn = this.barns[barnIdx++];
        if (bn) {
          bn.visible = true;
          bn.position.copy(this.p);
          bn.position.y -= 0.6;
          bn.rotation.set(-0.45, 0, swing * 0.5);
          bn.scale.setScalar(1.15);
        }
      } else {
        this.e.set(-0.5, Math.sin(time * 0.7 + c.id) * 0.4, swing);
        this.q.setFromEuler(this.e);
        this.s.set(1, 1, 1);
        this.m.compose(this.p, this.q, this.s);
        this.c.setHex(0xffffff);
        this.sheep.add(this.m, this.c);
      }
      if (c.falling > 0) {
        this.e.set(-0.35, 0, swing * 0.5);
        this.q.setFromEuler(this.e);
        this.v.set(this.p.x, this.p.y + (c.kind === 'barn' ? 2.6 : 1.7), this.p.z - 0.3);
        const open = Math.min(1, c.falling * 3);
        const cs = (c.kind === 'barn' ? 2.0 : 1.1) * open;
        this.s.set(cs, cs, cs);
        this.m.compose(this.v, this.q, this.s);
        this.c.setHex(0xffffff);
        this.chutes.add(this.m, this.c);
      }
    }
    this.balloons.end();
    this.zippers.end();
    this.shells.end();
    this.ducks.end();
    this.pups.end();
    this.boxes.end();
    this.strings.end();
    this.sheep.end();
    this.chutes.end();
  }

  private stringTo(from: THREE.Vector3, to: THREE.Vector3): void {
    this.v2.copy(to);
    const dir = this.p.copy(to).sub(from);
    const len = dir.length();
    if (len < 0.01) return;
    dir.divideScalar(len);
    this.q2.setFromUnitVectors(this.zAxis, dir);
    this.s.set(1, 1, len);
    this.m.compose(from, this.q2, this.s);
    this.c2.setHex(0xf4f0f8);
    this.strings.add(this.m, this.c2);
  }

  private syncShots(w: SimWorld, a: number): void {
    this.quills.begin();
    this.missiles.begin();
    for (const s of w.shots.items) {
      if (!s.alive) continue;
      const x = this.lp(s.px, s.x, a);
      const z = this.lp(s.pz, s.z, a);
      const yaw = -Math.atan2(s.vx, -s.vz);
      if (s.kind === 'missile') {
        this.e.set(0, yaw, 0);
        this.q.setFromEuler(this.e);
        this.p.set(x, 0.4, z);
        const sc = s.big ? 2.0 : s.r < 0.24 ? 0.75 : 1;
        this.s.set(sc, sc, sc);
        this.m.compose(this.p, this.q, this.s);
        this.c.setHex(0xffffff);
        this.missiles.add(this.m, this.c);
        continue;
      }
      let sc = 1;
      switch (s.kind) {
        case 'quill':
          this.c.setHex(0xffffff);
          sc = s.big ? 2.3 : 1;
          break;
        case 'storm':
          this.c.setHex(0xffd36b);
          sc = 1.2;
          break;
        case 'mini':
          this.c.setHex(0xffe9b8);
          sc = 0.7;
          break;
        case 'needle':
          this.c.setHex(0x7fe3ff);
          sc = 0.8;
          break;
        case 'shard':
          this.c.setHex(0xbff4ff);
          sc = 0.65;
          break;
      }
      // shrink away at the end of their reach instead of vanishing
      if (s.life < 0.09) sc *= 0.3 + (s.life / 0.09) * 0.7;
      this.e.set(0, yaw, 0);
      this.q.setFromEuler(this.e);
      this.p.set(x, 0.3, z);
      this.s.set(sc, sc, s.kind === 'needle' ? sc * 1.4 : sc);
      this.m.compose(this.p, this.q, this.s);
      this.quills.add(this.m, this.c);
    }
    this.quills.end();
    this.missiles.end();
  }

  private syncEnemy(w: SimWorld, a: number, time: number): void {
    this.gumballs.begin();
    let ri = 0;
    let k = 0;
    for (const e of w.eshots.items) {
      if (!e.alive) continue;
      const x = this.lp(e.px, e.x, a);
      const z = this.lp(e.pz, e.z, a);
      if (e.kind === 'ring') {
        const ring = this.rings[ri++];
        if (!ring) continue;
        ring.visible = true;
        ring.position.set(x, 0.2, z);
        ring.scale.set(e.r, e.r, 1 + Math.sin(time * 20) * 0.1);
        (ring.material as THREE.MeshBasicMaterial).opacity = clamp(e.life * 1.6, 0, 0.9);
        continue;
      }
      const pulse = 1 + Math.sin(time * 14 + k) * 0.08;
      const rr = (e.r + 0.08) * pulse;
      this.p.set(x, 0.3, z);
      this.q.identity();
      this.s.set(rr, rr, rr);
      this.m.compose(this.p, this.q, this.s);
      this.c.setHex(GUMBALL_COLORS[k % GUMBALL_COLORS.length]);
      this.gumballs.add(this.m, this.c);
      k++;
    }
    for (let i = ri; i < this.rings.length; i++) this.rings[i].visible = false;
    this.gumballs.end();
  }

  private syncPickups(w: SimWorld, a: number, time: number): void {
    let i = 0;
    for (const p of w.pickups.items) {
      if (!p.alive) continue;
      const v = this.pickups[i++];
      if (!v) break;
      v.g.visible = true;
      const x = this.lp(p.px, p.x, a);
      const z = this.lp(p.pz, p.z, a);
      const pop = Math.min(1, p.age * 4);
      v.g.position.set(x, 0.8 + Math.sin(time * 3 + i) * 0.2, z);
      v.g.scale.setScalar(pop * (1 + Math.sin(time * 6) * 0.05));
      const mat = v.icon.material as THREE.SpriteMaterial;
      if (mat.map !== this.puTex[p.kind]) {
        mat.map = this.puTex[p.kind];
        mat.needsUpdate = true;
      }
      v.ring.rotation.set(-Math.PI / 2 + 0.3, 0, time * 2);
      // blink before expiring
      v.g.visible = p.age < 11 || Math.floor(time * 10) % 2 === 0;
    }
    for (; i < this.pickups.length; i++) this.pickups[i].g.visible = false;
  }

  private syncBoss(w: SimWorld, a: number, time: number): void {
    const bs = w.boss;
    this.duke.visible = false;
    this.bobbina.visible = false;
    this.telegraph.visible = false;
    if (!bs) return;
    const x = this.lp(bs.px, bs.x, a) + (bs.shake > 0 ? (Math.random() - 0.5) * 0.3 * bs.shake : 0);
    const z = this.lp(bs.pz, bs.z, a);
    const deathScale = bs.defeated ? 1 + Math.min(0.35, bs.deathT * 0.25) : 1;
    const flash = bs.flash > 0 || (bs.invuln > 0 && Math.floor(time * 12) % 2 === 0) ? 1 : 0;
    if (bs.kind === 'duke') {
      const g = this.duke;
      g.visible = true;
      g.position.set(x, bs.y + Math.sin(time * 2) * 0.25, z);
      g.rotation.set(-0.5, 0, bs.tilt + Math.sin(time * 1.7) * 0.06, 'YXZ');
      g.scale.setScalar(2.3 * deathScale);
      this.dukeMat.emissive.setRGB(flash * 0.5 + bs.telegraph * 0.4, flash * 0.5, flash * 0.5);
    } else {
      const g = this.bobbina;
      g.visible = true;
      const bob = bs as BigBobbina;
      g.position.set(x, bs.y + Math.sin(time * 1.6) * 0.3, z);
      g.rotation.set(TILT * 0.85, 0, bs.tilt + Math.sin(time * 1.2) * 0.05, 'YXZ');
      g.scale.setScalar(bs.r * 1.08 * deathScale);
      this.bobbinaMat.color.setHex(bob.color);
      this.bobbinaMat.emissive.setRGB(flash * 0.45 + bs.telegraph * 0.3, flash * 0.45, flash * 0.45);
    }
    if (bs.telegraph > 0 && !bs.defeated) {
      const t = this.telegraph;
      t.visible = true;
      t.position.set(bs.tx, 0.15, bs.tz);
      const rr = (bs.kind === 'duke' ? 3 : bs.r + 1) * (1.2 - bs.telegraph * 0.2);
      t.scale.set(rr, rr, rr);
      (t.material as THREE.MeshBasicMaterial).opacity = 0.4 + Math.abs(Math.sin(time * 14)) * 0.5;
    }
  }

  private syncWeaponsFx(w: SimWorld, a: number, time: number, dt: number): void {
    // frost cones
    const pods = w.weapons.pods;
    let ci = 0;
    for (const p of pods) {
      if (!p.frost || !p.active || !this.hero.root.visible) continue;
      const cone = this.frostCones[ci++];
      if (!cone) break;
      const h = w.hero;
      cone.visible = true;
      const hx = this.lp(h.px, h.x, a);
      const hz = this.lp(h.pz, h.z, a);
      cone.position.set(hx + p.side * POD_OFFSET, 0.25, hz + 0.15);
      cone.rotation.set(-Math.PI / 2, -p.aim, 0);
      const r = p.range || p.frost.range;
      cone.scale.set(r, r, r);
      (cone.material as THREE.MeshBasicMaterial).opacity = 0.3 + Math.sin(time * 9) * 0.06;
    }
    for (; ci < this.frostCones.length; ci++) this.frostCones[ci].visible = false;
    // rails fade
    for (const r of this.rails) {
      if (r.t > 0) {
        r.t -= dt;
        r.mesh.visible = r.t > 0;
        (r.mesh.material as THREE.MeshBasicMaterial).opacity = clamp(r.t / 0.28, 0, 1);
        r.mesh.scale.x = 0.4 + (r.t / 0.28) * 0.8;
      }
    }
    // auto-aim reticle
    const t = w.aimTarget;
    const bs = w.boss;
    if (w.heroActive && this.hero.root.visible && w.control.aimMode === 'auto' && ((t && t.alive) || (w.aimBoss && bs))) {
      const rt = this.reticle;
      rt.visible = true;
      let x: number;
      let z: number;
      let r: number;
      if (w.aimBoss && bs) {
        x = this.lp(bs.px, bs.x, a);
        z = this.lp(bs.pz, bs.z, a);
        r = bs.r * 1.15;
      } else {
        x = this.lp(t!.px, t!.x, a);
        z = this.lp(t!.pz, t!.z, a);
        r = t!.r * 1.35;
      }
      rt.position.set(x, -0.3, z);
      rt.rotation.set(-Math.PI / 2, 0, time * 2);
      const pulse = 1 + Math.sin(time * 8) * 0.06;
      rt.scale.set(r * pulse, r * pulse, 1);
    } else this.reticle.visible = false;
    void lerp;
  }
}
