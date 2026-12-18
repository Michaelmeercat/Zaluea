// In-stage HUD: hearts, progress or boss bar, confetti, breeze, combo,
// power-up timers and the big touch buttons. Built once; each frame only
// writes what changed.
import { COMBO_TIME, DASH_CD, MAX_BREEZE, POWERUP_TIME, type SimWorld } from '../sim/world';
import type { StageRunner } from '../sim/stage';
import type { StageDef } from '../sim/stagedef';
import type { PowerUpId } from '../sim/types';
import type { BigBobbina } from '../sim/bosses';
import { PU_COLORS, PU_NAMES, drawPowerupIcon } from '../render/textures';
import { el, fmt, iconSvg, svgIcon, txt } from './dom';

export interface HudHandlers {
  pause(): void;
  dash(): void;
  special(): void;
}

type TimedPu = 'frenzy' | 'giant' | 'slowmo' | 'golden';
const TIMED: TimedPu[] = ['frenzy', 'giant', 'slowmo', 'golden'];

export class Hud {
  root: HTMLElement;
  private barEls: HTMLElement[] = [];
  private heartsEl: HTMLElement;
  private heartEls: HTMLElement[] = [];
  private prog: HTMLElement;
  private progFill: HTMLElement;
  private progLabel: HTMLElement;
  private boss: HTMLElement;
  private bossName: HTMLElement;
  private bossFill: HTMLElement;
  private bossLag: HTMLElement;
  private bossPips: HTMLElement;
  private conf: HTMLElement;
  private confNum: HTMLElement;
  private breeze: HTMLElement;
  private breezeLabel: HTMLElement;
  private breezeFill: HTMLElement;
  private timer: HTMLElement;
  private combo: HTMLElement;
  private comboX: HTMLElement;
  private comboBar: HTMLElement;
  private pus: HTMLElement;
  private puEls = new Map<PowerUpId, HTMLElement>();
  private banner: HTMLElement;
  private bannerText: HTMLElement;
  private bannerSub: HTMLElement;
  private tipEl: HTMLElement;
  private hurtV: HTMLElement;
  private dangerV: HTMLElement;
  private fpsEl: HTMLElement;
  private dashBtn: HTMLElement;
  private specialBtn: HTMLElement;
  private specialLbl: HTMLElement;
  private keyHints: HTMLElement[] = [];
  // diff state
  private v: Record<string, number | string | boolean> = {};
  private bannerT = 0;
  private tipT = 0;
  private bossLagV = 1;
  private confShown = 0;
  showFps = false;

