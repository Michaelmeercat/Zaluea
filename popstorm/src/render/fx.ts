// Turns simulation events into particles, sounds, floating labels and shake.
import { audio } from '../core/audio';

/** Stand-in that swallows every sound (title-screen demo flight). */
const SILENT = new Proxy({}, { get: () => () => undefined }) as unknown as typeof audio;
import { TAU, fx as rnd } from '../core/math';
import type { SimEvent } from '../sim/types';
import type { SimWorld } from '../sim/world';
import { POD_OFFSET } from '../sim/weapons';
import type { Entities } from './entities';
import type { Labels } from './labels';
import { PK, type Particles } from './particles';
import { PU_COLORS, PU_NAMES } from './textures';

const CONFETTI = [0xff4d6d, 0xffd23f, 0x3ddc97, 0x4cc9f0, 0x7b6cff, 0xff8c42, 0xff6fd8, 0xffffff];
const COMBO_COLORS = ['#ffffff', '#ffffff', '#b8ff8a', '#8ff3ff', '#ffe17a', '#ffb36b', '#ff8fd0', '#d6a8ff'];

export interface FxHooks {
  shake(amount: number): void;
  hitStop(ms: number): void;
  vibrate(ms: number): void;
}

function hexLighten(hex: number, t: number): number {
  const r = (hex >> 16) & 255;
  const g = (hex >> 8) & 255;
  const b = hex & 255;
  return (Math.round(r + (255 - r) * t) << 16) | (Math.round(g + (255 - g) * t) << 8) | Math.round(b + (255 - b) * t);
}

export class Fx {
  quality = 1; // 0.5 on low settings
  silent = false;
  private get au(): typeof audio {
    return this.silent ? SILENT : audio;
  }
  private labelBudget = 3;
  private popBudget = 30;

  constructor(
    private pn: Particles,
    private pa: Particles,
    private ent: Entities,
    private labels: Labels,
    private hooks: FxHooks,
  ) {}

  beginFrame(): void {
    this.labelBudget = 3;
    this.popBudget = 30;
  }

  private n(count: number): number {
    return Math.max(1, Math.round(count * this.quality));
  }

  private burst(pool: Particles, x: number, y: number, z: number, count: number, speed: number, life: number, colors: number[] | number, size: number, kind: number, up = 3, drag = 3, spin = 6): void {
    for (let i = 0; i < count; i++) {
      const a = rnd.range(0, TAU);
      const sp = speed * rnd.range(0.5, 1.1);
      const col = typeof colors === 'number' ? colors : colors[rnd.int(0, colors.length - 1)];
      pool.emit(x, y, z, Math.sin(a) * sp, rnd.range(0.4, 1) * up, Math.cos(a) * sp, life * rnd.range(0.75, 1.15), col, size * rnd.range(0.7, 1.2), kind, rnd.range(-spin, spin), drag);
    }
  }

  confetti(x: number, z: number, count: number): void {
    this.burst(this.pn, x, 0.5, z, this.n(count), 6, 1.2, CONFETTI, 0.42, PK.confetti, 6, 2.4, 9);
  }

