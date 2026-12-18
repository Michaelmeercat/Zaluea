// The game: a small state machine, the fixed-step loop and the glue between
// the simulation, the renderer, the HUD and the menus.
import { stageById } from './content/stages';
import { audio } from './core/audio';
import { input, isTouchDevice, vibrate } from './core/input';
import { fx as rnd } from './core/math';
import { applyUnlocks, stageSave, starMet } from './core/progress';
import { store, type SaveData } from './core/save';
import { themeForStage, type ThemeId } from './render/environment';
import type { LoadoutView } from './render/entities';
import { Fx } from './render/fx';
import { PK } from './render/particles';
import { Renderer } from './render/renderer';
import { StageRunner } from './sim/stage';
import type { StageDef } from './sim/stagedef';
import { SimWorld } from './sim/world';
import { Hud } from './ui/hud';
import { UI, type ResultInfo } from './ui/screens';

const DT = 1 / 60;

type State = 'menu' | 'play' | 'paused' | 'ending';

function loadoutView(d: SaveData): LoadoutView {
  const pod = (f: string | null, flag: boolean): 'needle' | 'frost' | null => {
    if (!flag || !f) return null;
    if ((f === 'needle' || f === 'frost') && d.gear[f]?.owned) return f;
    return null;
  };
  return {
    podL: pod(d.loadout.podL, !!d.flags.podL),
    podR: pod(d.loadout.podR, !!d.flags.podR),
    backpack: !!d.flags.backpack && d.loadout.backpack === 'missile' && !!d.gear.missile?.owned,
  };
}

export class Game {
  readonly r: Renderer;
  readonly w = new SimWorld();
  readonly fx: Fx;
  readonly hud: Hud;
  readonly ui: UI;
  state: State = 'menu';
  runner: StageRunner | null = null;
  def: StageDef | null = null;
  readonly touch = isTouchDevice();
  private acc = 0;
  private last = 0;
  private time = 0;
  private ptime = 0;
  private frame = 0;
  private hitStop = 0;
  private endT = 0;
  private endCleared = false;
  private attractT = 0;
  private slow = 1;
  private slowT = 0;
  private bot = false;
  private botSpeed = 1;
  private drag = { x: 0, z: 0 };
  private wasPortrait = true;
  private theme: ThemeId = 'meadow';

