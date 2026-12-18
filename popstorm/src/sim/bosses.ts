// Bosses of World 1: Duke Quackers (mid-boss) and Big Bobbina (4 nesting layers).
import { LATEX_COLORS } from '../content/balloons';
import { TAU, clamp, damp, lerp } from '../core/math';
import type { Bounds, DamageType } from './types';
import type { SimWorld } from './world';

export type BossKind = 'duke' | 'bobbina';

export abstract class BossBase {
  abstract kind: BossKind;
  abstract name: string;
  x = 0;
  z = 0;
  px = 0;
  pz = 0;
  y = 0;
  r = 2.5;
  scale = 1;
  hp = 100;
  maxHp = 100;
  layer = 0;
  layers = 1;
  totalHp = 100;
  lostHp = 0;
  invuln = 0;
  flash = 0;
  t = 0;
  state = 0;
  stateT = 0;
  entering = true;
  defeated = false;
  gone = false;
  deathT = 0;
  telegraph = 0;
  contact = true;
  resist: Partial<Record<DamageType, number>> = {};
  color = 0xffffff;
  tilt = 0;
  shake = 0;
  reward = 200;
  enterT = 0;
  // where the boss sits while it fights
  homeZ = 0;
  // where a telegraphed attack will land (shown as a warning ring)
  tx = 0;
  tz = 0;

  hittable(): boolean {
    return !this.entering && !this.defeated && this.invuln <= 0;
  }

  hpFrac(): number {
    return clamp(1 - this.lostHp / this.totalHp, 0, 1);
  }

  damage(w: SimWorld, dmg: number, dtype: DamageType, ignoreResist: boolean, quiet = false): void {
    if (!this.hittable()) return;
    const res = this.resist[dtype];
    const m = res !== undefined && !ignoreResist ? res : 1;
    const d = Math.min(dmg * m, Math.max(0, this.hp));
    this.hp -= d;
    this.lostHp += d;
    if (!quiet) this.flash = 0.07;
    if (this.hp <= 0.0001) this.layerDown(w);
  }

  protected abstract layerDown(w: SimWorld): void;
  protected abstract fight(w: SimWorld, dt: number): void;

  /** Where the boss hovers: within the Quill's reach from the hero's start. */
  rehome(b: Bounds): void {
    this.homeZ = b.zTop + (b.zBottom - b.zTop) * 0.3;
  }

  start(w: SimWorld): void {
    const b = w.bounds;
    this.rehome(b);
    this.x = this.px = 0;
    this.z = this.pz = b.zTop - 7;
    this.entering = true;
    this.enterT = 0;
  }

  update(w: SimWorld, dt: number): void {
    this.px = this.x;
    this.pz = this.z;
    this.t += dt;
    if (this.flash > 0) this.flash -= dt;
    if (this.invuln > 0) this.invuln -= dt;
    this.shake = Math.max(0, this.shake - dt * 2);
    if (this.defeated) {
      this.deathT += dt;
      this.shake = 1;
      this.y = Math.sin(this.deathT * 40) * 0.1;
      if (this.deathT > 1.5 && !this.gone) {
        this.gone = true;
        w.emit({ type: 'bossDefeated', x: this.x, z: this.z });
        w.confetti += this.reward;
        w.stats.confetti += this.reward;
        w.label('+' + this.reward, this.x, this.z, '#ffe17a');
        // pop leftover minions for a big finish
        for (const b of w.balloons.items) if (b.alive && !b.flee && b.kind !== 'lifter') w.pop(b);
        for (const e of w.eshots.items) e.alive = false;
      }
      return;
    }
    if (this.entering) {
      this.enterT += dt;
      const u = clamp(this.enterT / 2.6, 0, 1);
      const e = 1 - (1 - u) * (1 - u);
      this.z = lerp(w.bounds.zTop - 7, this.homeZ, e);
      this.x = Math.sin(this.enterT * 1.3) * 1.2 * (1 - u);
      if (u >= 1) {
        this.entering = false;
        w.stats.bossStart = w.stats.time;
        w.emit({ type: 'bossShout', x: this.x, z: this.z, kind: this.kind === 'duke' ? 'quack' : 'roar' });
      }
      return;
    }
    this.fight(w, dt);
  }