  constructor(parent: HTMLElement, private h: HudHandlers) {
    const r = el('div', 'hud');
    this.root = r;
    r.style.display = 'none';
    // top bar
    const top = el('div', 'hud-top');
    const row = el('div', 'hud-row');
    this.heartsEl = el('div', 'hearts');
    const center = el('div', 'hud-center');
    this.prog = el('div', 'prog');
    this.progFill = el('div', 'prog-fill');
    this.progLabel = txt('div', 'prog-label', '');
    this.prog.append(this.progFill, this.progLabel);
    this.boss = el('div', 'bossbar');
    this.bossName = txt('div', 'boss-name', '');
    const bb = el('div', 'boss-track');
    this.bossLag = el('div', 'boss-lag');
    this.bossFill = el('div', 'boss-fill');
    this.bossPips = el('div', 'boss-pips');
    bb.append(this.bossLag, this.bossFill, this.bossPips);
    this.boss.append(this.bossName, bb);
    center.append(this.prog, this.boss);
    const pause = el('button', 'hud-btn pause');
    pause.type = 'button';
    pause.setAttribute('aria-label', 'Pause');
    pause.innerHTML = iconSvg('pause');
    pause.addEventListener('pointerdown', (e) => {
      e.preventDefault();
      e.stopPropagation();
      h.pause();
    });
    row.append(this.heartsEl, center, pause);
    const row2 = el('div', 'hud-row2');
    this.conf = el('div', 'conf');
    this.conf.appendChild(svgIcon('confetti'));
    this.confNum = txt('span', '', '0');
    this.conf.appendChild(this.confNum);
    this.breeze = el('div', 'breeze');
    this.breezeLabel = txt('span', 'breeze-label', 'BREEZE');
    const track = el('div', 'breeze-track');
    this.breezeFill = el('div', 'breeze-fill');
    track.appendChild(this.breezeFill);
    this.breeze.append(this.breezeLabel, track);
    this.timer = txt('div', 'timer', '');
    row2.append(this.conf, this.breeze, this.timer);
    this.barEls = [this.heartsEl, center, pause, this.conf, this.breeze];
    this.pus = el('div', 'pus');
    this.combo = el('div', 'combo');
    this.comboX = txt('div', 'combo-x', 'x2');
    const cw = txt('div', 'combo-word', 'COMBO');
    const cbar = el('div', 'combo-track');
    this.comboBar = el('div', 'combo-fill');
    cbar.appendChild(this.comboBar);
    this.combo.append(this.comboX, cw, cbar);
    top.append(row, row2, this.pus, this.combo);
    // middle
    this.banner = el('div', 'banner');
    this.bannerText = txt('div', 'banner-text', '');
    this.bannerSub = txt('div', 'banner-sub', '');
    this.banner.append(this.bannerText, this.bannerSub);
    this.tipEl = el('div', 'tip');
    this.hurtV = el('div', 'vig vig-hurt');
    this.dangerV = el('div', 'vig vig-danger');
    this.fpsEl = el('div', 'fps');
    // buttons
    const bottom = el('div', 'hud-bottom');
    this.dashBtn = this.actButton('dash', 'DASH', 'dash', 'Space', () => h.dash());
    this.specialBtn = this.actButton('special', 'STORM', 'burst', 'E', () => h.special());
    this.specialLbl = this.specialBtn.querySelector('.act-lbl') as HTMLElement;
    bottom.append(this.dashBtn, this.specialBtn);
    r.append(this.hurtV, this.dangerV, top, this.banner, this.tipEl, bottom, this.fpsEl);
    parent.appendChild(r);
    // power-up timer chips
    for (const k of [...TIMED, 'bubble'] as PowerUpId[]) {
      const chip = el('div', 'pu');
      chip.style.setProperty('--c', PU_COLORS[k]);
      const cv = el('canvas', 'pu-ico');
      cv.width = cv.height = 64;
      const g = cv.getContext('2d');
      if (g) drawPowerupIcon(g, k, 32, 32, 26);
      chip.appendChild(cv);
      chip.title = PU_NAMES[k];
      chip.style.display = 'none';
      this.pus.appendChild(chip);
      this.puEls.set(k, chip);
    }
  }

  private actButton(cls: string, label: string, icon: 'dash' | 'burst', key: string, fn: () => void): HTMLElement {
    const b = el('button', 'act ' + cls);
    b.type = 'button';
    b.setAttribute('aria-label', label);
    const ring = el('div', 'act-ring');
    const face = el('div', 'act-face');
    face.appendChild(svgIcon(icon));
    face.appendChild(txt('span', 'act-lbl', label));
    const hint = txt('span', 'act-key', key);
    this.keyHints.push(hint);
    b.append(ring, face, hint);
    b.addEventListener('pointerdown', (e) => {
      e.preventDefault();
      e.stopPropagation();
      b.classList.add('down');
      fn();
    });
    const up = () => b.classList.remove('down');
    b.addEventListener('pointerup', up);
    b.addEventListener('pointercancel', up);
    b.addEventListener('pointerleave', up);
    b.addEventListener('contextmenu', (e) => e.preventDefault());
    return b;
  }

  show(on: boolean): void {
    this.root.style.display = on ? '' : 'none';
  }

  /** How far down the screen the top bar reaches, in CSS px (0 when hidden).
   *  Power-up chips and the combo counter come and go, so they don't count. */
  topInset(): number {
    if (this.root.style.display === 'none') return 0;
    const top = this.root.getBoundingClientRect().top;
    let bottom = top;
    for (const e of this.barEls) {
      const r = e.getBoundingClientRect();
      if (r.height > 0) bottom = Math.max(bottom, r.bottom);
    }
    return bottom - top + 4;
  }

