// The simulation world: hero, balloons, shots, collisions and the rules.
// Plain TypeScript with no rendering. It runs at a fixed 60 steps a second.
import { BALLOONS, DUCKLING_COLOR, GOLD_COLOR, LATEX_COLORS, POPPER_COLOR, SPLITTER_COLOR, SPLITTER_TIERS } from '../content/balloons';
import { Rng, approach, clamp, damp, easeInOutSine, lerp, segPointDist2, wrapAngle } from '../core/math';
import { Pool } from './pool';
import type { BossBase } from './bosses';
import type { Balloon, BalloonKind, Bounds, Cargo, DamageType, EnemyShot, EnemyShotKind, MoveType, Pickup, PowerUpId, Shot, ShotKind, SimEvent } from './types';
import { WeaponSystem } from './weapons';

export const COMBO_THRESHOLDS = [0, 15, 40, 80, 150, 250, 400, 600];
export const COMBO_TIME = 2.5;
export const HERO_R = 0.42;
export const MAX_BREEZE = 100;
export const DASH_CD = 1.1;
export const DASH_TIME = 0.16;
export const SPECIAL_TIME = 3;
export const POWERUP_TIME = { frenzy: 6, giant: 8, slowmo: 5, golden: 10 };
const CELL = 2.5;
const MAX_BR = 1.7; // largest balloon radius, for grid query padding
/** Quill reach as a share of the field's depth. */
export const REACH_K = 0.56;
const TIMED_POWERUPS: PowerUpId[] = ['frenzy', 'bubble', 'heart', 'popbomb', 'giant', 'slowmo', 'golden'];

function makeBalloon(): Balloon {
  return {
    id: 0, alive: false, kind: 'bobber', nx: 0, nz: 0, nvx: 0, nvz: 0, x: 0, z: 0, px: 0, pz: 0, r: 1, scale: 1,
    hp: 1, maxHp: 1, shell: 0, tier: 0, color: 0xffffff, age: 0, flash: 0, rise: 0, riseDur: 1, move: 'drift', t: 0,
    sx: 0, sz: 0, a: 0, b: 0, c: 0, d: 0, path: null, state: 0, stateT: 0, heading: 0, value: 1, breeze: 1,
    contact: false, flee: false, group: 0, slow: 0, chill: 0, frozen: 0, stamp: 0, wob: 0, hitDir: 0, powerup: null,
    missileLock: 0, counts: true, y: 0,
  };
}

function makeShot(): Shot {
  return {
    id: 0, alive: false, kind: 'quill', x: 0, z: 0, px: 0, pz: 0, vx: 0, vz: 0, r: 0.2, dmg: 1, pierce: 0, life: 1,
    maxLife: 1, dtype: 'sharp', hits: [], split: false, ignoreResist: false, crit: 0, critMul: 1, heavyMul: 1, target: -1,
    turn: 0, blast: 0, blastDmg: 0, splitOnHit: 0, freezeOnHit: false, big: false, tref: null, tboss: false, quiet: false,
  };
}

function makeEnemyShot(): EnemyShot {
  return { alive: false, kind: 'gumball', x: 0, z: 0, px: 0, pz: 0, vx: 0, vz: 0, r: 0.4, life: 1, grow: 0, age: 0 };
}

function makePickup(): Pickup {
  return { alive: false, kind: 'frenzy', x: 0, z: 0, px: 0, pz: 0, vx: 0, vz: 0, age: 0 };
}

function makeCargo(): Cargo {
  return { alive: false, id: 0, group: 0, kind: 'sheep', x: 0, z: 0, px: 0, pz: 0, falling: 0, lost: false, y: 0 };
}

function cr(p0: number, p1: number, p2: number, p3: number, t: number): number {
  const t2 = t * t;
  const t3 = t2 * t;
  return 0.5 * (2 * p1 + (-p0 + p2) * t + (2 * p0 - 5 * p1 + 4 * p2 - p3) * t2 + (-p0 + 3 * p1 - 3 * p2 + p3) * t3);
}

export interface Control {
  dragX: number; // world units to move, accumulated since the last step
  dragZ: number;
  ax: number; // keyboard / stick axis, -1..1
  az: number;
  dash: boolean;
  special: boolean;
  aimMode: 'auto' | 'point' | 'dir';
  aimX: number;
  aimZ: number;
}

export interface StageStats {
  total: number;
  popped: number;
  escaped: number;
  hits: number;
  goldens: number;
  pins: number;
  rescued: number;
  cargoTotal: number;
  cargoLost: number;
  breezeMin: number;
  maxCombo: number;
  confetti: number;
  bossStart: number;
  bossTime: number;
  time: number;
}

export function newStats(): StageStats {
  return {
    total: 0, popped: 0, escaped: 0, hits: 0, goldens: 0, pins: 0, rescued: 0, cargoTotal: 0, cargoLost: 0,
    breezeMin: MAX_BREEZE, maxCombo: 0, confetti: 0, bossStart: -1, bossTime: 0, time: 0,
  };
}

export interface SpawnOpts {
  move?: MoveType;
  nvx?: number;
  nvz?: number;
  a?: number;
  b?: number;
  c?: number;
  d?: number;
  path?: number[] | null;
  pathDur?: number;
  color?: number;
  tier?: number;
  powerup?: PowerUpId | null;
  rise?: number;
  group?: number;
  hp?: number;
  value?: number;
  counts?: boolean;
  state?: number;
  stateT?: number;
}

interface Blast {
  x: number;
  z: number;
  r: number;
  dmg: number;
  dtype: DamageType;
  delay: number;
  heavyMul: number;
  freeze: boolean;
  big: boolean;
}

export interface LifterGroup {
  id: number;
  x0: number;
  x: number;
  z: number;
  speed: number;
  sway: number;
  t: number;
  rise: number;
  cargo: Cargo;
  members: number;
  kind: 'sheep' | 'barn';
}

export class Hero {
  x = 0;
  z = 0;
  px = 0;
  pz = 0;
  tx = 0;
  tz = 0;
  vx = 0;
  vz = 0;
  hearts = 4;
  maxHearts = 4;
  iframes = 0;
  dashT = 0;
  dashCd = 0;
  dashDX = 0;
  dashDZ = -1;
  special = 0;
  specialT = 0;
  bubble = false;
  aim = 0; // 0 = straight ahead (-z), positive turns right (+x)
  tilt = 0;
  hurtT = 9;
  specialReadyShown = false;

  reset(x: number, z: number, hearts: number): void {
    this.x = this.px = this.tx = x;
    this.z = this.pz = this.tz = z;
    this.vx = this.vz = 0;
    this.hearts = this.maxHearts = hearts;
    this.iframes = 0;
    this.dashT = 0;
    this.dashCd = 0;
    this.special = 0;
    this.specialT = 0;
    this.bubble = false;
    this.aim = 0;
    this.tilt = 0;
    this.hurtT = 9;
  }
}