  constructor(app: HTMLElement) {
    const canvas = app.querySelector('canvas') as HTMLCanvasElement;
    const touchLayer = app.querySelector('#touch') as HTMLElement;
    const labels = app.querySelector('#labels') as HTMLElement;
    this.r = new Renderer(canvas, labels, this.touch);
    this.wasPortrait = this.r.cssW < this.r.cssH;
    this.fx = new Fx(this.r.pn, this.r.pa, this.r.ent, this.r.labels, {
      shake: (a) => this.r.addShake(a),
      hitStop: (ms) => {
        this.hitStop = Math.max(this.hitStop, ms);
      },
      vibrate: (ms) => vibrate(ms, store.data.settings.vibrate),
    });
    this.hud = new Hud(app, {
      pause: () => this.pause(),
      dash: () => input.pressDash(),
      special: () => input.pressSpecial(),
    });
    this.ui = new UI(app, {
      play: (id) => this.startStage(id),
      resume: () => this.resume(),
      restart: () => {
        if (this.def) this.startStage(this.def.id);
      },
      quitToMap: () => this.toMenu(true),
      settingsChanged: () => this.applySettings(),
      saveReplaced: () => {
        this.applySettings();
        this.r.ent.setLoadout(loadoutView(store.data));
      },
      fullscreen: () => this.fullscreen(),
      canFullscreen: () => !!document.documentElement.requestFullscreen && document.fullscreenEnabled !== false,
      isTouch: () => this.touch,
    });
    input.attach(touchLayer);
    this.r.onResize = () => this.onResize();
    this.r.topInsetFn = () => this.hud.topInset();
    this.w.setBounds(this.r.bounds);
    this.w.heroActive = false;
    this.w.reset(7, 4);
    this.applySettings();
    this.setTheme('meadow');
    this.r.ent.setLoadout(loadoutView(store.data));
    this.fx.silent = true;
    store.onExternalLoad = () => {
      this.applySettings();
      this.r.ent.setLoadout(loadoutView(store.data));
      if (this.ui.current === 'map') this.ui.openMap();
      else if (this.ui.current === 'workshop') this.ui.openWorkshop();
    };
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) {
        if (this.state === 'play') this.pause();
        audio.suspend();
      } else {
        audio.resume();
        this.last = 0;
      }
    });
    window.addEventListener('blur', () => {
      if (this.state === 'play' && !this.bot) this.pause();
    });
    // the first touch anywhere unlocks audio (browsers require a gesture)
    const unlock = () => audio.unlock();
    window.addEventListener('pointerdown', unlock, { passive: true });
    window.addEventListener('keydown', unlock);
    audio.playSong('menu');
  }

  /** Start the loop. A URL like ?autoplay=1-4&bot=1&speed=3 plays itself (for testing). */
  run(): void {
    const q = new URLSearchParams(location.search);
    const auto = q.get('autoplay');
    this.bot = q.get('bot') === '1';
    this.botSpeed = Math.max(1, Math.min(8, Number(q.get('speed')) || 1));
    if (q.get('rich') === '1') this.debugRich();
    if (auto && stageById(auto)) this.startStage(auto);
    else this.ui.openTitle();
    requestAnimationFrame(this.loop);
  }

  private debugRich(): void {
    const d = store.data;
    d.confetti = Math.max(d.confetti, 20000);
    d.pins = Math.max(d.pins, 5);
    d.flags.workshop = d.flags.podL = d.flags.podR = d.flags.backpack = true;
    for (const f of ['needle', 'frost', 'missile'] as const) if (!d.gear[f]) d.gear[f] = { owned: true, nodes: {}, path: 'A' };
    if (!d.loadout.podL) d.loadout.podL = 'needle';
    if (!d.loadout.podR) d.loadout.podR = 'frost';
    if (!d.loadout.backpack) d.loadout.backpack = 'missile';
  }

  applySettings(): void {
    const s = store.data.settings;
    audio.setVolumes(s.music, s.sfx);
    this.r.shakeScale = s.shake;
    this.r.setQuality(s.quality);
    this.fx.quality = this.r.fxQuality();
    this.hud.showFps = s.showFps;
    this.hud.root.classList.toggle('lefty', s.leftHanded);
  }

  private setTheme(t: ThemeId): void {
    this.theme = t;
    this.r.setTheme(t);
  }

  private fullscreen(): void {
    try {
      if (document.fullscreenElement) void document.exitFullscreen();
      else void document.documentElement.requestFullscreen({ navigationUI: 'hide' }).catch(() => this.ui.toast("Full screen isn't available here."));
    } catch {
      this.ui.toast("Full screen isn't available here.");
    }
  }

  private onResize(): void {
    const b = this.r.bounds;
    this.w.setBounds(b);
    const bs = this.w.boss;
    if (bs) {
      bs.rehome(b);
      bs.x = Math.max(-b.halfW, Math.min(b.halfW, bs.x));
    }
    const portrait = this.r.cssW < this.r.cssH;
    if (portrait !== this.wasPortrait) {
      this.wasPortrait = portrait;
      // the playfield changed shape: clear enemy shots and let the player get ready
      for (const e of this.w.eshots.items) e.alive = false;
      if (this.state === 'play' && !this.bot) this.pause();
    }
  }

  // ---------------------------------------------------------------- flow
  startStage(id: string): void {
    const def = stageById(id);
    if (!def) return;
    this.def = def;
    const d = store.data;
    const ss = stageSave(d, id);
    ss.plays++;
    store.save();
    const w = this.w;
    w.heroActive = true;
    w.weapons.firing = true;
    // show the HUD first: the playfield starts below its top bar
    this.hud.setup(def, w.hero.maxHearts, this.touch, d.settings.leftHanded);
    this.hud.show(true);
    this.r.refit();
    w.setBounds(this.r.bounds);
    w.reset(def.seed, 4);
    w.weapons.configure(d.loadout, d.gear);
    w.breezeMul = def.breezeMul ?? 1;
    w.noFail = !!def.noFail;
    w.goldenGivesPin = !ss.golden;
    this.runner = new StageRunner(def, this.touch);
    const theme = themeForStage(id);
    if (theme !== this.theme) this.setTheme(theme);
    this.r.pn.clear();
    this.r.pa.clear();
    this.r.labels.clear();
    this.r.ent.setLoadout(loadoutView(d));
    this.fx.silent = false;
    this.ui.hide();
    this.state = 'play';
    this.acc = 0;
    this.hitStop = 0;
    this.slow = 1;
    this.slowT = 0;
    input.enabled = true;
    input.clear();
    audio.playSong(def.music);
  }

  pause(): void {
    if (this.state !== 'play') return;
    this.state = 'paused';
    input.enabled = false;
    input.clear();
    this.ui.openPause(this.def);
  }

  resume(): void {
    if (this.state !== 'paused') return;
    this.ui.hide();
    this.state = 'play';
    input.enabled = true;
    input.clear();
    this.last = 0;
  }

  /** Back to the menus with the demo flight running behind them. */
  private toMenu(openMap: boolean): void {
    this.state = 'menu';
    input.enabled = false;
    this.hud.show(false);
    this.r.refit();
    this.w.heroActive = false;
    this.w.reset(11, 4);
    this.w.weapons.configure(store.data.loadout, store.data.gear);
    this.fx.silent = true;
    this.r.labels.clear();
    audio.playSong('menu');
    if (openMap) this.ui.openMap();
  }

  private beginEnding(cleared: boolean): void {
    this.state = 'ending';
    this.endCleared = cleared;
    input.enabled = false;
    input.clear();
    const w = this.w;
    const h = w.hero;
    if (cleared) {
      const bonus = this.def?.type === 'bonus';
      this.hud.showBanner(bonus ? "TIME'S UP!" : 'STAGE CLEAR!', '', 'clear', 3);
      h.iframes = 99;
      this.endT = 2.2;
      audio.victory();
      audio.playSong('none');
      this.fx.confetti(h.x, h.z - 3, 40);
    } else {
      const breeze = w.failed === 'breeze';
      this.hud.showBanner(breeze ? 'OUT OF BREEZE!' : 'OUT OF HEARTS!', breeze ? 'Too many balloons got past you' : 'Try a new loadout in the Workshop!', 'warn', 3);
      this.endT = 2.4;
      this.slow = 0.45;
      this.slowT = 1.6;
      audio.fail();
      audio.playSong('none');
      // the hero tumbles away in a puff
      for (let i = 0; i < 26; i++) {
        const a = rnd.range(0, Math.PI * 2);
        const sp = rnd.range(2, 7);
        this.r.pn.emit(h.x, 0.6, h.z, Math.sin(a) * sp, rnd.range(0, 3), Math.cos(a) * sp, 0.9, 0xffffff, 1.4, PK.puff, 0, 2.5);
      }
      w.heroActive = false;
    }
  }

  private finish(): void {
    const def = this.def!;
    const w = this.w;
    const st = w.stats;
    const d = store.data;
    const cleared = this.endCleared;
    const ss = stageSave(d, def.id);
    const before: [boolean, boolean, boolean] = [ss.stars[0], ss.stars[1], ss.stars[2]];
    const ctx = { cleared, stats: st, hearts: w.hero.hearts };
    const now = def.stars.map((r) => starMet(r, ctx)) as [boolean, boolean, boolean];
    const firstClear = cleared && !ss.cleared;
    const clearBonus = cleared ? def.clearBonus * (firstClear ? 2 : 1) : 0;
    let pins = st.pins;
    if (firstClear && def.type === 'boss') pins += 1;
    const had3 = before.every(Boolean);
    for (let i = 0; i < 3; i++) if (now[i]) ss.stars[i] = true;
    if (!had3 && ss.stars.every(Boolean)) pins += 1;
    if (cleared) ss.cleared = true;
    if (st.goldens > 0) ss.golden = true;
    if (st.total > 0) ss.bestPct = Math.max(ss.bestPct, st.popped / st.total);
    const earned = Math.floor(st.confetti) + clearBonus;
    d.confetti += earned;
    d.totalConfetti += earned;
    d.totalPops += st.popped;
    d.pins += pins;
    const unlocks = firstClear ? applyUnlocks(d, def.id) : [];
    store.save();
    const info: ResultInfo = {
      def,
      cleared,
      failReason: cleared ? '' : w.failed || 'hearts',
      starsNow: now,
      starsBefore: before,
      popped: st.popped,
      total: st.total,
      maxCombo: st.maxCombo,
      goldens: st.goldens,
      rescued: st.rescued,
      cargoTotal: st.cargoTotal,
      popConfetti: Math.floor(st.confetti),
      clearBonus,
      firstClear,
      pins,
      unlocks,
      bossTime: st.bossTime,
    };
    this.toMenu(false);
    this.r.ent.setLoadout(loadoutView(d));
    this.ui.openResults(info);
    if (this.bot) (window as any).__popstormResult = info;
  }

  // ---------------------------------------------------------------- loop
  private loop = (now: number): void => {
    requestAnimationFrame(this.loop);
    const frameMs = this.last ? now - this.last : 16.7;
    this.last = now;
    const dt = Math.min(Math.max(frameMs, 0) / 1000, 0.1);
    this.time += dt;
    this.frame++;
    input.pollGamepad();
    if (input.takePause()) {
      if (this.state === 'play') this.pause();
      else if (this.state === 'paused' && this.ui.current === 'pause') this.resume();
    }
    const paused = this.state === 'paused';
    if (this.state === 'play' || this.state === 'ending') this.updatePlay(dt);
    else if (this.state === 'menu') this.updateMenu(dt);
    if (!paused) this.ptime += dt * (this.slowT > 0 ? Math.max(this.slow, 0.6) : 1);
    const alpha = Math.min(1, this.acc / DT);
    this.r.update(paused ? 0 : dt, this.time, !paused);
    const heroVisible = this.w.heroActive || this.state === 'menu';
    this.r.ent.sync(this.w, alpha, this.time, paused ? 0 : dt, heroVisible);
    if (!paused) {
      this.fx.beginFrame();
      this.fx.ambient(this.w, this.frame);
    }
    const hp = this.r.ent.heroPos;
    this.r.pn.update(this.ptime, hp.x, hp.y, hp.z);
    this.r.pa.update(this.ptime, hp.x, hp.y, hp.z);
    this.r.render(frameMs);
    this.r.labels.update(paused ? 0 : dt);
    if (this.state !== 'menu') this.hud.update(this.w, this.runner, paused ? 0 : dt, this.r.fps);
  };

  private updatePlay(dt: number): void {
    const w = this.w;
    const c = w.control;
    // input: finger drag converts 1:1 to movement on the plane at the hero
    const [dx, dy] = input.consumeDrag();
    if ((dx || dy) && this.state === 'play') {
      const k = 1.2 * store.data.settings.sensitivity;
      this.r.dragToWorld(dx * k, dy * k, w.hero.tx, w.hero.tz, this.drag);
      c.dragX += this.drag.x;
      c.dragZ += this.drag.z;
    }
    const [ax, az] = input.axis();
    c.ax = this.state === 'play' ? ax : 0;
    c.az = this.state === 'play' ? az : 0;
    if (input.takeDash() && this.state === 'play') c.dash = true;
    if (input.takeSpecial() && this.state === 'play') c.special = true;
    if (input.gpAimX || input.gpAimY) {
      c.aimMode = 'dir';
      c.aimX = input.gpAimX;
      c.aimZ = input.gpAimY;
    } else c.aimMode = 'auto';
    // hit-stop freezes the action for a moment on big hits
    if (this.hitStop > 0) {
      this.hitStop -= dt * 1000;
      return;
    }
    if (this.slowT > 0) {
      this.slowT -= dt;
      if (this.slowT <= 0) this.slow = 1;
    }
    this.acc += dt * this.slow * this.botSpeed;
    let steps = 0;
    const maxSteps = 6 * this.botSpeed;
    while (this.acc >= DT && steps < maxSteps) {
      this.acc -= DT;
      steps++;
      if (this.bot && this.state === 'play') this.botControl();
      if (this.state === 'play') this.runner!.update(w, DT);
      w.step(DT);
      this.drainEvents();
      if (this.state === 'play') {
        if (w.failed) this.beginEnding(false);
        else if (this.runner!.done && !w.boss) this.beginEnding(true);
      } else if (this.state === 'ending') {
        this.endT -= DT;
        if (this.endT <= 0) {
          this.finish();
          return;
        }
      }
    }
    if (steps >= maxSteps) this.acc = 0;
    // first time the Special is ready, explain it
    const h = w.hero;
    if (this.state === 'play' && h.special >= 1 && !h.specialReadyShown) {
      h.specialReadyShown = true;
      if (!store.data.flags.tipSpecial) {
        store.data.flags.tipSpecial = true;
        this.hud.showTip(this.touch ? 'Your Quill Storm is ready! Tap STORM!' : 'Your Quill Storm is ready! Press E!', 4);
      }
    }
  }

  private drainEvents(): void {
    const w = this.w;
    for (const e of w.events) {
      this.fx.handle(e, w);
      switch (e.type) {
        case 'banner':
          this.hud.showBanner(e.text, e.sub, e.style);
          break;
        case 'tip':
          this.hud.showTip(e.text, e.dur);
          break;
        case 'heroHit':
          if (!e.shield) this.hud.hurt();
          break;
        case 'bossDefeated':
          this.slow = 0.4;
          this.slowT = 1.1;
          break;
        default:
          break;
      }
    }
    w.events.length = 0;
  }

  /** The demo flight behind the menus: the hero drifts and pops balloons quietly. */
  private updateMenu(dt: number): void {
    const w = this.w;
    this.acc += dt;
    let steps = 0;
    while (this.acc >= DT && steps < 4) {
      this.acc -= DT;
      steps++;
      const h = w.hero;
      h.px = h.x;
      h.pz = h.z;
      h.x = Math.sin(this.time * 0.45) * w.bounds.halfW * 0.4;
      h.z = w.heroStartZ() + Math.sin(this.time * 0.7) * 0.8;
      h.tx = h.x;
      h.tz = h.z;
      h.vx = (h.x - h.px) / DT;
      h.vz = (h.z - h.pz) / DT;
      h.tilt += ((-h.vx * 0.035) - h.tilt) * 0.1;
      this.attractT -= DT;
      if (this.attractT <= 0 && w.balloons.count < 12) {
        this.attractT = rnd.range(0.7, 1.5);
        const kind = rnd.chance(0.12) ? 'nester' : rnd.chance(0.08) ? 'gift' : 'bobber';
        w.spawnBalloon(kind, rnd.range(-0.8, 0.8), -1.15, { move: 'drift', nvz: 0.11, a: 0.06, b: 1.3, c: rnd.range(0, 6) });
      }
      w.step(DT);
      for (const e of w.events) if (e.type !== 'banner' && e.type !== 'tip') this.fx.handle(e, w);
      w.events.length = 0;
      w.breeze = 100;
    }
    if (steps >= 4) this.acc = 0;
  }

  // ---------------------------------------------------------------- test bot
  private botControl(): void {
    const w = this.w;
    const h = w.hero;
    const c = w.control;
    let tx = 0;
    let best = -1e9;
    for (const b of w.balloons.items) {
      if (!b.alive || b.rise > 0) continue;
      const sc = b.z + (b.contact ? -6 : 0);
      if (sc > best) {
        best = sc;
        tx = b.x;
      }
    }
    if (w.boss && !w.boss.defeated) tx = w.boss.x;
    let mx = (tx - h.x) * 0.08;
    let mz = (w.heroStartZ() - h.z) * 0.05;
    let near = 1e9;
    let nx = 0;
    let nz = 0;
    for (const e of w.eshots.items) {
      if (!e.alive) continue;
      const ex = h.x - e.x;
      const ez = h.z - e.z;
      let dd = Math.hypot(ex, ez);
      if (e.kind === 'ring') dd = Math.abs(dd - e.r);
      if (dd < near) {
        near = dd;
        nx = ex;
        nz = ez;
      }
    }
    for (const b of w.balloons.items) {
      if (!b.alive || !b.contact) continue;
      const ex = h.x - b.x;
      const ez = h.z - b.z;
      const dd = Math.hypot(ex, ez) - b.r;
      if (dd < near) {
        near = dd;
        nx = ex;
        nz = ez;
      }
    }
    if (near < 3.5) {
      const l = Math.hypot(nx, nz) || 1;
      mx += (nx / l) * 0.35;
      mz += (nz / l) * 0.25;
      if (near < 1.4) c.dash = true;
    }
    c.dragX = mx;
    c.dragZ = mz;
    if (h.special >= 1) c.special = true;
  }
}
