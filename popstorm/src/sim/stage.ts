// Runs a stage script: fires timed events, expands waves into spawns,
// waits for the sky to clear and for bosses to fall.
import { LATEX_COLORS } from '../content/balloons';
import { TAU, clamp } from '../core/math';
import { makeBoss } from './bosses';
import type { StageDef, StageEvent, WaveSpec } from './stagedef';
import type { BalloonKind, MoveType } from './types';
import type { SimWorld, SpawnOpts } from './world';

interface PendingSpawn {
  t: number;
  kind: BalloonKind;
  nx: number;
  nz: number;
  opts: SpawnOpts;
}

function defaultMove(kind: BalloonKind): MoveType {
  switch (kind) {
    case 'gift':
    case 'golden':
      return 'flee';
    case 'pup':
      return 'chase';
    case 'zipper':
      return 'zip';
    case 'duck':
      return 'hover';
    default:
      return 'drift';
  }
}

function defaultSpeed(kind: BalloonKind): number {
  switch (kind) {
    case 'gift':
      return 0.27;
    case 'golden':
      return 0.42;
    case 'duckling':
      return 0.26;
    case 'duck':
      return 0.09;
    default:
      return 0.15;
  }
}

export class StageRunner {
  def: StageDef;
  idx = 0;
  wait = 0;
  t = 0;
  pending: PendingSpawn[] = [];
  blocking: null | { kind: 'clear'; left: number } | { kind: 'boss' } = null;
  done = false;
  private scriptLen: number;
  private elapsed = 0;
  private touch: boolean;

  constructor(def: StageDef, touch: boolean) {
    this.def = def;
    this.touch = touch;
    this.scriptLen = Math.max(1, def.events.reduce((s, e) => s + e.t, 0));
    this.wait = def.events.length ? def.events[0].t : 0;
  }

  progress(): number {
    if (this.def.duration) return clamp(this.t / this.def.duration, 0, 1);
    if (this.done) return 1;
    return clamp(this.elapsed / this.scriptLen, 0, 0.99);
  }

  timeLeft(): number {
    return this.def.duration ? Math.max(0, this.def.duration - this.t) : 0;
  }

  update(w: SimWorld, dt: number): void {
    if (this.done) return;
    this.t += dt;
    for (let i = this.pending.length - 1; i >= 0; i--) {
      const p = this.pending[i];
      p.t -= dt;
      if (p.t <= 0) {
        w.spawnBalloon(p.kind, p.nx, p.nz, p.opts);
        this.pending.splice(i, 1);
      }
    }
    if (this.def.duration && this.t >= this.def.duration) {
      this.done = true;
      return;
    }
    if (this.blocking) {
      if (this.blocking.kind === 'clear') {
        this.blocking.left -= dt;
        if ((w.activeEnemies() === 0 && this.pending.length === 0) || this.blocking.left <= 0) this.blocking = null;
        else return;
      } else {
        if (!w.boss) this.blocking = null;
        else return;
      }
    }
    const evs = this.def.events;
    while (this.idx < evs.length) {
      if (this.wait > 0) {
        this.wait -= dt;
        this.elapsed += dt;
        if (this.wait > 0) break;
      }
      const ev = evs[this.idx++];
      this.fire(w, ev);
      this.wait = this.idx < evs.length ? evs[this.idx].t : 0;
      if (this.blocking) break;
    }
    if (this.idx >= evs.length && !this.blocking && this.pending.length === 0 && !this.def.duration) {
      if (w.activeEnemies() === 0 && !w.boss) this.done = true;
    }
  }

  private fire(w: SimWorld, ev: StageEvent): void {
    switch (ev.type) {
      case 'wave':
        this.expand(w, ev.spec);
        break;
      case 'tip':
        w.emit({ type: 'tip', text: this.touch && ev.touch ? ev.touch : ev.text, dur: ev.dur ?? 4.5 });
        break;
      case 'banner':
        w.emit({ type: 'banner', text: ev.text, sub: ev.sub ?? '', style: ev.style ?? 'stage' });
        break;
      case 'lifter':
        w.spawnLifterGroup(ev.cargo, ev.x, ev.z, ev.n, ev.speed);
        break;
      case 'waitClear':
        this.blocking = { kind: 'clear', left: ev.max ?? 45 };
        break;
      case 'boss': {
        const boss = makeBoss(ev.boss);
        boss.start(w);
        w.boss = boss;
        this.blocking = { kind: 'boss' };
        break;
      }
    }
  }