  protected die(w: SimWorld): void {
    this.defeated = true;
    this.deathT = 0;
    this.telegraph = 0;
    w.stats.bossTime = w.stats.time - Math.max(0, w.stats.bossStart);
    for (const e of w.eshots.items) e.alive = false;
  }

  /** Bosses drop a helping power-up now and then (a heart if you are hurt). */
  protected dropHelp(w: SimWorld): void {
    const h = w.hero;
    const kind = h.hearts < h.maxHearts ? 'heart' : h.bubble ? 'frenzy' : 'bubble';
    w.spawnPickup(kind, this.x, this.z + this.r * 0.6);
  }

  protected aimAtHero(w: SimWorld, x: number, z: number): number {
    const h = w.hero;
    return Math.atan2(h.x - x, h.z - z);
  }

  /** Fire a fan of gumballs; angle uses atan2(dx, dz) convention. */
  protected fan(w: SimWorld, x: number, z: number, ang: number, n: number, spread: number, speed: number, r = 0.38): void {
    for (let i = 0; i < n; i++) {
      const a = ang + (i - (n - 1) / 2) * spread;
      w.spawnEnemyShot('gumball', x, z, Math.sin(a) * speed, Math.cos(a) * speed, r, 7);
    }
    w.emit({ type: 'enemyShoot', x, z });
  }
}

// ------------------------------------------------------------------
export class DukeQuackers extends BossBase {
  kind: BossKind = 'duke';
  name = 'Duke Quackers';
  private shootT = 1.5;
  private cycle = 0;
  private diveX = 0;
  private diveZ = 0;
  private drops = 0;

  constructor() {
    super();
    this.hp = this.maxHp = this.totalHp = 270;
    this.r = 2.5;
    this.scale = 1;
    this.color = 0xffd93b;
    this.resist = { sharp: 0.85 };
    this.reward = 250;
  }

  protected layerDown(w: SimWorld): void {
    this.hp = 0;
    this.die(w);
  }

  protected fight(w: SimWorld, dt: number): void {
    const b = w.bounds;
    const frac = this.hp / this.maxHp;
    const angry = frac < 0.5;
    const furious = frac < 0.28;
    if ((this.drops === 0 && frac < 0.62) || (this.drops === 1 && frac < 0.27)) {
      this.drops++;
      this.dropHelp(w);
    }
    this.stateT -= dt;
    switch (this.state) {
      case 0: {
        // paddle side to side and spit gumballs
        const tx = Math.sin(this.t * (angry ? 0.8 : 0.6)) * b.halfW * 0.62;
        this.x = damp(this.x, tx, 2.5, dt);
        this.z = damp(this.z, this.homeZ + Math.sin(this.t * 1.4) * 0.6, 3, dt);
        this.tilt = damp(this.tilt, (tx - this.x) * -0.12, 4, dt);
        this.shootT -= dt;
        if (this.shootT <= 0) {
          this.shootT = furious ? 1.3 : angry ? 1.6 : 2.0;
          const ang = this.aimAtHero(w, this.x, this.z + 1.2);
          this.fan(w, this.x, this.z + 1.4, ang, furious ? 5 : 3, 0.34, furious ? 7 : 6);
        }
        if (this.stateT <= 0) {
          this.cycle++;
          if (angry && this.cycle % 2 === 0) {
            this.state = 2;
            this.stateT = 0.95;
            this.diveX = clamp(w.hero.x, -b.halfW + 2, b.halfW - 2);
            this.diveZ = clamp(w.hero.z - 1, this.homeZ + 4, b.zBottom - 3);
            this.tx = this.diveX;
            this.tz = this.diveZ;
            w.emit({ type: 'bossShout', x: this.x, z: this.z, kind: 'quack' });
          } else {
            this.state = 1;
            this.stateT = 1.4;
            w.emit({ type: 'bossShout', x: this.x, z: this.z, kind: 'quack' });
          }
        }
        break;
      }
      case 1: {
        // duckling drop
        this.x = damp(this.x, 0, 1.5, dt);
        if (this.stateT <= 0.7 && this.stateT + dt > 0.7) {
          const n = furious ? 7 : 5;
          for (let i = 0; i < n; i++) {
            const nx = clamp(w.toNX(this.x) + (i - (n - 1) / 2) * 0.28, -0.9, 0.9);
            w.spawnBalloon('duckling', nx, w.toNZ(this.z + 1), {
              move: 'free',
              nvx: (i - (n - 1) / 2) * 0.16,
              nvz: 0.1,
              a: furious ? 0.42 : 0.34,
              counts: false,
            });
          }
        }
        if (this.stateT <= 0) {
          this.state = 0;
          this.stateT = furious ? 4 : 5.5;
        }
        break;
      }
      case 2: {
        // telegraph the belly flop
        this.telegraph = 1 - this.stateT / 0.95;
        this.shake = 0.6;
        this.x = damp(this.x, this.diveX, 3, dt);
        if (this.stateT <= 0) {
          this.state = 3;
          this.stateT = 0.5;
          this.telegraph = 0;
        }
        break;
      }
      case 3: {
        // dive
        const u = 1 - this.stateT / 0.5;
        this.x = damp(this.x, this.diveX, 8, dt);
        this.z = lerp(this.z, this.diveZ, Math.min(1, u * u + 0.05));
        if (this.stateT <= 0) {
          w.spawnEnemyShot('ring', this.x, this.z, 0, 0, 1.2, 0.85, 7.5);
          w.emit({ type: 'explosion', x: this.x, z: this.z, r: 3 });
          this.state = 4;
          this.stateT = 1.3;
        }
        break;
      }
      case 4: {
        // climb back up
        this.z = damp(this.z, this.homeZ, 2.4, dt);
        if (this.stateT <= 0) {
          this.state = 0;
          this.stateT = furious ? 3.5 : 4.5;
        }
        break;
      }
    }
  }
}