export class SimWorld {
  bounds: Bounds = { halfW: 8, zTop: -21, zBottom: 5, zMid: -8, halfD: 13, visHalfWTop: 12, visHalfWBottom: 8 };
  rng = new Rng(1);
  time = 0;
  balloons = new Pool<Balloon>(makeBalloon, 160, 420);
  shots = new Pool<Shot>(makeShot, 300, 1100);
  eshots = new Pool<EnemyShot>(makeEnemyShot, 64, 320);
  pickups = new Pool<Pickup>(makePickup, 8, 40);
  cargo = new Pool<Cargo>(makeCargo, 8, 48);
  groups = new Map<number, LifterGroup>();
  events: SimEvent[] = [];
  hero = new Hero();
  weapons: WeaponSystem;
  control: Control = { dragX: 0, dragZ: 0, ax: 0, az: 0, dash: false, special: false, aimMode: 'auto', aimX: 0, aimZ: 0 };
  boss: BossBase | null = null;
  breeze = MAX_BREEZE;
  breezeMul = 1;
  noFail = false;
  /** Tall (portrait) fields are deeper in world units: enemy shots and pod
   *  ranges scale with depth so the game feels the same in every orientation. */
  speedScale = 1;
  combo = 0;
  comboLevel = 0;
  comboT = 0;
  confetti = 0;
  pw = { frenzy: 0, giant: 0, slowmo: 0, golden: 0 };
  goldenGivesPin = false;
  stats: StageStats = newStats();
  failed: '' | 'hearts' | 'breeze' = '';
  heroActive = true; // false on the title screen (no damage, no rules)
  aimTarget: Balloon | null = null;
  aimBoss = false;
  private retargetT = 0;
  private blasts: Blast[] = [];
  private nextId = 1;
  private nextGroup = 1;
  // spatial grid
  private gx0 = 0;
  private gz0 = 0;
  private gcols = 1;
  private grows = 1;
  private cellCount = new Int32Array(1);
  private cellStart = new Int32Array(2);
  private cellItems = new Int32Array(512);
  cand: Balloon[] = [];

  constructor() {
    this.weapons = new WeaponSystem(this);
  }

  // ---------- coordinates ----------
  toX(nx: number): number {
    return nx * this.bounds.halfW;
  }
  toZ(nz: number): number {
    return this.bounds.zMid + nz * this.bounds.halfD;
  }
  toNX(x: number): number {
    return x / this.bounds.halfW;
  }
  toNZ(z: number): number {
    return (z - this.bounds.zMid) / this.bounds.halfD;
  }

  setBounds(b: Bounds): void {
    this.bounds = b;
    this.speedScale = clamp((b.zBottom - b.zTop) / 27, 0.85, 2.2);
    for (const o of this.balloons.items) {
      o.x = o.px = this.toX(o.nx);
      o.z = o.pz = this.toZ(o.nz);
    }
    const h = this.hero;
    h.tx = h.x = clamp(h.x, -b.halfW + 0.7, b.halfW - 0.7);
    h.tz = h.z = clamp(h.z, this.heroMinZ(), this.heroMaxZ());
  }

  heroMinZ(): number {
    return this.bounds.heroZMin ?? this.bounds.zTop + (this.bounds.zBottom - this.bounds.zTop) * 0.28;
  }
  heroMaxZ(): number {
    return this.bounds.heroZMax ?? this.bounds.zBottom - 1.1;
  }
  heroStartZ(): number {
    return this.bounds.heroZStart ?? this.bounds.zBottom - 4;
  }
  /** Depth of the playfield in world units. */
  depth(): number {
    return this.bounds.zBottom - this.bounds.zTop;
  }
  /** How far the Quill Blaster reaches: a bit over half the field, so balloons
   *  stay on screen for a while before they can be popped. */
  reach(): number {
    return this.depth() * REACH_K;
  }

  /** Clear everything for a new stage. */
  reset(seed: number, hearts: number): void {
    this.rng.seed(seed);
    this.time = 0;
    this.balloons.clear();
    this.shots.clear();
    this.eshots.clear();
    this.pickups.clear();
    this.cargo.clear();
    this.groups.clear();
    this.blasts.length = 0;
    this.events.length = 0;
    this.boss = null;
    this.breeze = MAX_BREEZE;
    this.breezeMul = 1;
    this.noFail = false;
    this.combo = 0;
    this.comboLevel = 0;
    this.comboT = 0;
    this.confetti = 0;
    this.pw.frenzy = this.pw.giant = this.pw.slowmo = this.pw.golden = 0;
    this.stats = newStats();
    this.failed = '';
    this.aimTarget = null;
    this.aimBoss = false;
    this.hero.reset(0, this.heroStartZ(), hearts);
    this.weapons.resetTimers();
    const c = this.control;
    c.dragX = c.dragZ = c.ax = c.az = 0;
    c.dash = c.special = false;
  }

  emit(e: SimEvent): void {
    if (this.events.length < 600) this.events.push(e);
  }

  label(text: string, x: number, z: number, color = '#ffffff'): void {
    this.emit({ type: 'label', text, x, z, color });
  }

  // ---------- spawning ----------
  spawnBalloon(kind: BalloonKind, nx: number, nz: number, o: SpawnOpts = {}): Balloon | null {
    const b = this.balloons.spawn();
    if (!b) return null;
    const def = BALLOONS[kind];
    b.id = this.nextId++;
    b.kind = kind;
    b.nx = b.sx = nx;
    b.nz = b.sz = nz;
    b.nvx = o.nvx ?? 0;
    b.nvz = o.nvz ?? 0;
    b.x = b.px = this.toX(nx);
    b.z = b.pz = this.toZ(nz);
    b.tier = o.tier ?? 0;
    b.r = def.r;
    b.scale = def.scale;
    b.hp = b.maxHp = o.hp ?? def.hp;
    b.breeze = def.breeze;
    b.value = o.value ?? def.value;
    if (kind === 'splitter') {
      const tier = clamp(b.tier, 0, 2);
      const st = SPLITTER_TIERS[tier];
      b.tier = tier;
      b.r = st.r;
      b.scale = st.scale;
      b.hp = b.maxHp = o.hp ?? st.hp;
      b.breeze = st.breeze;
    }
    b.shell = kind === 'nester' ? 1 : 0;
    b.color = o.color ?? this.defaultColor(kind);
    b.age = 0;
    b.flash = 0;
    b.rise = b.riseDur = o.rise ?? 0;
    b.move = o.move ?? 'drift';
    b.t = 0;
    b.a = o.a ?? 0;
    b.b = o.b ?? 0;
    b.c = o.c ?? 0;
    b.d = o.d ?? 0;
    b.path = o.path ?? null;
    b.state = o.state ?? 0;
    b.stateT = o.stateT ?? 0;
    b.heading = 0;
    b.contact = !!def.contact;
    b.flee = !!def.flee;
    b.group = o.group ?? 0;
    b.slow = 0;
    b.chill = 0;
    b.frozen = 0;
    b.stamp = 0;
    b.wob = 0;
    b.hitDir = 0;
    b.powerup = o.powerup ?? null;
    b.missileLock = 0;
    b.y = b.rise > 0 ? -9 : 0;
    b.counts = o.counts ?? !(kind === 'gift' || kind === 'golden' || kind === 'lifter' || kind === 'dummy');
    if (b.move === 'path' && b.path && b.path.length >= 4) {
      b.nx = b.sx = b.path[0];
      b.nz = b.sz = b.path[1];
      b.a = o.pathDur ?? 8;
      b.x = b.px = this.toX(b.nx);
      b.z = b.pz = this.toZ(b.nz);
    }
    if (b.counts) this.stats.total++;
    return b;
  }

  defaultColor(kind: BalloonKind): number {
    switch (kind) {
      case 'splitter':
        return SPLITTER_COLOR;
      case 'popper':
        return POPPER_COLOR;
      case 'golden':
        return GOLD_COLOR;
      case 'duckling':
      case 'duck':
        return DUCKLING_COLOR;
      case 'gift':
        return 0xff5c8a;
      case 'pup':
        return 0xff8fb8;
      case 'lifter':
        return this.rng.pick(LATEX_COLORS);
      case 'zipper':
        return this.rng.pick([0x4cc9f0, 0x3ddc97, 0x7b6cff]);
      case 'nester':
        return this.rng.pick([0xff4d6d, 0xff8c42, 0x7b6cff, 0x3ddc97]);
      case 'dummy':
        return 0xd9c7a3;
      default:
        return this.rng.pick(LATEX_COLORS);
    }
  }