  setup(def: StageDef, hearts: number, touch: boolean, leftHanded: boolean): void {
    this.v = {};
    this.heartsEl.innerHTML = '';
    this.heartEls = [];
    for (let i = 0; i < hearts; i++) {
      const s = el('span', 'heart', iconSvg('heart'));
      this.heartsEl.appendChild(s);
      this.heartEls.push(s);
    }
    this.progLabel.textContent = def.num;
    this.breezeLabel.textContent = (def.breezeLabel ?? 'Breeze').toUpperCase();
    this.breeze.style.display = def.noFail ? 'none' : '';
    this.timer.style.display = def.duration ? '' : 'none';
    this.root.classList.toggle('lefty', leftHanded);
    this.root.classList.toggle('touch', touch);
    for (const k of this.keyHints) k.style.display = touch ? 'none' : '';
    this.banner.classList.remove('on');
    this.tipEl.classList.remove('on');
    this.hurtV.classList.remove('on');
    this.dangerV.classList.remove('on');
    this.bannerT = 0;
    this.tipT = 0;
    this.confShown = 0;
    this.bossLagV = 1;
    this.boss.classList.remove('on');
    this.prog.style.display = '';
    this.combo.classList.remove('on');
  }

  private set(key: string, val: number | string | boolean): boolean {
    if (this.v[key] === val) return false;
    this.v[key] = val;
    return true;
  }

  showBanner(text: string, sub: string, style: string, dur = 2.4): void {
    this.bannerText.textContent = text;
    this.bannerSub.textContent = sub;
    this.bannerSub.style.display = sub ? '' : 'none';
    this.banner.className = 'banner ' + style;
    void this.banner.offsetWidth; // restart the animation
    this.banner.classList.add('on');
    this.bannerT = dur;
  }

  showTip(text: string, dur: number): void {
    this.tipEl.textContent = text;
    this.tipEl.classList.add('on');
    this.tipT = dur;
  }

  hurt(): void {
    this.hurtV.classList.remove('on');
    void this.hurtV.offsetWidth;
    this.hurtV.classList.add('on');
  }

  /** Lose-a-heart wobble for the heart that just went out. */
  private heartAnim(i: number): void {
    const hEl = this.heartEls[i];
    if (!hEl) return;
    hEl.classList.remove('lost');
    void hEl.offsetWidth;
    hEl.classList.add('lost');
  }

