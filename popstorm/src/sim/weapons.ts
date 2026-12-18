// Weapons: the main Quill Blaster, wing pods, the backpack, the Special and
// Bristle Back. Stats come from the upgrade nodes the player owns.
import type { FamilyId, NodeId } from '../content/gear';
import type { GearSave, Loadout } from '../core/save';
import { TAU } from '../core/math';
import type { Balloon, Shot } from './types';
import type { SimWorld } from './world';

type Nodes = Partial<Record<NodeId, boolean>>;

/** Sideways distance from the hero to each wing pod. */
export const POD_OFFSET = 1.2;

/** The upgrades in use: T1, T2 and only the chosen path (both can be owned). */
export function activeNodes(g: GearSave | undefined): Nodes {
  const out: Nodes = {};
  if (!g) return out;
  const n = g.nodes;
  if (n.t1) out.t1 = true;
  if (n.t2) out.t2 = true;
  if (g.path === 'A') {
    if (n.a3) out.a3 = true;
    if (n.a4) out.a4 = true;
    if (n.a5) out.a5 = true;
  } else {
    if (n.b3) out.b3 = true;
    if (n.b4) out.b4 = true;
    if (n.b5) out.b5 = true;
  }
  return out;
}

export interface QuillStats {
  interval: number;
  count: number;
  spread: number;
  speed: number;
  dmg: number;
  pierce: number;
  life: number;
  split: boolean;
  ignoreResist: boolean;
  railEvery: number;
}

export function quillStats(n: Nodes): QuillStats {
  let rate = 5.2;
  let count = 1;
  let spread = 0;
  let speed = 30;
  let dmg = 1;
  let pierce = 0;
  if (n.t1) rate *= 1.25;
  if (n.t2) pierce += 1;
  if (n.a3) {
    count = 3;
    spread = 0.2;
  }
  if (n.a4) {
    count = 5;
    spread = 0.17;
    rate *= 1.15;
  }
  if (n.b3) {
    speed *= 2;
    pierce += 3;
  }
  if (n.b4) dmg *= 2;
  return {
    interval: 1 / rate,
    count,
    spread,
    speed,
    dmg,
    pierce,
    life: 31 / speed,
    split: !!n.a5,
    ignoreResist: !!n.b4,
    railEvery: n.b5 ? 6 : 0,
  };
}

export interface NeedleStats {
  interval: number;
  twin: boolean;
  spinUp: boolean;
  storm: boolean;
  dmg: number;
  pierce: number;
  crit: number;
  critMul: number;
  heavyMul: number;
  tough: boolean;
  /** Range as a share of the Quill's reach. */
  reachK: number;
  speed: number;
}

export function needleStats(n: Nodes): NeedleStats {
  let rate = 2.5;
  if (n.t1) rate *= 1.3;
  if (n.a5) rate = 30;
  return {
    interval: 1 / rate,
    twin: !!n.a3,
    spinUp: !!n.a4 && !n.a5,
    storm: !!n.a5,
    dmg: n.b3 ? 3 : 1,
    pierce: n.t2 ? 1 : 0,
    crit: n.b4 ? 0.25 : 0,
    critMul: 3,
    heavyMul: n.b5 ? 10 : 1,
    tough: !!n.b3,
    reachK: n.b3 ? 1 : 0.75,
    speed: n.b3 ? 44 : 34,
  };
}

export interface FrostStats {
  range: number;
  half: number;
  chill: number;
  dps: number;
  freezeSolid: boolean;
  shatter: boolean;
  absZero: boolean;
  aura: boolean;
  iceWind: boolean;
  whiteout: boolean;
}

export function frostStats(n: Nodes): FrostStats {
  return {
    range: n.t1 ? 8.5 : 6.5,
    half: 0.42,
    chill: n.t2 ? 1.7 : 0.85,
    dps: 0.8,
    freezeSolid: !!n.a3,
    shatter: !!n.a4,
    absZero: !!n.a5,
    aura: !!n.b3,
    iceWind: !!n.b4,
    whiteout: !!n.b5,
  };
}