  private expand(w: SimWorld, s: WaveSpec): void {
    const rng = w.rng;
    const n = Math.max(1, s.count);
    const enter = s.enter ?? 'top';
    const cx = s.x ?? 0;
    const sp = s.spacing ?? 0.22;
    const move = s.move ?? defaultMove(s.kind);
    const speed = s.speed ?? defaultSpeed(s.kind);
    const mid = (n - 1) / 2;
    for (let i = 0; i < n; i++) {
      let ox = 0;
      let oz = 0;
      let delay = 0;
      switch (s.formation) {
        case 'line':
          ox = (i - mid) * sp;
          break;
        case 'vee':
          ox = (i - mid) * sp;
          oz = -Math.abs(i - mid) * sp * 0.55;
          break;
        case 'grid': {
          const rows = s.rows ?? 2;
          const cols = Math.ceil(n / rows);
          const r = Math.floor(i / cols);
          const c = i % cols;
          ox = (c - (cols - 1) / 2) * sp;
          oz = -r * sp * 0.8;
          break;
        }
        case 'column':
          oz = -i * sp * 0.75;
          break;
        case 'random':
          ox = rng.range(-1, 1) * (s.spread ?? 0.8);
          oz = -rng.range(0, 0.7);
          break;
        case 'arc': {
          const k = mid > 0 ? (i - mid) / mid : 0;
          ox = (i - mid) * sp;
          oz = -(1 - k * k) * 0.22;
          break;
        }
        case 'ring': {
          const a = (i / n) * TAU;
          ox = Math.cos(a) * sp * 1.4;
          oz = Math.sin(a) * sp * 1.1;
          break;
        }
        case 'stream':
          delay = i * (s.interval ?? 0.35);
          break;
        case 'cluster':
          ox = rng.range(-1, 1) * 0.15;
          oz = rng.range(-1, 1) * 0.1;
          break;
        case 'single':
        default:
          break;
      }
      if (s.formation !== 'stream' && s.interval) delay = i * s.interval;
      const color = s.color === 'rainbow' ? LATEX_COLORS[i % LATEX_COLORS.length] : typeof s.color === 'number' ? s.color : undefined;
      const opts: SpawnOpts = { move, color, tier: s.tier ?? (s.kind === 'splitter' ? 2 : 0), powerup: s.powerup ?? null };
      let nx = clamp(cx + ox, -0.93, 0.93);
      let nz = -1.12 + oz;
      if (enter === 'below') {
        nz = (s.z ?? -0.35) + oz * 0.7;
        opts.rise = 1.25 + rng.range(0, 0.25);
      } else if (enter === 'left' || enter === 'right') {
        const side = enter === 'left' ? -1 : 1;
        nz = clamp((s.z ?? -0.55) + ox * 0.6, -0.95, 0.4);
        nx = side * (1.12 + Math.abs(oz) * 0.8);
      }
      switch (move) {
        case 'drift':
          if (enter === 'left' || enter === 'right') {
            opts.nvx = (enter === 'left' ? 1 : -1) * speed * 1.7;
            opts.nvz = speed * 0.3;
          } else {
            opts.nvz = enter === 'below' ? speed * 0.75 : speed;
          }
          opts.a = s.bob ?? 0.035;
          opts.b = rng.range(1.1, 1.9);
          opts.c = rng.range(0, TAU);
          break;
        case 'path':
          if (s.path) {
            opts.path = s.path.map((v, j) => (j % 2 === 0 ? v + ox : v + oz));
            opts.pathDur = s.pathDur ?? 9;
          } else opts.move = 'drift';
          break;
        case 'zip':
          opts.a = nx;
          opts.b = nz;
          opts.state = 0;
          opts.stateT = 0.15 + i * 0.12;
          break;
        case 'hover':
          opts.a = s.hold ?? 6;
          opts.c = nx;
          opts.d = s.z ?? -0.55;
          opts.nvz = speed;
          nz = -1.25 + oz;
          break;
        case 'flee': {
          const side = enter === 'right' ? 1 : enter === 'left' ? -1 : rng.chance(0.5) ? -1 : 1;
          nx = side * 1.18 + (side * Math.abs(ox)) / 2;
          nz = clamp((s.z ?? rng.range(-0.75, -0.25)) + oz, -0.95, 0.5);
          opts.nvx = -side * speed;
          opts.nvz = 0.015;
          opts.a = s.kind === 'golden' ? 0.13 : 0.07;
          opts.b = s.kind === 'golden' ? 4.2 : 2.4;
          opts.c = rng.range(0, TAU);
          break;
        }
        case 'chase':
          opts.a = s.hold ?? 8;
          opts.d = s.z ?? -0.45;
          break;
        case 'free':
          opts.nvx = rng.range(-0.2, 0.2);
          opts.nvz = speed;
          opts.a = speed;
          break;
        case 'still':
          nz = (s.z ?? -0.4) + oz;
          break;
        default:
          break;
      }
      if (delay > 0) this.pending.push({ t: delay, kind: s.kind, nx, nz, opts });
      else w.spawnBalloon(s.kind, nx, nz, opts);
    }
  }
}