  handle(e: SimEvent, w: SimWorld): void {
    const pn = this.pn;
    const pa = this.pa;
    switch (e.type) {
      case 'pop': {
        const s = e.size;
        if (this.popBudget-- > 0) {
          const big = e.kind === 'duck' || (e.kind === 'splitter' && s > 1.3) || e.kind === 'golden';
          this.burst(pn, e.x, 0.3, e.z, this.n(big ? 14 : 7), 7 * s, 0.85, e.color, 0.5 * s, PK.shred, 4, 3, 10);
          pa.emit(e.x, 0.3, e.z, 0, 0, 0, 0.26, 0xffffff, 2.9 * s, PK.ring);
          pa.emit(e.x, 0.3, e.z, 0, 0, 0, 0.12, hexLighten(e.color, 0.5), 2.4 * s, PK.flash);
          this.confetti(e.x, e.z, Math.min(2 + e.value, big ? 14 : 7));
          if (e.kind === 'golden') this.burst(pa, e.x, 0.6, e.z, this.n(14), 5, 0.9, 0xffe17a, 0.9, PK.star, 3, 2, 2);
        }
        const heavy = e.kind === 'duck' || e.kind === 'pup' || (e.kind === 'splitter' && s > 1.3);
        this.au.pop(s, 0.92 + e.combo * 0.06 + rnd.range(0, 0.12), heavy);
        if (e.value >= 4 && this.labelBudget-- > 0) {
          this.labels.add('+' + e.value, e.x, e.z, COMBO_COLORS[Math.min(e.combo, COMBO_COLORS.length - 1)], e.value >= 40, 0.9);
        }
        break;
      }
      case 'shell':
        this.burst(pn, e.x, 0.3, e.z, this.n(8), 6, 0.7, 0xf4f0ff, 0.5 * e.size, PK.shred, 3, 3, 10);
        pa.emit(e.x, 0.3, e.z, 0, 0, 0, 0.22, 0xffffff, 3.2 * e.size, PK.ring);
        this.au.pop(e.size * 0.8, 1.3, false);
        break;
      case 'hitBalloon':
        pa.emit(e.x, 0.4, e.z, rnd.range(-1, 1), 1, rnd.range(-1, 1), 0.16, e.crit ? 0xff6b6b : 0xfff3c4, e.crit ? 1.3 : 0.7, PK.spark, 3);
        if (e.crit && this.labelBudget-- > 0) this.labels.add('CRIT!', e.x, e.z, '#ff7b7b', false, 0.6);
        if (e.resisted) this.au.tick();
        break;
      case 'escape':
        this.burst(pa, e.x, 0.2, w.bounds.zBottom, this.n(6), 3, 0.5, 0xff5470, 0.7, PK.spark, 2);
        this.au.tick();
        break;
      case 'shoot':
        if (e.kind === 'missile') this.au.dash();
        else this.au.shoot();
        break;
      case 'rail':
        this.ent.addRail(e.x0, e.z0, e.x1, e.z1);
        for (let i = 0; i < this.n(10); i++) {
          const t = rnd.next();
          pa.emit(e.x0 + (e.x1 - e.x0) * t, 0.3, e.z0 + (e.z1 - e.z0) * t, rnd.range(-2, 2), rnd.range(0, 2), rnd.range(-2, 2), 0.3, 0x9ff3ff, 0.8, PK.spark);
        }
        this.au.rail();
        break;
      case 'heroHit':
        if (e.shield) {
          this.burst(pa, e.x, 0.6, e.z, this.n(14), 6, 0.5, 0x8fe9ff, 0.7, PK.spark, 2);
          pa.emit(e.x, 0.6, e.z, 0, 0, 0, 0.35, 0x8fe9ff, 5, PK.ring);
          this.au.shieldPop();
          this.hooks.shake(0.35);
        } else {
          this.burst(pa, e.x, 0.6, e.z, this.n(16), 7, 0.5, [0xff5470, 0xffd23f], 0.8, PK.spark, 3);
          pa.emit(e.x, 0.6, e.z, 0, 0, 0, 0.4, 0xff5470, 6, PK.ring);
          // Bristle Back ring
          pa.emit(e.x, 0.5, e.z, 0, 0, 0, 0.3, 0xfff1d6, 4, PK.ring);
          this.au.hit();
          this.hooks.shake(0.7);
          this.hooks.hitStop(90);
          this.hooks.vibrate(70);
        }
        break;
      case 'dash': {
        const h = w.hero;
        for (let i = 0; i < this.n(8); i++) {
          pn.emit(e.x + rnd.range(-0.4, 0.4), 0.4, e.z + rnd.range(-0.4, 0.4), -h.dashDX * rnd.range(2, 6), rnd.range(0, 1), -h.dashDZ * rnd.range(2, 6), 0.45, 0xffffff, 1.1, PK.puff, 0, 3);
        }
        pa.emit(e.x, 0.4, e.z, 0, 0, 0, 0.25, 0xbff4ff, 3, PK.ring);
        this.au.dash();
        break;
      }
      case 'special':
        pa.emit(e.x, 0.5, e.z, 0, 0, 0, 0.6, 0xffd36b, 14, PK.ring);
        pa.emit(e.x, 0.5, e.z, 0, 0, 0, 0.25, 0xffffff, 7, PK.flash);
        this.burst(pa, e.x, 0.8, e.z, this.n(24), 9, 0.9, 0xffe17a, 0.9, PK.star, 4, 2, 2);
        this.labels.add('QUILL STORM!', e.x, e.z - 2, '#ffe17a', true, 1.2);
        this.au.special();
        this.hooks.shake(0.5);
        this.hooks.vibrate(40);
        break;
      case 'explosion': {
        const r = e.r;
        pa.emit(e.x, 0.4, e.z, 0, 0, 0, 0.18, 0xfff0b0, r * 2.8, PK.flash);
        pa.emit(e.x, 0.4, e.z, 0, 0, 0, 0.32, 0xffa347, r * 2.6, PK.ring);
        this.burst(pn, e.x, 0.4, e.z, this.n(Math.min(14, 4 + r * 2)), r * 2.5, 0.7, [0xfff3e0, 0xffd8a8, 0xe8e0f0], r * 0.9, PK.puff, 2, 3, 1);
        this.burst(pa, e.x, 0.4, e.z, this.n(10), r * 4, 0.4, 0xffd36b, 0.6, PK.spark, 3);
        this.au.explosion(Math.min(2.5, r / 2.5));
        this.hooks.shake(Math.min(0.6, r * 0.06));
        break;
      }
      case 'powerup':
        pa.emit(e.x, 0.6, e.z, 0, 0, 0, 0.4, parseInt(PU_COLORS[e.kind].slice(1), 16), 5, PK.ring);
        this.burst(pa, e.x, 0.8, e.z, this.n(12), 5, 0.8, parseInt(PU_COLORS[e.kind].slice(1), 16), 0.8, PK.star, 3, 2, 2);
        this.labels.add(PU_NAMES[e.kind], w.hero.x, w.hero.z - 1.5, PU_COLORS[e.kind], true, 1.3);
        this.au.powerup();
        this.hooks.vibrate(30);
        break;
      case 'golden':
        this.labels.add(e.pin ? 'GOLDEN PIN!' : 'GOLDEN!', e.x, e.z, '#ffe17a', true, 1.5);
        this.confetti(e.x, e.z, 18);
        this.au.golden();
        this.hooks.hitStop(70);
        this.hooks.vibrate(40);
        break;
      case 'combo':
        if (e.level > 0) this.au.star(Math.min(2, Math.floor(e.level / 3)));
        break;
      case 'rescue':
        this.burst(pa, e.x, 0, e.z, this.n(12), 4, 0.9, 0xb8ff8a, 0.8, PK.star, 3, 2, 2);
        this.au.powerup();
        break;
      case 'cargoLost':
        this.au.deny();
        break;
      case 'bossLayer':
        this.burst(pn, e.x, 0.5, e.z, this.n(40), 12 * e.size + 4, 1.0, CONFETTI, 0.8 * e.size + 0.3, PK.shred, 6, 2.5, 8);
        pa.emit(e.x, 0.5, e.z, 0, 0, 0, 0.5, 0xffffff, 12 * e.size + 4, PK.ring);
        pa.emit(e.x, 0.5, e.z, 0, 0, 0, 0.2, 0xffffff, 8 * e.size + 3, PK.flash);
        this.confetti(e.x, e.z, 24);
        this.au.bossLayer();
        this.hooks.shake(0.8);
        this.hooks.hitStop(140);
        this.hooks.vibrate(90);
        break;
      case 'bossDefeated':
        this.burst(pn, e.x, 0.5, e.z, this.n(80), 16, 1.2, CONFETTI, 0.9, PK.shred, 7, 2.2, 8);
        this.burst(pa, e.x, 0.5, e.z, this.n(30), 12, 1.0, 0xffe17a, 1.2, PK.star, 5, 2, 2);
        pa.emit(e.x, 0.5, e.z, 0, 0, 0, 0.7, 0xffffff, 20, PK.ring);
        pa.emit(e.x, 0.5, e.z, 0, 0, 0, 0.3, 0xffffff, 14, PK.flash);
        this.confetti(e.x, e.z, 40);
        this.au.bossLayer();
        this.au.explosion(2.5);
        this.hooks.shake(1);
        this.hooks.hitStop(220);
        this.hooks.vibrate(160);
        break;
      case 'bossShout':
        if (e.kind === 'quack') this.au.quack();
        else this.au.warn();
        this.hooks.shake(0.3);
        break;
      case 'enemyShoot':
        this.burst(pn, e.x, 0.3, e.z, this.n(3), 2, 0.35, 0xffc2e0, 0.7, PK.puff, 1, 3, 0);
        break;
      case 'freeze':
        this.burst(pa, e.x, 0.4, e.z, this.n(5), 2, 0.6, 0xdff8ff, 0.6, PK.star, 2, 2, 2);
        break;
      case 'shatter':
        this.burst(pn, e.x, 0.4, e.z, this.n(8), 7, 0.5, [0xe8fbff, 0xbff0ff], 0.4, PK.shred, 3, 3, 12);
        this.au.tick();
        break;
      case 'synergy':
        this.labels.add(e.name, e.x, e.z, '#8ff3ff', true, 1.4);
        break;
      case 'label':
        this.labels.add(e.text, e.x, e.z, e.color, e.text.length > 6, 1.1);
        break;
      default:
        break;
    }
  }