export interface MissileStats {
  interval: number;
  count: number;
  mini: boolean;
  cluster: boolean;
  big: boolean;
  blast: number;
  blastDmg: number;
  heavyMul: number;
  nuke: boolean;
}

export function missileStats(n: Nodes): MissileStats {
  const s: MissileStats = { interval: 4, count: 2, mini: false, cluster: false, big: false, blast: 2.2, blastDmg: 2, heavyMul: 1, nuke: false };
  if (n.t1) s.count += 1;
  if (n.t2) s.interval = 3;
  if (n.a3) {
    s.count *= 2;
    s.mini = true;
    s.blast = 1.6;
    s.blastDmg = 1.6;
  }
  if (n.a4) s.cluster = true;
  if (n.a5) s.count = 24;
  if (n.b3) {
    s.count = 1;
    s.big = true;
    s.blast = 3.8;
    s.blastDmg = 7;
    s.heavyMul = 1.5;
  }
  if (n.b4) {
    s.blast *= 1.5;
    s.blastDmg *= 1.5;
  }
  if (n.b5) s.nuke = true;
  return s;
}

export interface PodState {
  side: -1 | 1;
  fam: 'needle' | 'frost';
  needle: NeedleStats | null;
  frost: FrostStats | null;
  t: number;
  spin: number;
  aim: number;
  active: boolean;
  fireT: number; // time since the pod last fired (for recoil)
  range: number; // current frost cone length (scaled to the field)
}

export class WeaponSystem {
  quill: QuillStats = quillStats({});
  pods: PodState[] = [];
  missile: MissileStats | null = null;
  firing = true;
  quillT = 0;
  shotCount = 0;
  missileT = 2;
  nukeT = 15;
  stormT = 0;
  stormAng = 0;
  frozenBonus = false;
  shatter = false;
  absZero = false;
  iceWind = false;
  whiteout = false;
  aura = false;
  quillFireT = 0;
  missileFireT = 9;

  constructor(private w: SimWorld) {}

  /** Quill speed in world units, scaled so shots cross the field in the same
   *  time on tall and wide screens. */
  quillSpeed(): number {
    return this.quill.speed * this.w.speedScale;
  }

  configure(loadout: Loadout, gear: Partial<Record<FamilyId, GearSave>>): void {
    this.quill = quillStats(activeNodes(gear.quill));
    this.pods = [];
    const addPod = (fam: FamilyId | null, side: -1 | 1) => {
      if (!fam || !gear[fam]?.owned) return;
      if (fam !== 'needle' && fam !== 'frost') return;
      const nodes = activeNodes(gear[fam]);
      this.pods.push({
        side,
        fam,
        needle: fam === 'needle' ? needleStats(nodes) : null,
        frost: fam === 'frost' ? frostStats(nodes) : null,
        t: 0,
        spin: 0,
        aim: 0,
        active: false,
        fireT: 9,
        range: 0,
      });
    };
    addPod(loadout.podL, -1);
    if (loadout.podR !== loadout.podL) addPod(loadout.podR, 1);
    this.missile = loadout.backpack === 'missile' && gear.missile?.owned ? missileStats(activeNodes(gear.missile)) : null;
    const fr = this.pods.find((p) => p.frost)?.frost ?? null;
    this.frozenBonus = !!fr?.freezeSolid;
    this.shatter = !!fr?.shatter;
    this.absZero = !!fr?.absZero;
    this.aura = !!fr?.aura;
    this.iceWind = !!fr?.iceWind;
    this.whiteout = !!fr?.whiteout;
  }

  resetTimers(): void {
    this.quillT = 0.3;
    this.shotCount = 0;
    this.missileT = 2.5;
    this.nukeT = 15;
    this.stormT = 0;
    for (const p of this.pods) {
      p.t = 0;
      p.spin = 0;
      p.active = false;
    }
  }