  spawnShot(kind: ShotKind, x: number, z: number, vx: number, vz: number, life: number): Shot | null {
    const s = this.shots.spawn();
    if (!s) return null;
    s.id = this.nextId++;
    s.kind = kind;
    s.x = s.px = x;
    s.z = s.pz = z;
    s.vx = vx;
    s.vz = vz;
    s.r = 0.22;
    s.dmg = 1;
    s.pierce = 0;
    s.life = s.maxLife = life;
    s.dtype = 'sharp';
    s.hits.length = 0;
    s.split = false;
    s.ignoreResist = false;
    s.crit = 0;
    s.critMul = 1;
    s.heavyMul = 1;
    s.target = -1;
    s.turn = 0;
    s.blast = 0;
    s.blastDmg = 0;
    s.splitOnHit = 0;
    s.freezeOnHit = false;
    s.big = false;
    s.tref = null;
    s.tboss = false;
    s.quiet = false;
    return s;
  }

  spawnEnemyShot(kind: EnemyShotKind, x: number, z: number, vx: number, vz: number, r: number, life = 6, grow = 0): EnemyShot | null {
    const e = this.eshots.spawn();
    if (!e) return null;
    e.kind = kind;
    e.x = e.px = x;
    e.z = e.pz = z;
    e.vx = vx * this.speedScale;
    e.vz = vz * this.speedScale;
    e.r = r;
    e.life = life;
    // Rings grow at a fixed world speed: the field is narrow on a tall
    // screen, so a scaled ring could not be outrun there.
    e.grow = grow;
    e.age = 0;
    return e;
  }

  spawnPickup(kind: PowerUpId, x: number, z: number): void {
    const p = this.pickups.spawn();
    if (!p) return;
    p.kind = kind;
    p.x = p.px = x;
    p.z = p.pz = z;
    p.vx = this.rng.range(-1, 1);
    p.vz = -2.5;
    p.age = 0;
  }

  randomPowerup(): PowerUpId {
    const h = this.hero;
    const pool: PowerUpId[] = ['frenzy', 'frenzy', 'bubble', 'popbomb', 'giant', 'slowmo', 'golden'];
    if (h.hearts < h.maxHearts) pool.push('heart', 'heart');
    if (h.bubble) pool.splice(pool.indexOf('bubble'), 1);
    return this.rng.pick(pool);
  }

  /** Lifter balloons carrying a sheep (or the barn) rise from the islands and float away. */
  spawnLifterGroup(cargoKind: 'sheep' | 'barn', nx: number, nz: number, count: number, speed = 1.3): void {
    const c = this.cargo.spawn();
    if (!c) return;
    const id = this.nextGroup++;
    const x = this.toX(nx);
    const z = this.toZ(nz);
    c.id = id;
    c.group = id;
    c.kind = cargoKind;
    c.x = c.px = x;
    c.z = c.pz = z;
    c.falling = 0;
    c.lost = false;
    c.y = -9;
    const g: LifterGroup = { id, x0: x, x, z, speed, sway: cargoKind === 'barn' ? 0.6 : 1.1, t: this.rng.range(0, 6), rise: 1.4, cargo: c, members: 0, kind: cargoKind };
    this.groups.set(id, g);
    const big = cargoKind === 'barn';
    for (let i = 0; i < count; i++) {
      const ang = (i / count) * Math.PI * 2 + 0.3;
      const rad = big ? 1.9 + (i % 2) * 0.6 : count === 1 ? 0 : 0.75;
      const ox = Math.cos(ang) * rad;
      const oz = Math.sin(ang) * rad * 0.7 - (big ? 0.6 : 0.4);
      const b = this.spawnBalloon('lifter', this.toNX(x + ox), this.toNZ(z + oz), {
        move: 'group',
        group: id,
        a: ox,
        b: oz,
        c: this.rng.range(0, 6),
        rise: 1.4,
      });
      if (b) g.members++;
    }
    this.stats.cargoTotal++;
  }

  addBlast(x: number, z: number, r: number, dmg: number, delay = 0, dtype: DamageType = 'blast', heavyMul = 1, freeze = false, big = false): void {
    if (this.blasts.length > 120) return;
    this.blasts.push({ x, z, r, dmg, dtype, delay, heavyMul, freeze, big });
  }

  // ---------- main step ----------
  step(dt: number): void {
    this.time += dt;
    this.stats.time += dt;
    this.updateTimers(dt);
    if (this.heroActive) this.updateHero(dt);
    this.updateAim(dt);
    this.updateGroups(dt);
    this.updateBalloons(dt);
    this.buildGrid();
    this.weapons.update(dt);
    this.updateShots(dt);
    this.updateBlasts(dt);
    if (this.boss) {
      this.boss.update(this, dt);
      if (this.boss.gone) this.boss = null;
    }
    this.updateEnemyShots(dt);
    this.updatePickups(dt);
    this.updateCargo(dt);
    if (this.heroActive) this.heroContacts();
    this.balloons.compact();
    this.shots.compact();
    this.eshots.compact();
    this.pickups.compact();
    this.cargo.compact();
    if (this.breeze < this.stats.breezeMin) this.stats.breezeMin = this.breeze;
    if (!this.noFail && this.heroActive && !this.failed && this.breeze <= 0) {
      this.breeze = 0;
      this.failed = 'breeze';
    }
  }

  globalSlow(): number {
    return (this.pw.slowmo > 0 ? 0.4 : 1) * (this.weapons.whiteout ? 0.6 : 1);
  }

  private updateTimers(dt: number): void {
    const p = this.pw;
    if (p.frenzy > 0) p.frenzy = Math.max(0, p.frenzy - dt);
    if (p.giant > 0) p.giant = Math.max(0, p.giant - dt);
    if (p.slowmo > 0) p.slowmo = Math.max(0, p.slowmo - dt);
    if (p.golden > 0) p.golden = Math.max(0, p.golden - dt);
    if (this.combo > 0) {
      this.comboT -= dt;
      if (this.comboT <= 0) {
        this.combo = 0;
        if (this.comboLevel > 0) {
          this.comboLevel = 0;
          this.emit({ type: 'combo', level: 0 });
        }
      }
    }
  }

  private updateHero(dt: number): void {
    const h = this.hero;
    const c = this.control;
    const b = this.bounds;
    h.px = h.x;
    h.pz = h.z;
    h.hurtT += dt;
    if (h.iframes > 0) h.iframes -= dt;
    if (h.dashCd > 0) h.dashCd -= dt;
    if (h.specialT > 0) {
      h.specialT -= dt;
      if (h.specialT <= 0) h.specialT = 0;
    }
    const minX = -b.halfW + 0.7;
    const maxX = b.halfW - 0.7;
    const minZ = this.heroMinZ();
    const maxZ = this.heroMaxZ();
    h.tx = clamp(h.tx + c.dragX + c.ax * 15 * dt, minX, maxX);
    h.tz = clamp(h.tz + c.dragZ + c.az * 15 * dt, minZ, maxZ);
    c.dragX = 0;
    c.dragZ = 0;
    if (h.dashT > 0) {
      h.dashT -= dt;
      const sp = 5.2 / DASH_TIME;
      h.x = clamp(h.x + h.dashDX * sp * dt, minX, maxX);
      h.z = clamp(h.z + h.dashDZ * sp * dt, minZ, maxZ);
      h.tx = h.x;
      h.tz = h.z;
    } else {
      h.x = damp(h.x, h.tx, 26, dt);
      h.z = damp(h.z, h.tz, 26, dt);
    }
    h.vx = (h.x - h.px) / dt;
    h.vz = (h.z - h.pz) / dt;
    h.tilt = damp(h.tilt, clamp(-h.vx * 0.035, -0.6, 0.6), 10, dt);
    if (c.dash) {
      c.dash = false;
      if (h.dashCd <= 0) this.startDash();
    }
    if (c.special) {
      c.special = false;
      if (h.special >= 1 && h.specialT <= 0) this.startSpecial();
    }
  }