// ------------------------------------------------------------------
const BOBBINA_LAYERS = [
  { hp: 200, r: 3.0, scale: 1.0, color: 0xff4d6d },
  { hp: 165, r: 2.45, scale: 0.82, color: 0x7b6cff },
  { hp: 140, r: 1.95, scale: 0.66, color: 0x3fc1ff },
  { hp: 65, r: 1.05, scale: 0.38, color: 0xffd23f },
];
const LAYER_NAMES = ['Bobber Storm', 'Bounce House', 'Gumball Swirl', 'The Tiny Core'];

export class BigBobbina extends BossBase {
  kind: BossKind = 'bobbina';
  name = 'Big Bobbina';
  private shootT = 2;
  private spawnT = 1;
  private vx = 4;
  private vz = 2.5;
  private spiral = 0;
  private slamX = 0;
  private slamZ = 0;
  private fromX = 0;
  private fromZ = 0;
  private zipT = 0;

  constructor() {
    super();
    this.layers = BOBBINA_LAYERS.length;
    this.totalHp = BOBBINA_LAYERS.reduce((s, l) => s + l.hp, 0);
    this.setLayer(0);
    this.reward = 400;
  }

  layerName(): string {
    return LAYER_NAMES[this.layer] ?? '';
  }

  private setLayer(i: number): void {
    const L = BOBBINA_LAYERS[i];
    this.layer = i;
    this.hp = this.maxHp = L.hp;
    this.r = L.r;
    this.scale = L.scale;
    this.color = L.color;
    this.state = 0;
    this.stateT = 2;
    this.shootT = 1.5;
    this.spawnT = 1;
  }

  protected layerDown(w: SimWorld): void {
    if (this.layer >= this.layers - 1) {
      this.hp = 0;
      this.die(w);
      return;
    }
    w.emit({ type: 'bossLayer', x: this.x, z: this.z, size: this.scale });
    this.dropHelp(w);
    w.confetti += 40;
    w.stats.confetti += 40;
    w.label('+40', this.x, this.z, '#ffe17a');
    for (const e of w.eshots.items) e.alive = false;
    this.setLayer(this.layer + 1);
    this.invuln = 1.6;
    this.telegraph = 0;
    w.emit({ type: 'banner', text: LAYER_NAMES[this.layer], sub: 'Layer ' + (this.layer + 1) + ' of ' + this.layers, style: 'boss' });
    w.emit({ type: 'bossShout', x: this.x, z: this.z, kind: 'roar' });
  }