  podPos(p: PodState): [number, number] {
    const h = this.w.hero;
    return [h.x + p.side * POD_OFFSET, h.z + 0.15];
  }

  update(dt: number): void {
    const w = this.w;
    const h = w.hero;
    this.quillFireT += dt;
    this.missileFireT += dt;
    if (!this.firing || !w.heroActive) {
      for (const p of this.pods) p.active = false;
      return;
    }
    const rateMul = w.pw.frenzy > 0 ? 2 : 1;
    // main weapon
    this.quillT -= dt * rateMul;
    if (this.quillT < -this.quill.interval) this.quillT = 0;
    while (this.quillT <= 0) {
      this.quillT += this.quill.interval;
      this.fireQuill();
    }
    // pods
    for (const p of this.pods) {
      p.fireT += dt;
      if (p.needle) this.updateNeedle(p, p.needle, dt, rateMul);
      else if (p.frost) this.updateFrost(p, p.frost, dt);
    }
    // backpack
    const m = this.missile;
    if (m) {
      this.missileT -= dt * rateMul;
      if (this.missileT <= 0) {
        if (this.anyTarget()) {
          this.missileT = m.interval;
          this.fireSalvo(m);
        } else this.missileT = 0.2;
      }
      if (m.nuke) {
        this.nukeT -= dt;
        if (this.nukeT <= 0 && this.anyTarget()) {
          this.nukeT = 15;
          const b = w.bounds;
          w.blastNow(0, b.zMid, Math.max(b.halfW, b.halfD) * 1.6, 10, 3);
          w.label('POP NUKE!', h.x, h.z - 3, '#ffb36b');
        }
      }
    }
    // special: Quill Storm
    if (h.specialT > 0) {
      this.stormT -= dt;
      while (this.stormT <= 0) {
        this.stormT += 1 / 44;
        for (let k = 0; k < 2; k++) {
          const a = this.stormAng + k * Math.PI;
          const ss = 22 * w.speedScale;
          const s = w.spawnShot('storm', h.x + Math.sin(a) * 0.8, h.z - Math.cos(a) * 0.8, Math.sin(a) * ss, -Math.cos(a) * ss, 1.25);
          if (s) {
            s.dmg = 2 * this.quill.dmg;
            s.pierce = 2;
            s.r = 0.3;
          }
        }
        this.stormAng += 0.31;
      }
    }
  }

  private anyTarget(): boolean {
    const w = this.w;
    if (w.boss && w.boss.hittable()) return true;
    for (const b of w.balloons.items) if (b.alive && b.rise <= 0 && b.kind !== 'dummy' && b.z > w.bounds.zTop - 1) return true;
    return false;
  }

  private fireQuill(): void {
    const w = this.w;
    const h = w.hero;
    const q = this.quill;
    const giant = w.pw.giant > 0;
    const spd = this.quillSpeed();
    const life = w.reach() / spd;
    this.shotCount++;
    this.quillFireT = 0;
    const n = q.count;
    for (let i = 0; i < n; i++) {
      const a = h.aim + (i - (n - 1) / 2) * q.spread;
      const sx = Math.sin(a);
      const sz = -Math.cos(a);
      const s = w.spawnShot('quill', h.x + sx * 0.9, h.z + sz * 0.9, sx * spd, sz * spd, life);
      if (!s) break;
      s.dmg = q.dmg * (giant ? 2 : 1);
      s.pierce = q.pierce + (giant ? 1 : 0);
      s.r = giant ? 0.55 : 0.24;
      s.big = giant;
      s.split = q.split;
      s.ignoreResist = q.ignoreResist;
    }
    if (q.railEvery > 0 && this.shotCount % q.railEvery === 0) {
      const len = w.depth() * 1.3;
      const sx = Math.sin(h.aim);
      const sz = -Math.cos(h.aim);
      const src = this.railSrc;
      src.ignoreResist = true;
      src.heavyMul = 1;
      src.crit = 0;
      src.freezeOnHit = false;
      w.railHit(h.x + sx * 0.8, h.z + sz * 0.8, h.x + sx * len, h.z + sz * len, 0.45, 4 * q.dmg, src);
    }
    w.emit({ type: 'shoot', kind: 'quill' });
  }