  update(w: SimWorld, runner: StageRunner | null, dt: number, fps: number): void {
    const h = w.hero;
    // hearts
    if (this.set('hearts', h.hearts)) {
      for (let i = 0; i < this.heartEls.length; i++) {
        const on = i < h.hearts;
        const wasOn = !this.heartEls[i].classList.contains('off');
        this.heartEls[i].classList.toggle('off', !on);
        if (wasOn && !on) this.heartAnim(i);
      }
    }
    this.heartsEl.classList.toggle('shield', h.bubble);
    // boss or progress
    const bs = w.boss;
    const bossOn = !!bs && !bs.gone;
    if (this.set('bossOn', bossOn)) {
      this.boss.classList.toggle('on', bossOn);
      this.prog.style.display = bossOn ? 'none' : '';
      if (bs) {
        this.bossName.textContent = bs.name.toUpperCase();
        this.bossPips.innerHTML = '';
        for (let i = 1; i < bs.layers; i++) {
          const p = el('i', 'pip');
          p.style.left = ((i * 100) / bs.layers).toFixed(1) + '%';
          this.bossPips.appendChild(p);
        }
      }
    }
    if (bs && bossOn) {
      const f = bs.hpFrac();
      if (this.set('bossF', Math.round(f * 400))) this.bossFill.style.transform = `scaleX(${f.toFixed(4)})`;
      this.bossLagV = Math.max(f, this.bossLagV - dt * 0.35);
      if (this.bossLagV < f) this.bossLagV = f;
      if (this.set('bossL', Math.round(this.bossLagV * 400))) this.bossLag.style.transform = `scaleX(${this.bossLagV.toFixed(4)})`;
      if (bs.kind === 'bobbina' && this.set('bossLayer', bs.layer)) {
        const name = (bs as BigBobbina).layerName?.() ?? bs.name;
        this.bossName.textContent = name.toUpperCase();
      }
    } else if (runner) {
      const p = runner.progress();
      if (this.set('prog', Math.round(p * 300))) this.progFill.style.transform = `scaleX(${p.toFixed(3)})`;
    }
    // confetti (counts up smoothly)
    const target = w.stats.confetti;
    if (this.confShown < target) this.confShown = Math.min(target, this.confShown + Math.max(1, (target - this.confShown) * dt * 8));
    else this.confShown = target;
    if (this.set('conf', Math.floor(this.confShown))) {
      this.confNum.textContent = fmt(this.confShown);
    }
    // breeze
    const bz = w.breeze / MAX_BREEZE;
    if (this.set('breeze', Math.round(bz * 200))) {
      this.breezeFill.style.transform = `scaleX(${bz.toFixed(3)})`;
      this.breeze.classList.toggle('low', bz < 0.3);
    }
    this.dangerV.classList.toggle('on', !w.noFail && bz < 0.25 && w.heroActive);
    // bonus timer
    if (runner && runner.def.duration) {
      const s = Math.ceil(runner.timeLeft());
      if (this.set('timer', s)) {
        this.timer.textContent = `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
        this.timer.classList.toggle('low', s <= 10);
      }
    }
    // combo
    const lvl = w.comboLevel;
    if (this.set('comboOn', lvl > 0)) this.combo.classList.toggle('on', lvl > 0);
    if (lvl > 0) {
      if (this.set('comboLvl', lvl)) {
        this.comboX.textContent = 'x' + (lvl + 1);
        this.combo.dataset.lvl = String(lvl);
        this.combo.classList.remove('bump');
        void this.combo.offsetWidth;
        this.combo.classList.add('bump');
      }
      const ct = Math.max(0, w.comboT / COMBO_TIME);
      if (this.set('comboT', Math.round(ct * 60))) this.comboBar.style.transform = `scaleX(${ct.toFixed(3)})`;
    }
    // power-ups
    for (const k of TIMED) {
      const t = w.pw[k];
      const chip = this.puEls.get(k)!;
      const on = t > 0;
      if (this.set('pu_' + k, on)) chip.style.display = on ? '' : 'none';
      if (on) {
        const f = t / POWERUP_TIME[k];
        if (this.set('puf_' + k, Math.round(f * 40))) {
          chip.style.setProperty('--f', f.toFixed(3));
          chip.classList.toggle('ending', t < 2);
        }
      }
    }
    const bub = this.puEls.get('bubble')!;
    if (this.set('bubble', h.bubble)) bub.style.display = h.bubble ? '' : 'none';
    // dash cooldown
    const dc = Math.max(0, h.dashCd) / DASH_CD;
    if (this.set('dash', Math.round(dc * 40))) {
      this.dashBtn.style.setProperty('--cd', dc.toFixed(3));
      this.dashBtn.classList.toggle('cool', dc > 0);
    }
    // special charge
    const sp = h.specialT > 0 ? 1 : h.special;
    if (this.set('sp', Math.round(sp * 100))) this.specialBtn.style.setProperty('--p', sp.toFixed(3));
    const ready = h.special >= 1 && h.specialT <= 0;
    if (this.set('ready', ready)) {
      this.specialBtn.classList.toggle('ready', ready);
      this.specialLbl.textContent = ready ? 'READY!' : 'STORM';
    }
    if (this.set('active', h.specialT > 0)) this.specialBtn.classList.toggle('active', h.specialT > 0);
    // timers
    if (this.bannerT > 0) {
      this.bannerT -= dt;
      if (this.bannerT <= 0) this.banner.classList.remove('on');
    }
    if (this.tipT > 0) {
      this.tipT -= dt;
      if (this.tipT <= 0) this.tipEl.classList.remove('on');
    }
    if (this.showFps) {
      if (this.set('fps', Math.round(fps))) this.fpsEl.textContent = Math.round(fps) + ' fps';
    } else if (this.set('fps', -1)) this.fpsEl.textContent = '';
  }
}