  protected fight(w: SimWorld, dt: number): void {
    switch (this.layer) {
      case 0:
        this.layerStorm(w, dt);
        break;
      case 1:
        this.layerBounce(w, dt);
        break;
      case 2:
        this.layerSwirl(w, dt);
        break;
      default:
        this.layerCore(w, dt);
        break;
    }
  }

  /** Layer 1: rings of orbiting Bobbers and radial gumball bursts. */
  private layerStorm(w: SimWorld, dt: number): void {
    const b = w.bounds;
    this.x = damp(this.x, Math.sin(this.t * 0.45) * b.halfW * 0.45, 2, dt);
    this.z = damp(this.z, this.homeZ + Math.sin(this.t * 0.9) * 0.8, 2, dt);
    this.spawnT -= dt;
    if (this.spawnT <= 0) {
      this.spawnT = 5;
      const n = 10;
      const off = w.rng.range(0, TAU);
      for (let i = 0; i < n; i++) {
        w.spawnBalloon('bobber', w.toNX(this.x), w.toNZ(this.z), {
          move: 'ring',
          state: 1,
          a: this.r + 0.6,
          b: 0.9,
          c: off + (i / n) * TAU,
          d: 1.35,
          color: LATEX_COLORS[i % LATEX_COLORS.length],
          counts: false,
        });
      }
    }
    this.shootT -= dt;
    if (this.shootT <= 0) {
      const frac = this.hp / this.maxHp;
      this.shootT = frac < 0.5 ? 2.2 : 2.8;
      const n = frac < 0.5 ? 14 : 11;
      const off = w.rng.range(0, TAU);
      for (let i = 0; i < n; i++) {
        const a = off + (i / n) * TAU;
        w.spawnEnemyShot('gumball', this.x + Math.sin(a) * this.r, this.z + Math.cos(a) * this.r, Math.sin(a) * 5.6, Math.cos(a) * 5.6, 0.4, 7);
      }
      w.emit({ type: 'enemyShoot', x: this.x, z: this.z });
    }
  }

  /** Layer 2: bounces around and slams down where you are. */
  private layerBounce(w: SimWorld, dt: number): void {
    const b = w.bounds;
    const minX = -b.halfW + this.r;
    const maxX = b.halfW - this.r;
    const minZ = b.zTop + this.r + 1;
    const maxZ = b.zTop + (b.zBottom - b.zTop) * 0.62;
    this.stateT -= dt;
    if (this.state === 0) {
      // bouncing
      const sp = (this.hp / this.maxHp < 0.5 ? 1.25 : 1) * w.speedScale;
      this.x += this.vx * dt * sp;
      this.z += this.vz * dt * sp;
      if (this.x < minX) {
        this.x = minX;
        this.vx = Math.abs(this.vx);
      } else if (this.x > maxX) {
        this.x = maxX;
        this.vx = -Math.abs(this.vx);
      }
      if (this.z < minZ) {
        this.z = minZ;
        this.vz = Math.abs(this.vz);
      } else if (this.z > maxZ) {
        this.z = maxZ;
        this.vz = -Math.abs(this.vz);
      }
      this.y = Math.abs(Math.sin(this.t * 3.2)) * 1.2;
      this.shootT -= dt;
      if (this.shootT <= 0) {
        this.shootT = 2.0;
        this.fan(w, this.x, this.z, this.aimAtHero(w, this.x, this.z), 3, 0.34, 6.2);
      }
      if (this.stateT <= 0) {
        this.state = 1;
        this.stateT = 0.85;
        this.slamX = clamp(w.hero.x, minX, maxX);
        this.slamZ = clamp(w.hero.z, minZ, b.zBottom - 2.5);
        this.tx = this.slamX;
        this.tz = this.slamZ;
        w.emit({ type: 'bossShout', x: this.x, z: this.z, kind: 'roar' });
      }
    } else if (this.state === 1) {
      // wind up (telegraph shows the landing spot)
      this.telegraph = 1 - this.stateT / 0.85;
      this.y = damp(this.y, 0, 6, dt);
      this.shake = 0.5;
      if (this.stateT <= 0) {
        this.state = 2;
        this.stateT = 0.6;
        this.fromX = this.x;
        this.fromZ = this.z;
      }
    } else if (this.state === 2) {
      // jump arc to the slam point
      const u = 1 - Math.max(0, this.stateT) / 0.6;
      this.x = lerp(this.fromX, this.slamX, u);
      this.z = lerp(this.fromZ, this.slamZ, u);
      this.y = Math.sin(u * Math.PI) * 6;
      if (this.stateT <= 0) {
        this.telegraph = 0;
        this.y = 0;
        w.spawnEnemyShot('ring', this.x, this.z, 0, 0, this.r * 0.8, 0.9, 7);
        w.emit({ type: 'explosion', x: this.x, z: this.z, r: 3.5 });
        this.state = 3;
        this.stateT = 0.9;
      }
    } else {
      // recover, then bounce away
      if (this.stateT <= 0) {
        this.state = 0;
        this.stateT = this.hp / this.maxHp < 0.5 ? 2.6 : 3.4;
        const a = w.rng.range(-2.4, -0.7) * (w.rng.chance(0.5) ? 1 : -1);
        this.vx = Math.sin(a) * 5.5;
        this.vz = -Math.abs(Math.cos(a) * 4);
      }
    }
  }