  private startDash(): void {
    const h = this.hero;
    const c = this.control;
    let dx = 0;
    let dz = 0;
    const sp = Math.hypot(h.vx, h.vz);
    if (Math.hypot(c.ax, c.az) > 0.2) {
      dx = c.ax;
      dz = c.az;
    } else if (sp > 1.5) {
      dx = h.vx;
      dz = h.vz;
    } else {
      dz = -1;
    }
    const l = Math.hypot(dx, dz) || 1;
    h.dashDX = dx / l;
    h.dashDZ = dz / l;
    h.dashT = DASH_TIME;
    h.dashCd = DASH_CD;
    h.iframes = Math.max(h.iframes, 0.34);
    this.emit({ type: 'dash', x: h.x, z: h.z });
  }

  private startSpecial(): void {
    const h = this.hero;
    h.special = 0;
    h.specialT = SPECIAL_TIME;
    h.iframes = Math.max(h.iframes, SPECIAL_TIME + 0.3);
    h.specialReadyShown = false;
    for (const e of this.eshots.items) {
      if (!e.alive) continue;
      e.alive = false;
      this.emit({ type: 'shatter', x: e.x, z: e.z });
    }
    this.emit({ type: 'special', x: h.x, z: h.z });
  }

  addSpecial(v: number): void {
    const h = this.hero;
    if (h.specialT > 0) return;
    h.special = Math.min(1, h.special + v);
  }

  // ---------- aiming ----------
  private updateAim(dt: number): void {
    const h = this.hero;
    const c = this.control;
    let want = 0;
    if (c.aimMode === 'point') {
      want = Math.atan2(c.aimX - h.x, -(c.aimZ - h.z));
      this.aimTarget = null;
      this.aimBoss = false;
    } else if (c.aimMode === 'dir') {
      want = Math.atan2(c.aimX, -c.aimZ);
      this.aimTarget = null;
      this.aimBoss = false;
    } else {
      this.retargetT -= dt;
      const t = this.aimTarget;
      const valid = this.aimBoss ? !!this.boss && this.boss.hittable() : !!t && t.alive && t.rise <= 0;
      if (this.retargetT <= 0 || !valid) {
        this.retargetT = 0.12;
        this.pickTarget();
      }
      const speed = this.weapons.quillSpeed();
      if (this.aimBoss && this.boss) {
        const bs = this.boss;
        const d = Math.hypot(bs.x - h.x, bs.z - h.z);
        const tt = d / speed;
        const lx = bs.x + ((bs.x - bs.px) / dt) * tt * 0.6;
        const lz = bs.z + ((bs.z - bs.pz) / dt) * tt * 0.6;
        want = Math.atan2(lx - h.x, -(lz - h.z));
      } else if (this.aimTarget) {
        const b = this.aimTarget;
        const d = Math.hypot(b.x - h.x, b.z - h.z);
        const tt = d / speed;
        const lx = b.x + ((b.x - b.px) / dt) * tt;
        const lz = b.z + ((b.z - b.pz) / dt) * tt;
        want = Math.atan2(lx - h.x, -(lz - h.z));
      } else {
        want = 0;
      }
      want = clamp(want, -1.35, 1.35);
    }
    const diff = wrapAngle(want - h.aim);
    const maxStep = 13 * dt;
    h.aim += clamp(diff, -maxStep, maxStep);
  }

  private pickTarget(): void {
    const h = this.hero;
    const cosLim = Math.cos(1.22); // about 70 degrees each side of straight ahead
    let best: Balloon | null = null;
    let bestScore = Infinity;
    const cur = this.aimTarget;
    for (const b of this.balloons.items) {
      if (!b.alive || b.rise > 0 || b.kind === 'dummy') continue;
      const dx = b.x - h.x;
      const dz = b.z - h.z;
      const d = Math.hypot(dx, dz);
      if (d > this.reach() * 1.08) continue;
      if (d > 2.2 && -dz / d < cosLim) continue;
      if (b.z < this.bounds.zTop - 1.5) continue;
      let score = d * 0.55 - this.toNZ(b.z) * 7;
      if (b.contact) score -= 5;
      if (b.kind === 'gift' || b.kind === 'golden') score -= 6;
      if (b.kind === 'lifter') score -= 3;
      if (b === cur) score -= 2.5; // stickiness
      if (score < bestScore) {
        bestScore = score;
        best = b;
      }
    }
    this.aimTarget = best;
    this.aimBoss = false;
    const bs = this.boss;
    if (bs && bs.hittable()) {
      const dx = bs.x - h.x;
      const dz = bs.z - h.z;
      const d = Math.hypot(dx, dz);
      if (d < this.reach() * 1.08 + bs.r && (d < 3 || -dz / d >= cosLim - 0.1)) {
        const score = d * 0.55 - this.toNZ(bs.z) * 7 + 3.5;
        if (!best || score < bestScore) {
          this.aimTarget = null;
          this.aimBoss = true;
        }
      }
    }
  }

  /** Best target for a pod or missile: nearest within range, any direction. */
  findTarget(x: number, z: number, range: number, mode: 'near' | 'tough' = 'near', avoidLocked = false): Balloon | null {
    let best: Balloon | null = null;
    let bestScore = Infinity;
    const r2 = range * range;
    for (const b of this.balloons.items) {
      if (!b.alive || b.rise > 0 || b.kind === 'dummy') continue;
      if (b.z < this.bounds.zTop - 1) continue;
      const d2 = (b.x - x) * (b.x - x) + (b.z - z) * (b.z - z);
      if (d2 > r2) continue;
      let score = mode === 'tough' ? -(b.hp + b.shell) * 100 + Math.sqrt(d2) : Math.sqrt(d2) - this.toNZ(b.z) * 3;
      if (avoidLocked) score += b.missileLock * 8;
      if (score < bestScore) {
        bestScore = score;
        best = b;
      }
    }
    return best;
  }

  // ---------- balloons ----------
  private updateGroups(dt: number): void {
    const gs = this.globalSlow();
    for (const g of this.groups.values()) {
      if (g.rise > 0) {
        g.rise -= dt;
        g.cargo.y = -9 * Math.max(0, g.rise / 1.4) ** 2;
        continue;
      }
      g.cargo.y = 0;
      g.t += dt * gs;
      g.z -= g.speed * dt * gs;
      g.x = g.x0 + Math.sin(g.t * 0.7) * g.sway;
      const c = g.cargo;
      c.px = c.x;
      c.pz = c.z;
      c.x = g.x;
      c.z = g.z;
      if (g.z < this.bounds.zTop - 3.5) {
        // carried away
        for (const b of this.balloons.items) if (b.alive && b.group === g.id) b.alive = false;
        c.lost = true;
        c.alive = false;
        this.groups.delete(g.id);
        this.stats.cargoLost++;
        if (this.heroActive && !this.noFail) this.breeze = Math.max(0, this.breeze - (g.kind === 'barn' ? 15 : 4) * this.breezeMul);
        this.emit({ type: 'cargoLost' });
      }
    }
  }

  private balloonSlow(b: Balloon, gs: number): number {
    if (b.frozen > 0) return 0;
    let f = gs * (1 - 0.55 * b.chill);
    if (b.slow > 0) f *= 0.55;
    return f;
  }