  private railSrc: Shot = {
    id: 0, alive: false, kind: 'quill', x: 0, z: 0, px: 0, pz: 0, vx: 0, vz: 0, r: 0.4, dmg: 4, pierce: 99, life: 1, maxLife: 1,
    dtype: 'sharp', hits: [], split: false, ignoreResist: true, crit: 0, critMul: 1, heavyMul: 1, target: -1, turn: 0, blast: 0,
    blastDmg: 0, splitOnHit: 0, freezeOnHit: false, big: false, tref: null, tboss: false, quiet: false,
  };

  private updateNeedle(p: PodState, st: NeedleStats, dt: number, rateMul: number): void {
    const w = this.w;
    const [px, pz] = this.podPos(p);
    const range = w.reach() * st.reachK;
    const nsp = st.speed * w.speedScale;
    const t = w.findTarget(px, pz, range, st.tough ? 'tough' : 'near');
    let tx = 0;
    let tz = 0;
    let vx = 0;
    let vz = 0;
    if (t) {
      tx = t.x;
      tz = t.z;
      vx = (t.x - t.px) * 60;
      vz = (t.z - t.pz) * 60;
    } else if (w.boss && w.boss.hittable() && Math.hypot(w.boss.x - px, w.boss.z - pz) < range + w.boss.r) {
      tx = w.boss.x;
      tz = w.boss.z;
      vx = (w.boss.x - w.boss.px) * 60;
      vz = (w.boss.z - w.boss.pz) * 60;
    } else {
      p.spin = 0;
      p.active = false;
      p.t = Math.max(p.t, 0);
      p.aim *= 0.9;
      return;
    }
    p.active = true;
    const d = Math.hypot(tx - px, tz - pz);
    const lead = d / nsp;
    const aim = Math.atan2(tx + vx * lead - px, -(tz + vz * lead - pz));
    p.aim = aim;
    p.spin = Math.min(3, p.spin + dt);
    const spinMul = st.spinUp ? 1 + p.spin / 3 : 1;
    p.t -= dt * rateMul * spinMul;
    let guard = 0;
    while (p.t <= 0 && guard++ < 4) {
      p.t += st.interval;
      p.fireT = 0;
      const shots = st.twin ? 2 : 1;
      for (let k = 0; k < shots; k++) {
        const off = shots === 2 ? (k === 0 ? -0.2 : 0.2) : 0;
        const a = aim + (st.storm ? w.rng.range(-0.07, 0.07) : 0);
        const ox = Math.cos(a) * off;
        const oz = Math.sin(a) * off;
        const s = w.spawnShot('needle', px + ox, pz + oz, Math.sin(a) * nsp, -Math.cos(a) * nsp, (range + 2) / nsp);
        if (!s) break;
        s.dmg = st.dmg;
        s.pierce = st.pierce;
        s.crit = st.crit;
        s.critMul = st.critMul;
        s.heavyMul = st.heavyMul;
        s.r = 0.2;
      }
      w.emit({ type: 'shoot', kind: 'needle' });
    }
    if (p.t < -st.interval) p.t = 0;
  }

  private updateFrost(p: PodState, st: FrostStats, dt: number): void {
    const w = this.w;
    const h = w.hero;
    const [px, pz] = this.podPos(p);
    p.aim = h.aim;
    p.active = true;
    p.range = st.range * Math.min(1.5, w.speedScale);
    w.coneEffect(px, pz, h.aim, p.range, st.half, st.chill, st.dps, dt, st.freezeSolid);
    if (st.aura) {
      const r = 5.5;
      const n = w.queryRect(h.x - r - 2, h.z - r - 2, h.x + r + 2, h.z + r + 2);
      for (let k = 0; k < n; k++) {
        const b = w.cand[k];
        if (!b.alive) continue;
        if ((b.x - h.x) ** 2 + (b.z - h.z) ** 2 < r * r) b.slow = 0.15;
      }
    }
  }