  /** Layer 3: spinning gumball spirals, with Poppers mixed in. */
  private layerSwirl(w: SimWorld, dt: number): void {
    const b = w.bounds;
    this.x = damp(this.x, Math.sin(this.t * 0.35) * b.halfW * 0.25, 1.5, dt);
    this.z = damp(this.z, this.homeZ + 0.5, 2, dt);
    this.y = damp(this.y, 0, 4, dt);
    this.stateT -= dt;
    const frac = this.hp / this.maxHp;
    if (this.state === 0) {
      // spiral
      this.shootT -= dt;
      if (this.shootT <= 0) {
        this.shootT = frac < 0.5 ? 0.16 : 0.2;
        const arms = frac < 0.5 ? 3 : 2;
        for (let k = 0; k < arms; k++) {
          const a = this.spiral + (k / arms) * TAU;
          w.spawnEnemyShot('gumball', this.x + Math.sin(a) * this.r, this.z + Math.cos(a) * this.r, Math.sin(a) * 5.3, Math.cos(a) * 5.3, 0.36, 7);
        }
        this.spiral += 0.24;
      }
      this.tilt = Math.sin(this.t * 4) * 0.1;
      if (this.stateT <= 0) {
        this.state = 1;
        this.stateT = 1.6;
        for (let i = 0; i < 3; i++) {
          w.spawnBalloon('popper', w.toNX(this.x) + (i - 1) * 0.35, w.toNZ(this.z) + 0.1, { move: 'drift', nvz: 0.2, a: 0.05, b: 2, counts: false });
        }
      }
    } else {
      if (this.stateT <= 0) {
        this.state = 0;
        this.stateT = 3.2;
        this.spiral = w.rng.range(0, TAU);
      }
    }
  }

  /** Layer 4: the tiny core zips around and shoots back. */
  private layerCore(w: SimWorld, dt: number): void {
    const b = w.bounds;
    this.zipT -= dt;
    if (this.zipT <= 0) {
      this.zipT = w.rng.range(0.7, 1.2);
      this.slamX = w.rng.range(-b.halfW + 1.5, b.halfW - 1.5);
      this.slamZ = w.rng.range(b.zTop + 2, b.zTop + (b.zBottom - b.zTop) * 0.55);
      if (w.rng.chance(0.5)) this.fan(w, this.x, this.z, this.aimAtHero(w, this.x, this.z), 3, 0.28, 7, 0.34);
    }
    this.x = damp(this.x, this.slamX, 5, dt);
    this.z = damp(this.z, this.slamZ, 5, dt);
    this.y = Math.sin(this.t * 9) * 0.3;
  }
}

export function makeBoss(kind: BossKind): BossBase {
  return kind === 'duke' ? new DukeQuackers() : new BigBobbina();
}