  private updateBalloons(dt: number): void {
    const gs = this.globalSlow();
    const h = this.hero;
    const bd = this.bounds;
    for (const b of this.balloons.items) {
      if (!b.alive) continue;
      b.px = b.x;
      b.pz = b.z;
      b.age += dt;
      if (b.flash > 0) b.flash -= dt;
      if (b.wob > 0.001) b.wob *= Math.exp(-7 * dt);
      if (b.slow > 0) b.slow -= dt;
      if (b.frozen > 0) {
        b.frozen -= dt;
        if (b.frozen <= 0) {
          b.frozen = 0;
          b.chill = 0.4;
        }
      } else if (b.chill > 0) {
        b.chill = Math.max(0, b.chill - 0.3 * dt);
      }
      if (b.rise > 0) {
        b.rise -= dt;
        const u = Math.max(0, b.rise / b.riseDur);
        b.y = -9 * u * u;
        if (b.move !== 'group') {
          b.x = this.toX(b.nx);
          b.z = this.toZ(b.nz);
          continue;
        }
      } else {
        b.y = 0;
      }
      const mdt = dt * this.balloonSlow(b, gs);
      b.t += mdt;
      switch (b.move) {
        case 'drift':
          b.nx = b.sx + b.nvx * b.t + b.a * Math.sin(b.t * b.b + b.c);
          b.nz = b.sz + b.nvz * b.t;
          break;
        case 'path':
          this.movePath(b);
          break;
        case 'zip':
          this.moveZip(b, mdt);
          break;
        case 'hover':
          this.moveHover(b, mdt);
          break;
        case 'flee':
          b.nx = b.sx + b.nvx * b.t;
          b.nz = b.sz + b.nvz * b.t + b.a * Math.sin(b.t * b.b + b.c);
          break;
        case 'chase':
          this.moveChase(b, mdt, dt);
          break;
        case 'free':
          b.nx += b.nvx * mdt;
          b.nz += b.nvz * mdt;
          b.nvx *= Math.exp(-1.8 * mdt);
          b.nvz = approach(b.nvz, b.a, 0.9 * mdt);
          break;
        case 'ring': {
          b.c += b.b * mdt;
          b.a += b.d * mdt;
          let cx = this.toX(b.sx);
          let cz = this.toZ(b.sz);
          if (b.state === 1 && this.boss) {
            cx = this.boss.x;
            cz = this.boss.z;
          }
          b.x = cx + Math.cos(b.c) * b.a;
          b.z = cz + Math.sin(b.c) * b.a * 0.85;
          b.nx = this.toNX(b.x);
          b.nz = this.toNZ(b.z);
          break;
        }
        case 'group': {
          const g = this.groups.get(b.group);
          if (g) {
            b.x = g.x + b.a + Math.sin(b.age * 1.4 + b.c) * 0.12;
            b.z = g.z + b.b + Math.cos(b.age * 1.1 + b.c) * 0.08;
            b.nx = this.toNX(b.x);
            b.nz = this.toNZ(b.z);
          } else {
            // the cargo is gone: float away up the screen
            b.move = 'free';
            b.nvx = 0;
            b.nvz = -0.25;
            b.a = -0.25;
          }
          break;
        }
        case 'still':
        default:
          break;
      }
      if (b.move !== 'ring' && b.move !== 'group' && b.move !== 'chase') {
        b.x = this.toX(b.nx);
        b.z = this.toZ(b.nz);
      }
      // leaving the playfield
      if (b.flee || b.move === 'ring') {
        if (b.age > 1.5 && (b.nx < -1.45 || b.nx > 1.45 || b.nz > 1.3 || b.nz < -1.7)) b.alive = false;
      } else if (b.kind === 'lifter') {
        if (b.nz < -2.2) b.alive = false;
      } else if (b.z > bd.zBottom + b.r + 0.4 || b.nx < -1.8 || b.nx > 1.8) {
        this.escape(b);
      } else if (b.nz < -3.5) {
        b.alive = false;
      }
    }
    void h;
  }

  private movePath(b: Balloon): void {
    const p = b.path!;
    const n = p.length / 2;
    const dur = b.a;
    const u = (b.t / dur) * (n - 1);
    if (u >= n - 1) {
      // continue in the direction of the last segment
      const seg = dur / (n - 1);
      const vx = (p[(n - 1) * 2] - p[(n - 2) * 2]) / seg;
      const vz = (p[(n - 1) * 2 + 1] - p[(n - 2) * 2 + 1]) / seg;
      b.move = 'drift';
      b.sx = p[(n - 1) * 2];
      b.sz = p[(n - 1) * 2 + 1];
      b.nvx = vx;
      b.nvz = Math.max(vz, 0.08);
      b.a = 0;
      b.t = 0;
      b.nx = b.sx;
      b.nz = b.sz;
      return;
    }
    const i = Math.floor(u);
    const f = u - i;
    const i0 = Math.max(0, i - 1);
    const i2 = Math.min(n - 1, i + 1);
    const i3 = Math.min(n - 1, i + 2);
    b.nx = cr(p[i0 * 2], p[i * 2], p[i2 * 2], p[i3 * 2], f);
    b.nz = cr(p[i0 * 2 + 1], p[i * 2 + 1], p[i2 * 2 + 1], p[i3 * 2 + 1], f);
  }

  private moveZip(b: Balloon, mdt: number): void {
    // a/b: anchor, c/d: dash target, state 0 = pause, 1 = dash
    if (b.state === 0) {
      b.stateT -= mdt;
      b.nz += 0.02 * mdt;
      b.nx = b.a + Math.sin(b.t * 11) * 0.006;
      if (b.stateT <= 0) {
        b.state = 1;
        b.stateT = 0.42;
        b.a = b.nx;
        b.b = b.nz;
        const side = b.nx > 0 ? -1 : 1;
        b.c = clamp(b.nx + side * this.rng.range(0.4, 0.85), -0.88, 0.88);
        b.d = b.nz < -0.95 ? -0.8 : b.nz + this.rng.range(0.13, 0.24);
      }
    } else {
      b.stateT -= mdt;
      const u = 1 - Math.max(0, b.stateT) / 0.42;
      const e = easeInOutSine(u);
      b.nx = lerp(b.a, b.c, e);
      b.nz = lerp(b.b, b.d, e);
      b.heading = Math.atan2(b.c - b.a, b.d - b.b);
      if (b.stateT <= 0) {
        b.state = 0;
        b.stateT = this.rng.range(0.35, 0.75);
        b.a = b.nx;
        b.b = b.nz;
      }
    }
  }

  private moveHover(b: Balloon, mdt: number): void {
    // a: hold time, b: sway amplitude, c/d: hover point
    if (b.state === 0) {
      const dx = b.c - b.nx;
      const dz = b.d - b.nz;
      const d = Math.hypot(dx, dz);
      const step = 0.32 * mdt;
      if (d <= step) {
        b.nx = b.c;
        b.nz = b.d;
        b.state = 1;
        b.stateT = b.a;
      } else {
        b.nx += (dx / d) * step;
        b.nz += (dz / d) * step;
      }
      return;
    }
    b.b = approach(b.b, 0.22, 0.12 * mdt);
    b.nx = b.c + Math.sin(b.t * 0.9) * b.b;
    if (b.state === 1) {
      b.nz = b.d + Math.sin(b.t * 1.7) * 0.025;
      b.stateT -= mdt;
      if (b.stateT <= 0) b.state = 2;
    } else {
      b.d += (b.nvz || 0.1) * mdt;
      b.nz = b.d;
    }
  }

  private moveChase(b: Balloon, mdt: number, dt: number): void {
    // a: chase time, d: z where the chase starts
    const h = this.hero;
    if (b.state === 0) {
      b.nz += 0.3 * mdt;
      b.nx = b.sx + Math.sin(b.t * 2.2) * 0.05;
      b.x = this.toX(b.nx);
      b.z = this.toZ(b.nz);
      if (b.nz >= b.d) {
        b.state = 1;
        b.stateT = b.a;
      }
      return;
    }
    if (b.state === 1 && this.heroActive) {
      const dx = h.x - b.x;
      const dz = h.z - b.z;
      const d = Math.hypot(dx, dz) || 1;
      const sp = 3.1 * (mdt / dt || 0);
      b.x += (dx / d) * sp * dt + Math.sin(b.t * 5) * 0.02;
      b.z += (dz / d) * sp * dt;
      b.heading = Math.atan2(dx, dz);
      b.stateT -= mdt;
      if (b.stateT <= 0) b.state = 2;
    } else {
      b.z += 2.6 * mdt;
      b.x += Math.sin(b.t * 2) * 0.01;
    }
    b.nx = this.toNX(b.x);
    b.nz = this.toNZ(b.z);
  }