  private fireSalvo(m: MissileStats): void {
    const w = this.w;
    const h = w.hero;
    this.missileFireT = 0;
    const n = m.count;
    const fan = n > 8 ? 2.6 : n > 3 ? 1.6 : 1.0;
    for (let i = 0; i < n; i++) {
      const u = n === 1 ? 0 : i / (n - 1) - 0.5;
      const a = u * fan;
      const sp = (m.mini ? 11 : 9) * w.speedScale;
      const s = w.spawnShot('missile', h.x + Math.sin(a) * 0.4, h.z + 0.35, Math.sin(a) * sp, -Math.cos(a) * sp, 3.4);
      if (!s) break;
      s.turn = m.mini ? 7 : m.big ? 3.6 : 5;
      s.blast = m.blast;
      s.blastDmg = m.blastDmg;
      s.heavyMul = m.heavyMul;
      s.splitOnHit = m.cluster ? 2 : 0;
      s.big = m.big;
      s.r = m.big ? 0.55 : m.mini ? 0.25 : 0.32;
      s.dtype = 'blast';
      const t = w.findTarget(s.x, s.z, 30 * w.speedScale, m.big ? 'tough' : 'near', true);
      if (t) {
        s.tref = t;
        t.missileLock++;
      } else if (w.boss && w.boss.hittable()) s.tboss = true;
    }
    w.emit({ type: 'shoot', kind: 'missile' });
  }

  /** Porcupine Rain: a quill that pops a balloon bursts into 3 more. */
  rainSplit(s: Shot, b: Balloon): void {
    const w = this.w;
    const base = Math.atan2(s.vx, -s.vz);
    for (let k = -1; k <= 1; k++) {
      const a = base + k * 0.55;
      const m = w.spawnShot('mini', b.x, b.z, Math.sin(a) * 24, -Math.cos(a) * 24, 0.55);
      if (!m) break;
      m.dmg = s.dmg;
      m.pierce = 0;
      m.r = 0.2;
      m.hits.push(b.id);
      m.ignoreResist = s.ignoreResist;
    }
  }

  /** Cluster Tips: a missile splits into two small homing missiles. */
  clusterSplit(s: Shot): void {
    const w = this.w;
    for (let k = 0; k < s.splitOnHit; k++) {
      const a = w.rng.range(0, TAU);
      const m = w.spawnShot('missile', s.x, s.z, Math.sin(a) * 8, -Math.cos(a) * 8, 1.6);
      if (!m) break;
      m.turn = 7;
      m.blast = 1.3;
      m.blastDmg = 1;
      m.r = 0.22;
      m.dtype = 'blast';
      m.splitOnHit = 0;
    }
  }

  /** Shatter: frozen balloons burst into ice shards. */
  shatterShards(b: Balloon): void {
    const w = this.w;
    w.emit({ type: 'shatter', x: b.x, z: b.z });
    for (let k = 0; k < 6; k++) {
      const a = (k / 6) * TAU + w.rng.range(0, 0.5);
      const s = w.spawnShot('shard', b.x, b.z, Math.sin(a) * 16, -Math.cos(a) * 16, 0.4);
      if (!s) break;
      s.dmg = 1;
      s.r = 0.25;
      s.hits.push(b.id);
      s.freezeOnHit = this.absZero;
    }
  }

  /** Bristle Back: getting hit fires a ring of quills. */
  bristle(): void {
    const w = this.w;
    const h = w.hero;
    for (let k = 0; k < 16; k++) {
      const a = (k / 16) * TAU;
      const s = w.spawnShot('quill', h.x, h.z, Math.sin(a) * 20, -Math.cos(a) * 20, 0.9);
      if (!s) break;
      s.dmg = 1;
      s.pierce = 1;
    }
  }
}