  /** Continuous effects: jet flames, missile trails, frost mist, golden sparkles. */
  ambient(w: SimWorld, frame: number): void {
    const pn = this.pn;
    const pa = this.pa;
    const h = w.hero;
    if (this.ent.hero.root.visible && frame % 2 === 0) {
      const hp = this.ent.hero.root.position;
      pa.emit(hp.x + rnd.range(-0.3, 0.3), hp.y - 0.6, hp.z + 0.9, rnd.range(-0.5, 0.5), -1, 2.5, 0.3, 0xffb347, 0.5, PK.spark, 0, 2);
      if (h.dashT > 0) pn.emit(hp.x, hp.y, hp.z, 0, 0, 0, 0.3, 0xdff8ff, 1.4, PK.puff);
      if (h.specialT > 0) pa.emit(hp.x + rnd.range(-1, 1), hp.y, hp.z + rnd.range(-1, 1), 0, 2, 0, 0.5, 0xffe17a, 0.7, PK.star);
    }
    if (frame % 3 === 0) {
      let n = 0;
      for (const s of w.shots.items) {
        if (!s.alive || s.kind !== 'missile') continue;
        if (n++ > 40) break;
        pn.emit(s.x, 0.4, s.z, 0, 0.3, 0, 0.35, 0xf2ece6, s.big ? 1.1 : 0.6, PK.puff, 0, 1);
      }
    }
    if (frame % 2 === 0) {
      for (const p of w.weapons.pods) {
        if (!p.frost || !p.active || !this.ent.hero.root.visible) continue;
        const x = h.x + p.side * POD_OFFSET;
        const z = h.z + 0.15;
        const a = p.aim + rnd.range(-0.35, 0.35);
        const sp = (p.range || p.frost.range) * rnd.range(1.1, 1.6);
        pa.emit(x, 0.3, z, Math.sin(a) * sp, 0, -Math.cos(a) * sp, 0.55, 0xc8f4ff, 0.9, PK.frost, 0, 1.5);
      }
    }
    if (frame % 6 === 0) {
      for (const b of w.balloons.items) {
        if (b.alive && b.kind === 'golden') pa.emit(b.x + rnd.range(-0.8, 0.8), rnd.range(-0.5, 0.8), b.z + rnd.range(-0.8, 0.8), 0, 0.5, 0, 0.6, 0xffe17a, 0.7, PK.star);
      }
    }
  }
}