  private escape(b: Balloon): void {
    b.alive = false;
    if (!this.heroActive) return;
    this.stats.escaped++;
    const drain = b.breeze * this.breezeMul;
    if (!this.noFail && drain > 0) {
      this.breeze = Math.max(0, this.breeze - drain);
      this.emit({ type: 'escape', x: b.x, kind: b.kind, drain });
    }
  }

  // ---------- damage ----------
  /** Damage a balloon. Returns true if it popped. */
  damage(b: Balloon, dmg: number, dtype: DamageType, src?: Shot | null, quiet = false): boolean {
    if (!b.alive || b.rise > 0) return false;
    const def = BALLOONS[b.kind];
    if (b.kind === 'dummy') {
      b.flash = 0.09;
      b.wob = 1;
      return false;
    }
    let m = 1;
    const ignore = !!src && src.ignoreResist;
    const res = def.resist?.[dtype];
    if (res !== undefined && !ignore) m *= res;
    if (def.heavy && src) m *= src.heavyMul;
    if (b.frozen > 0 && this.weapons.frozenBonus) m *= 1.5;
    let crit = false;
    if (src && src.crit > 0 && this.rng.next() < src.crit) {
      m *= src.critMul;
      crit = true;
    }
    let d = dmg * m;
    if (!quiet) {
      b.flash = 0.09;
      b.wob = Math.min(1.4, b.wob + 0.8);
    }
    if (b.shell > 0) {
      const absorbed = Math.min(b.shell, d);
      b.shell -= absorbed;
      d -= absorbed;
      if (b.shell <= 0.0001) {
        b.shell = 0;
        b.r *= 0.74;
        this.emit({ type: 'shell', x: b.x, z: b.z, size: b.scale });
      }
    }
    if (d > 0) b.hp -= d;
    if (b.hp <= 0.0001) {
      this.pop(b);
      return true;
    }
    if (!quiet) this.emit({ type: 'hitBalloon', x: b.x, z: b.z, resisted: m < 0.99, crit });
    if (src && src.freezeOnHit) this.freeze(b);
    return false;
  }

  freeze(b: Balloon): void {
    if (!b.alive || b.frozen > 0 || def(b).heavy) return;
    b.frozen = 2.2;
    b.chill = 1;
    this.emit({ type: 'freeze', x: b.x, z: b.z });
  }

  pop(b: Balloon): void {
    if (!b.alive) return;
    b.alive = false;
    const defn = BALLOONS[b.kind];
    if (b.counts) this.stats.popped++;
    // combo
    this.combo++;
    this.comboT = COMBO_TIME;
    let lvl = this.comboLevel;
    while (lvl < COMBO_THRESHOLDS.length - 1 && this.combo >= COMBO_THRESHOLDS[lvl + 1]) lvl++;
    if (lvl !== this.comboLevel) {
      this.comboLevel = lvl;
      this.emit({ type: 'combo', level: lvl });
    }
    if (this.combo > this.stats.maxCombo) this.stats.maxCombo = this.combo;
    const mult = (lvl + 1) * (this.pw.golden > 0 ? 2 : 1);
    const value = b.value * mult;
    if (this.heroActive) {
      this.confetti += value;
      this.stats.confetti += value;
      if (!this.noFail) this.breeze = Math.min(MAX_BREEZE, this.breeze + 0.15);
      this.addSpecial(0.02 + 0.004 * Math.min(b.value, 25));
    }
    this.emit({ type: 'pop', x: b.x, z: b.z, color: b.color, size: b.scale, kind: b.kind, combo: lvl, value });
    // kind-specific
    switch (b.kind) {
      case 'splitter':
        if (b.tier > 0) {
          for (let i = 0; i < 2; i++) {
            const s = i === 0 ? -1 : 1;
            this.spawnBalloon('splitter', b.nx + s * 0.03, b.nz, {
              tier: b.tier - 1,
              move: 'free',
              nvx: s * this.rng.range(0.32, 0.45),
              nvz: this.rng.range(-0.25, -0.1),
              a: 0.13,
              color: b.color,
            });
          }
        }
        break;
      case 'popper':
        this.addBlast(b.x, b.z, 2.9, 2, 0.1, 'blast', 1, false, false);
        break;
      case 'gift':
        this.spawnPickup(b.powerup ?? this.randomPowerup(), b.x, b.z);
        break;
      case 'golden': {
        this.stats.goldens++;
        let pin = false;
        if (this.goldenGivesPin && this.stats.pins === 0 && this.heroActive) {
          pin = true;
          this.stats.pins++;
        }
        this.emit({ type: 'golden', x: b.x, z: b.z, pin });
        break;
      }
      case 'duck':
        for (let i = 0; i < 3; i++) {
          this.spawnBalloon('duckling', b.nx + (i - 1) * 0.05, b.nz, {
            move: 'free',
            nvx: (i - 1) * 0.4 + this.rng.range(-0.05, 0.05),
            nvz: this.rng.range(-0.3, -0.15),
            a: 0.2,
          });
        }
        break;
      case 'lifter': {
        const g = this.groups.get(b.group);
        if (g) {
          g.members--;
          if (g.members <= 0) this.releaseCargo(g);
        }
        break;
      }
      default:
        break;
    }
    if (b.frozen > 0 && this.weapons.shatter) this.weapons.shatterShards(b);
    void defn;
  }

  private releaseCargo(g: LifterGroup): void {
    const c = g.cargo;
    c.falling = 0.0001;
    this.groups.delete(g.id);
  }

  private updateCargo(dt: number): void {
    for (const c of this.cargo.items) {
      if (!c.alive) continue;
      if (c.falling > 0) {
        c.px = c.x;
        c.pz = c.z;
        c.falling += dt;
        c.z += 1.6 * dt;
        c.y = -c.falling * 1.8;
        if (c.falling > 1.3) {
          c.alive = false;
          this.stats.rescued++;
          const v = c.kind === 'barn' ? 120 : 10;
          const mult = this.pw.golden > 0 ? 2 : 1;
          if (this.heroActive) {
            this.confetti += v * mult;
            this.stats.confetti += v * mult;
            this.breeze = Math.min(MAX_BREEZE, this.breeze + (c.kind === 'barn' ? 10 : 2));
          }
          this.emit({ type: 'rescue', x: c.x, z: c.z });
          this.label(c.kind === 'barn' ? 'BARN SAVED! +' + v * mult : 'SAVED! +' + v * mult, c.x, c.z, '#b8ff8a');
        }
      }
    }
  }

  private updateShots(dt: number): void {
    const bd = this.bounds;
    const gs = this.globalSlow();
    for (const s of this.shots.items) {
      if (!s.alive) continue;
      s.px = s.x;
      s.pz = s.z;
      s.life -= dt;
      if (s.life <= 0) {
        if (s.blast > 0) this.missileBlast(s);
        s.alive = false;
        continue;
      }
      if (s.turn > 0) this.steer(s, dt);
      s.x += s.vx * dt;
      s.z += s.vz * dt;
      if (s.x < -bd.halfW - 5 || s.x > bd.halfW + 5 || s.z < bd.zTop - 7 || s.z > bd.zBottom + 5) {
        s.alive = false;
        continue;
      }
      this.collideShot(s);
    }
    void gs;
  }

  private steer(s: Shot, dt: number): void {
    let tx = 0;
    let tz = 0;
    let has = false;
    if (s.tboss && this.boss && this.boss.hittable()) {
      tx = this.boss.x;
      tz = this.boss.z;
      has = true;
    } else if (s.tref && s.tref.alive && s.tref.rise <= 0) {
      tx = s.tref.x;
      tz = s.tref.z;
      has = true;
    } else {
      if (s.tref) s.tref.missileLock = Math.max(0, s.tref.missileLock - 1);
      s.tref = null;
      s.tboss = false;
      const t = this.findTarget(s.x, s.z, 22 * this.speedScale, 'near', true);
      if (t) {
        s.tref = t;
        t.missileLock++;
      } else if (this.boss && this.boss.hittable()) {
        s.tboss = true;
      }
    }
    const sp = Math.hypot(s.vx, s.vz);
    const nsp = Math.min((s.kind === 'missile' ? 26 : 30) * this.speedScale, sp + 22 * this.speedScale * dt);
    let ang = Math.atan2(s.vx, s.vz);
    if (has) {
      const want = Math.atan2(tx - s.x, tz - s.z);
      const diff = wrapAngle(want - ang);
      const step = s.turn * dt;
      ang += clamp(diff, -step, step);
    }
    s.vx = Math.sin(ang) * nsp;
    s.vz = Math.cos(ang) * nsp;
  }

  private collideShot(s: Shot): void {
    const pad = s.r + MAX_BR;
    const x0 = Math.min(s.px, s.x) - pad;
    const x1 = Math.max(s.px, s.x) + pad;
    const z0 = Math.min(s.pz, s.z) - pad;
    const z1 = Math.max(s.pz, s.z) + pad;
    const n = this.queryRect(x0, z0, x1, z1);
    const cand = this.cand;
    for (let k = 0; k < n; k++) {
      const b = cand[k];
      if (!b.alive || b.rise > 0) continue;
      if (s.hits.length && s.hits.includes(b.id)) continue;
      const rr = b.r + s.r;
      if (segPointDist2(s.px, s.pz, s.x, s.z, b.x, b.z) > rr * rr) continue;
      s.hits.push(b.id);
      if (s.blast > 0) {
        this.missileBlast(s);
        s.alive = false;
        return;
      }
      b.hitDir = Math.atan2(s.vx, s.vz);
      const popped = this.damage(b, s.dmg, s.dtype, s);
      if (popped && s.split) this.weapons.rainSplit(s, b);
      if (--s.pierce < 0) {
        s.alive = false;
        return;
      }
    }
    const bs = this.boss;
    if (bs && bs.hittable()) {
      const rr = bs.r + s.r;
      if (segPointDist2(s.px, s.pz, s.x, s.z, bs.x, bs.z) <= rr * rr) {
        if (s.blast > 0) {
          this.missileBlast(s);
        } else {
          bs.damage(this, s.dmg * s.heavyMul * (s.crit > 0 && this.rng.next() < s.crit ? s.critMul : 1), s.dtype, s.ignoreResist);
          this.emit({ type: 'hitBalloon', x: s.x, z: s.z, resisted: false, crit: false });
        }
        s.alive = false;
      }
    }
  }

  private missileBlast(s: Shot): void {
    this.addBlast(s.x, s.z, s.blast, s.blastDmg, 0, 'blast', s.heavyMul, false, s.big);
    if (s.splitOnHit > 0) this.weapons.clusterSplit(s);
  }

  private updateBlasts(dt: number): void {
    if (!this.blasts.length) return;
    const list = this.blasts;
    this.blasts = [];
    for (const bl of list) {
      bl.delay -= dt;
      if (bl.delay > 0) this.blasts.push(bl);
      else this.detonate(bl);
    }
  }

  private blastSrc: Shot = makeShot();

  private detonate(bl: Blast): void {
    this.emit({ type: 'explosion', x: bl.x, z: bl.z, r: bl.r });
    const n = this.queryRect(bl.x - bl.r - MAX_BR, bl.z - bl.r - MAX_BR, bl.x + bl.r + MAX_BR, bl.z + bl.r + MAX_BR);
    const src = this.blastSrc;
    src.heavyMul = bl.heavyMul;
    src.ignoreResist = false;
    src.crit = 0;
    src.freezeOnHit = bl.freeze;
    for (let k = 0; k < n; k++) {
      const b = this.cand[k];
      if (!b.alive || b.rise > 0) continue;
      const rr = bl.r + b.r * 0.6;
      const dx = b.x - bl.x;
      const dz = b.z - bl.z;
      if (dx * dx + dz * dz > rr * rr) continue;
      b.hitDir = Math.atan2(dx, dz);
      this.damage(b, bl.dmg, bl.dtype, src);
    }
    const bs = this.boss;
    if (bs && bs.hittable()) {
      const rr = bl.r + bs.r;
      const dx = bs.x - bl.x;
      const dz = bs.z - bl.z;
      if (dx * dx + dz * dz <= rr * rr) bs.damage(this, bl.dmg * bl.heavyMul, bl.dtype, false);
    }
  }

  /** Damage everything inside a circle right now (Pop Bomb, Pop Nuke, boss slams). */
  blastNow(x: number, z: number, r: number, dmg: number, heavyMul = 1): void {
    this.detonate({ x, z, r, dmg, dtype: 'blast', delay: 0, heavyMul, freeze: false, big: true });
  }

  /** Damage every balloon touching a line (Hyper Rail). */
  railHit(x0: number, z0: number, x1: number, z1: number, width: number, dmg: number, src: Shot): void {
    const n = this.queryRect(Math.min(x0, x1) - width - MAX_BR, Math.min(z0, z1) - width - MAX_BR, Math.max(x0, x1) + width + MAX_BR, Math.max(z0, z1) + width + MAX_BR);
    for (let k = 0; k < n; k++) {
      const b = this.cand[k];
      if (!b.alive || b.rise > 0) continue;
      const rr = b.r + width;
      if (segPointDist2(x0, z0, x1, z1, b.x, b.z) <= rr * rr) this.damage(b, dmg, 'sharp', src);
    }
    const bs = this.boss;
    if (bs && bs.hittable()) {
      const rr = bs.r + width;
      if (segPointDist2(x0, z0, x1, z1, bs.x, bs.z) <= rr * rr) bs.damage(this, dmg * src.heavyMul, 'sharp', true);
    }
    this.emit({ type: 'rail', x0, z0, x1, z1 });
  }

  /** Apply frost-cone chill and damage to balloons in a cone. */
  coneEffect(x: number, z: number, ang: number, range: number, half: number, chillRate: number, dps: number, dt: number, freezeSolid: boolean): void {
    const n = this.queryRect(x - range - MAX_BR, z - range - MAX_BR, x + range + MAX_BR, z + range + MAX_BR);
    const dirx = Math.sin(ang);
    const dirz = -Math.cos(ang);
    const cosH = Math.cos(half);
    for (let k = 0; k < n; k++) {
      const b = this.cand[k];
      if (!b.alive || b.rise > 0) continue;
      const dx = b.x - x;
      const dz = b.z - z;
      const d = Math.hypot(dx, dz);
      if (d > range + b.r) continue;
      if (d > 1 && (dx * dirx + dz * dirz) / d < cosH) continue;
      if (b.frozen <= 0) {
        b.chill = Math.min(1, b.chill + chillRate * dt);
        if (freezeSolid && b.chill >= 1) this.freeze(b);
      }
      this.damage(b, dps * dt, 'frost', null, true);
    }
    const bs = this.boss;
    if (bs && bs.hittable()) {
      const dx = bs.x - x;
      const dz = bs.z - z;
      const d = Math.hypot(dx, dz);
      if (d < range + bs.r && (d < 1 || (dx * dirx + dz * dirz) / d >= cosH - 0.15)) bs.damage(this, dps * dt, 'frost', false, true);
    }
  }

  // ---------- enemy shots, pickups, contact ----------
  private updateEnemyShots(dt: number): void {
    const gs = this.globalSlow();
    const h = this.hero;
    const bd = this.bounds;
    const iceWind = this.weapons.iceWind;
    for (const e of this.eshots.items) {
      if (!e.alive) continue;
      e.px = e.x;
      e.pz = e.z;
      e.age += dt;
      let sf = gs;
      if (iceWind && (e.x - h.x) ** 2 + (e.z - h.z) ** 2 < 36) sf *= 0.5;
      e.x += e.vx * dt * sf;
      e.z += e.vz * dt * sf;
      if (e.grow) e.r += e.grow * dt * sf;
      e.life -= dt;
      if (e.life <= 0 || e.x < -bd.halfW - 8 || e.x > bd.halfW + 8 || e.z > bd.zBottom + 6 || e.z < bd.zTop - 10) {
        e.alive = false;
        continue;
      }
      if (!this.heroActive) continue;
      const dx = h.x - e.x;
      const dz = h.z - e.z;
      const d = Math.hypot(dx, dz);
      if (e.kind === 'ring') {
        if (e.age > 0.25 && Math.abs(d - e.r) < 0.32 + HERO_R) this.hurtHero();
      } else if (d < e.r + HERO_R) {
        if (this.hurtHero()) e.alive = false;
      }
    }
  }

  private updatePickups(dt: number): void {
    const h = this.hero;
    for (const p of this.pickups.items) {
      if (!p.alive) continue;
      p.px = p.x;
      p.pz = p.z;
      p.age += dt;
      const dx = h.x - p.x;
      const dz = h.z - p.z;
      const d = Math.hypot(dx, dz);
      if (this.heroActive && d < 5) {
        const pull = 22 * (1 - d / 5) + 6;
        p.vx = damp(p.vx, (dx / (d || 1)) * pull, 6, dt);
        p.vz = damp(p.vz, (dz / (d || 1)) * pull, 6, dt);
      } else {
        p.vx = damp(p.vx, Math.sin(p.age * 1.7) * 0.8, 2, dt);
        p.vz = damp(p.vz, 2.2, 1.5, dt);
      }
      p.x += p.vx * dt;
      p.z += p.vz * dt;
      if (this.heroActive && d < 1.35) {
        p.alive = false;
        this.applyPowerup(p.kind, p.x, p.z);
        continue;
      }
      if (p.z > this.bounds.zBottom + 1.5 || p.age > 14) p.alive = false;
    }
  }

  applyPowerup(kind: PowerUpId, x: number, z: number): void {
    const h = this.hero;
    switch (kind) {
      case 'frenzy':
        this.pw.frenzy = POWERUP_TIME.frenzy;
        break;
      case 'giant':
        this.pw.giant = POWERUP_TIME.giant;
        break;
      case 'slowmo':
        this.pw.slowmo = POWERUP_TIME.slowmo;
        break;
      case 'golden':
        this.pw.golden = POWERUP_TIME.golden;
        break;
      case 'bubble':
        h.bubble = true;
        break;
      case 'heart':
        if (h.hearts < h.maxHearts) h.hearts++;
        else {
          this.confetti += 50;
          this.stats.confetti += 50;
          this.label('+50', h.x, h.z - 1, '#ffe17a');
        }
        break;
      case 'popbomb':
        this.blastNow(h.x, h.z - 3, 12, 8, 2);
        break;
    }
    this.emit({ type: 'powerup', kind, x, z });
  }

  private heroContacts(): void {
    const h = this.hero;
    for (const b of this.balloons.items) {
      if (!b.alive || !b.contact || b.rise > 0) continue;
      const rr = b.r * 0.8 + HERO_R;
      const dx = b.x - h.x;
      const dz = b.z - h.z;
      if (dx * dx + dz * dz > rr * rr) continue;
      if (this.hurtHero() && b.kind !== 'duck') this.damage(b, 99, 'sharp');
    }
    const bs = this.boss;
    if (bs && bs.contact && !bs.defeated && !bs.entering) {
      const rr = bs.r * 0.82 + HERO_R;
      const dx = bs.x - h.x;
      const dz = bs.z - h.z;
      if (dx * dx + dz * dz < rr * rr) this.hurtHero();
    }
  }

  /** Returns true if the hit landed (or was absorbed by the bubble). */
  hurtHero(): boolean {
    const h = this.hero;
    if (!this.heroActive || h.iframes > 0 || h.dashT > 0 || h.specialT > 0) return false;
    if (h.bubble) {
      h.bubble = false;
      h.iframes = 1.0;
      this.emit({ type: 'heroHit', x: h.x, z: h.z, shield: true });
      return true;
    }
    h.hurtT = 0;
    this.stats.hits++;
    h.iframes = 1.3;
    if (this.noFail) h.hearts = Math.max(1, h.hearts - 1);
    else h.hearts--;
    // lose two combo levels
    const lvl = Math.max(0, this.comboLevel - 2);
    this.combo = COMBO_THRESHOLDS[lvl];
    if (lvl !== this.comboLevel) {
      this.comboLevel = lvl;
      this.emit({ type: 'combo', level: lvl });
    }
    this.weapons.bristle();
    this.emit({ type: 'heroHit', x: h.x, z: h.z, shield: false });
    if (h.hearts <= 0 && !this.noFail && !this.failed) {
      h.hearts = 0;
      this.failed = 'hearts';
    }
    return true;
  }

  // ---------- spatial grid ----------
  private buildGrid(): void {
    const bd = this.bounds;
    this.gx0 = -bd.halfW - 8;
    this.gz0 = bd.zTop - 12;
    const cols = Math.max(1, Math.ceil((bd.halfW * 2 + 16) / CELL));
    const rows = Math.max(1, Math.ceil((bd.zBottom - bd.zTop + 20) / CELL));
    this.gcols = cols;
    this.grows = rows;
    const nc = cols * rows;
    if (this.cellCount.length < nc) {
      this.cellCount = new Int32Array(nc);
      this.cellStart = new Int32Array(nc + 1);
    }
    const count = this.cellCount;
    count.fill(0, 0, nc);
    const items = this.balloons.items;
    const n = items.length;
    if (this.cellItems.length < n) this.cellItems = new Int32Array(n * 2);
    for (let i = 0; i < n; i++) {
      const b = items[i];
      b.stamp = -1;
      if (!b.alive) continue;
      const cx = clamp(Math.floor((b.x - this.gx0) / CELL), 0, cols - 1);
      const cz = clamp(Math.floor((b.z - this.gz0) / CELL), 0, rows - 1);
      const c = cz * cols + cx;
      b.stamp = c;
      count[c]++;
    }
    const start = this.cellStart;
    start[0] = 0;
    for (let c = 0; c < nc; c++) start[c + 1] = start[c] + count[c];
    for (let c = 0; c < nc; c++) count[c] = start[c];
    for (let i = 0; i < n; i++) {
      const c = items[i].stamp;
      if (c >= 0) this.cellItems[count[c]++] = i;
    }
  }

  /** Fill this.cand with balloons whose cell overlaps the rectangle. Returns the count. */
  queryRect(x0: number, z0: number, x1: number, z1: number): number {
    const cols = this.gcols;
    const rows = this.grows;
    const cx0 = clamp(Math.floor((x0 - this.gx0) / CELL), 0, cols - 1);
    const cx1 = clamp(Math.floor((x1 - this.gx0) / CELL), 0, cols - 1);
    const cz0 = clamp(Math.floor((z0 - this.gz0) / CELL), 0, rows - 1);
    const cz1 = clamp(Math.floor((z1 - this.gz0) / CELL), 0, rows - 1);
    const items = this.balloons.items;
    const start = this.cellStart;
    const cand = this.cand;
    let n = 0;
    for (let cz = cz0; cz <= cz1; cz++) {
      for (let cx = cx0; cx <= cx1; cx++) {
        const c = cz * cols + cx;
        for (let k = start[c], e = start[c + 1]; k < e; k++) {
          const b = items[this.cellItems[k]];
          if (b) cand[n++] = b;
        }
      }
    }
    return n;
  }

  /** Balloons still in play that the stage must wait for. */
  activeEnemies(): number {
    let n = 0;
    for (const b of this.balloons.items) if (b.alive && !b.flee && b.kind !== 'dummy') n++;
    return n + this.groups.size;
  }

  timedPowerups(): PowerUpId[] {
    return TIMED_POWERUPS;
  }
}

function def(b: Balloon) {
  return BALLOONS[b.kind];
}
