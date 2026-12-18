// Menu screens: title, world map + stage card, workshop, results, pause,
// settings, plus a confirm dialog and toasts. Each screen rebuilds itself from
// the save when opened, so it never shows stale numbers.
import { audio } from '../core/audio';
import { GEAR, NODE_ORDER, SLOT_LABEL, nodeAvailable, pathOf, type FamilyId, type NodeId, type SlotId } from '../content/gear';
import { WORLD1_MAP, stageById } from '../content/stages';
import {
  MAX_STARS,
  equip,
  familiesFor,
  nextStage,
  slotUnlockText,
  slotUnlocked,
  stageUnlocked,
  starCount,
  type Unlock,
} from '../core/progress';
import { store, type Quality } from '../core/save';
import { starText, type StageDef } from '../sim/stagedef';
import { button, clearChildren, el, fmt, iconSvg, svgIcon, txt, type IconName } from './dom';

export interface UIHandlers {
  play(stageId: string): void;
  resume(): void;
  restart(): void;
  quitToMap(): void;
  settingsChanged(): void;
  saveReplaced(): void;
  fullscreen(): void;
  canFullscreen(): boolean;
  isTouch(): boolean;
}

export type ScreenId = 'none' | 'title' | 'map' | 'workshop' | 'results' | 'pause' | 'settings';

const TYPE_LABEL: Record<StageDef['type'], string> = {
  sweep: 'Sweep',
  rescue: 'Rescue',
  defend: 'Defend',
  bonus: 'Bonus',
  boss: 'Boss',
};

export interface ResultInfo {
  def: StageDef;
  cleared: boolean;
  failReason: '' | 'hearts' | 'breeze';
  starsNow: [boolean, boolean, boolean];
  starsBefore: [boolean, boolean, boolean];
  popped: number;
  total: number;
  maxCombo: number;
  goldens: number;
  rescued: number;
  cargoTotal: number;
  popConfetti: number;
  clearBonus: number;
  firstClear: boolean;
  pins: number;
  unlocks: Unlock[];
  bossTime: number;
}

export class UI {
  root: HTMLElement;
  overlay: HTMLElement;
  current: ScreenId = 'none';
  private settingsReturn: ScreenId = 'title';
  private wsSlot: SlotId = 'main';
  private lastResult: ResultInfo | null = null;
  private pauseDef: StageDef | null = null;
  private toastEl: HTMLElement;
  private toastT = 0;

  constructor(parent: HTMLElement, private h: UIHandlers) {
    this.root = el('div', 'screens');
    this.overlay = el('div', 'overlay');
    this.toastEl = el('div', 'toast');
    this.overlay.appendChild(this.toastEl);
    parent.append(this.root, this.overlay);
  }

  private mount(id: ScreenId, node: HTMLElement | null): void {
    clearChildren(this.root);
    this.current = id;
    if (node) {
      this.root.appendChild(node);
      this.root.classList.add('on');
    } else {
      this.root.classList.remove('on');
    }
  }

  hide(): void {
    this.mount('none', null);
  }

  // ---------------------------------------------------------------- toasts
  toast(text: string, ms = 2200): void {
    this.toastEl.textContent = text;
    this.toastEl.classList.add('on');
    const id = ++this.toastT;
    setTimeout(() => {
      if (id === this.toastT) this.toastEl.classList.remove('on');
    }, ms);
  }

  confirm(title: string, text: string, yes: string, no = 'Cancel'): Promise<boolean> {
    return new Promise((resolve) => {
      const back = el('div', 'modal-back');
      const box = el('div', 'panel modal');
      box.append(txt('h2', '', title), txt('p', 'modal-text', text));
      const row = el('div', 'btn-row');
      const close = (v: boolean) => {
        back.remove();
        resolve(v);
      };
      row.append(button(no, 'ghost', () => close(false)), button(yes, 'pink', () => close(true)));
      box.appendChild(row);
      back.appendChild(box);
      back.addEventListener('pointerdown', (e) => {
        if (e.target === back) close(false);
      });
      this.overlay.appendChild(back);
    });
  }

  private wallet(): HTMLElement {
    const d = store.data;
    const w = el('div', 'wallet');
    const chip = (icon: IconName, val: string, cls: string) => {
      const c = el('div', 'chip ' + cls);
      c.appendChild(svgIcon(icon));
      c.appendChild(txt('span', '', val));
      return c;
    };
    w.append(chip('confetti', fmt(d.confetti), 'c-conf'), chip('pin', String(d.pins), 'c-pin'), chip('star', `${starCount(d)}/${MAX_STARS}`, 'c-star'));
    return w;
  }

  private topbar(onBack: (() => void) | null, title: string, settings = true): HTMLElement {
    const bar = el('div', 'topbar');
    if (onBack) {
      const b = button('', 'round ghost back', onBack, 'back');
      b.setAttribute('aria-label', 'Back');
      bar.appendChild(b);
    } else bar.appendChild(el('div', 'tb-spacer'));
    bar.appendChild(txt('div', 'tb-title', title));
    if (settings) {
      const s = button('', 'round ghost', () => this.openSettings(this.current), 'gear');
      s.setAttribute('aria-label', 'Settings');
      bar.appendChild(s);
    } else bar.appendChild(el('div', 'tb-spacer'));
    return bar;
  }

  // ---------------------------------------------------------------- title
  openTitle(): void {
    const s = el('div', 'scr title');
    const logo = el('div', 'logo');
    const word = el('div', 'logo-word');
    const letters = 'POPSTORM';
    const colors = ['#ff4d6d', '#ffd23f', '#3ddc97', '#4cc9f0', '#7b6cff', '#ff8c42', '#ff6fd8', '#ffd23f'];
    for (let i = 0; i < letters.length; i++) {
      const sp = txt('span', 'lt', letters[i]);
      sp.style.setProperty('--c', colors[i]);
      sp.style.animationDelay = (i * 0.11).toFixed(2) + 's';
      word.appendChild(sp);
    }
    logo.append(word, txt('div', 'logo-sub', 'The sky is full of balloons. Pop them all!'));
    const btns = el('div', 'title-btns');
    const play = button('PLAY', 'big yellow', () => this.openMap(), 'play');
    const row = el('div', 'btn-row');
    row.appendChild(button('Settings', 'blue', () => this.openSettings('title'), 'gear'));
    if (this.h.canFullscreen()) row.appendChild(button('Full screen', 'purple', () => this.h.fullscreen(), 'full'));
    btns.append(play, row);
    const foot = txt('div', 'title-foot', this.h.isTouch() ? 'Drag anywhere to fly. Your quills fire by themselves!' : 'Move with WASD, the arrow keys or by dragging. Your quills fire by themselves!');
    s.append(logo, btns, foot);
    this.mount('title', s);
  }

  // ---------------------------------------------------------------- map
  openMap(): void {
    const d = store.data;
    const s = el('div', 'scr map');
    s.appendChild(this.topbar(() => this.openTitle(), 'World 1 · Meadow Isles'));
    s.appendChild(this.wallet());
    const area = el('div', 'map-area');
    // the flight path between stages
    const ns = 'http://www.w3.org/2000/svg';
    const svg = document.createElementNS(ns, 'svg');
    svg.setAttribute('class', 'map-path');
    svg.setAttribute('viewBox', '0 0 100 100');
    svg.setAttribute('preserveAspectRatio', 'none');
    const main = WORLD1_MAP.filter((n) => !n.requiresGolden);
    let dStr = '';
    main.forEach((n, i) => {
      const x = n.x * 100;
      const y = n.y * 100;
      if (i === 0) dStr += `M${x} ${y}`;
      else {
        const p = main[i - 1];
        const mx = (p.x * 100 + x) / 2;
        dStr += ` Q${mx + (i % 2 ? 12 : -12)} ${(p.y * 100 + y) / 2} ${x} ${y}`;
      }
    });
    const path = document.createElementNS(ns, 'path');
    path.setAttribute('d', dStr);
    path.setAttribute('vector-effect', 'non-scaling-stroke');
    svg.appendChild(path);
    const bonus = WORLD1_MAP.find((n) => n.requiresGolden);
    const from = bonus ? WORLD1_MAP.find((n) => n.id === bonus.requiresGolden) : null;
    if (bonus && from) {
      const p2 = document.createElementNS(ns, 'path');
      p2.setAttribute('d', `M${from.x * 100} ${from.y * 100} L${bonus.x * 100} ${bonus.y * 100}`);
      p2.setAttribute('class', 'secret');
      p2.setAttribute('vector-effect', 'non-scaling-stroke');
      svg.appendChild(p2);
    }
    area.appendChild(svg);
    const next = nextStage(d);
    for (const n of WORLD1_MAP) {
      const def = stageById(n.id);
      if (!def) continue;
      const open = stageUnlocked(d, n.id);
      const st = d.stages[n.id];
      const secret = !!n.requiresGolden;
      const node = el('button', 'node');
      node.type = 'button';
      node.style.left = n.x * 100 + '%';
      node.style.top = n.y * 100 + '%';
      node.classList.toggle('locked', !open);
      node.classList.toggle('cleared', !!st?.cleared);
      node.classList.toggle('next', open && n.id === next && !st?.cleared);
      node.classList.toggle('boss', def.type === 'boss');
      node.classList.toggle('bonus', secret);
      const isl = el('div', 'isle');
      const badge = el('div', 'nbadge');
      if (!open) badge.innerHTML = secret ? '<b>?</b>' : iconSvg('lock');
      else badge.appendChild(txt('b', '', def.num));
      const stars = el('div', 'nstars');
      for (let i = 0; i < 3; i++) stars.appendChild(el('i', st?.stars[i] ? 'on' : '', iconSvg('star')));
      node.append(isl, badge);
      if (open) node.appendChild(stars);
      node.appendChild(txt('div', 'nname', open ? def.name : secret ? '???' : def.name));
      node.addEventListener('click', () => {
        audio.unlock();
        audio.click();
        if (!open) {
          if (secret) this.toast('A secret stage! Maybe a Golden Balloon in 1-4 knows the way…', 3200);
          else this.toast(`Clear ${n.requires} first!`);
          audio.deny();
          return;
        }
        this.openStageCard(def);
      });
      area.appendChild(node);
    }
    s.appendChild(area);
    const bottom = el('div', 'map-bottom');
    if (d.flags.workshop) {
      const ws = button('WORKSHOP', 'big green', () => this.openWorkshop(), 'wrench');
      if (this.canBuySomething()) ws.appendChild(el('i', 'dot'));
      bottom.appendChild(ws);
    } else {
      const ws = button('WORKSHOP', 'big green disabled', () => {
        audio.deny();
        this.toast('The Workshop opens after stage 1-2!');
      }, 'lock');
      bottom.appendChild(ws);
    }
    s.appendChild(bottom);
    this.mount('map', s);
  }

  private canBuySomething(): boolean {
    const d = store.data;
    for (const fam of Object.keys(GEAR) as FamilyId[]) {
      const g = d.gear[fam];
      if (!g?.owned) continue;
      for (const id of NODE_ORDER) {
        const node = GEAR[fam].nodes[id];
        if (nodeAvailable(g.nodes, id) && d.confetti >= node.cost && d.pins >= node.pins) return true;
      }
    }
    return false;
  }

  private openStageCard(def: StageDef): void {
    const d = store.data;
    const st = d.stages[def.id];
    const back = el('div', 'modal-back sheet-back');
    const sh = el('div', 'panel sheet');
    const head = el('div', 'sheet-head');
    head.append(txt('div', 'snum', def.num), txt('div', 'sname', def.name), txt('div', 'stype t-' + def.type, TYPE_LABEL[def.type]));
    sh.appendChild(head);
    sh.appendChild(txt('p', 'blurb', def.blurb));
    const goals = el('ul', 'goals');
    def.stars.forEach((r, i) => {
      const li = el('li', st?.stars[i] ? 'got' : '');
      li.appendChild(svgIcon('star'));
      li.appendChild(txt('span', '', starText(r)));
      goals.appendChild(li);
    });
    sh.appendChild(goals);
    // loadout summary
    const lo = el('div', 'loadout');
    const l = d.loadout;
    const slots: [SlotId, FamilyId | null][] = [
      ['main', l.main],
      ['podL', l.podL],
      ['podR', l.podR],
      ['backpack', l.backpack],
    ];
    for (const [slot, fam] of slots) {
      if (!slotUnlocked(d, slot)) continue;
      const c = el('div', 'lchip');
      c.appendChild(txt('small', '', SLOT_LABEL[slot]));
      c.appendChild(txt('b', '', fam ? GEAR[fam].name : 'Empty'));
      if (fam) c.style.setProperty('--c', GEAR[fam].color);
      lo.appendChild(c);
    }
    sh.appendChild(lo);
    const row = el('div', 'btn-row');
    const close = () => back.remove();
    row.appendChild(button('', 'round ghost', close, 'close'));
    if (d.flags.workshop) {
      row.appendChild(
        button('Gear', 'green', () => {
          close();
          this.openWorkshop();
        }, 'wrench'),
      );
    }
    row.appendChild(
      button('PLAY', 'yellow big grow', () => {
        close();
        this.h.play(def.id);
      }, 'play'),
    );
    sh.appendChild(row);
    back.appendChild(sh);
    back.addEventListener('pointerdown', (e) => {
      if (e.target === back) close();
    });
    this.overlay.appendChild(back);
  }

  // ---------------------------------------------------------------- workshop
  openWorkshop(slot?: SlotId): void {
    if (slot) this.wsSlot = slot;
    const d = store.data;
    const s = el('div', 'scr workshop');
    s.appendChild(this.topbar(() => this.openMap(), 'Workshop'));
    s.appendChild(this.wallet());
    // slot tabs
    const tabs = el('div', 'tabs');
    for (const sl of ['main', 'podL', 'podR', 'backpack'] as SlotId[]) {
      const open = slotUnlocked(d, sl);
      const t = el('button', 'tab');
      t.type = 'button';
      t.classList.toggle('on', sl === this.wsSlot);
      t.classList.toggle('locked', !open);
      if (!open) t.appendChild(svgIcon('lock'));
      t.appendChild(txt('span', '', SLOT_LABEL[sl].replace(' Wing Pod', ' Pod').replace('Main Weapon', 'Main')));
      t.addEventListener('click', () => {
        audio.unlock();
        audio.click();
        if (!open) {
          audio.deny();
          this.toast(slotUnlockText(sl));
          return;
        }
        this.openWorkshop(sl);
      });
      tabs.appendChild(t);
    }
    s.appendChild(tabs);
    const body = el('div', 'ws-body');
    const slotNow = this.wsSlot;
    const fams = familiesFor(d, slotNow);
    const l = d.loadout;
    const equipped = slotNow === 'main' ? l.main : slotNow === 'backpack' ? l.backpack : l[slotNow];
    // family picker for pods and the backpack
    if (slotNow !== 'main') {
      const pick = el('div', 'fam-pick');
      const none = button('Empty', 'chip-btn' + (equipped ? '' : ' on'), () => {
        equip(d, slotNow, null);
        store.save();
        this.openWorkshop();
      });
      pick.appendChild(none);
      for (const f of fams) {
        const b = button(GEAR[f].name, 'chip-btn' + (equipped === f ? ' on' : ''), () => {
          equip(d, slotNow, f);
          store.save();
          this.openWorkshop();
        });
        b.style.setProperty('--c', GEAR[f].color);
        pick.appendChild(b);
      }
      body.appendChild(pick);
    }
    const fam = equipped ?? fams[0] ?? null;
    if (fam) body.appendChild(this.familyTree(fam, equipped === fam));
    else body.appendChild(txt('p', 'empty', 'Nothing here yet.'));
    s.appendChild(body);
    this.mount('workshop', s);
  }

  private familyTree(fam: FamilyId, inUse: boolean): HTMLElement {
    const d = store.data;
    const G = GEAR[fam];
    const g = d.gear[fam]!;
    const wrap = el('div', 'tree');
    const card = el('div', 'fam-card');
    card.style.setProperty('--c', G.color);
    card.append(txt('div', 'fam-name', G.name), txt('div', 'fam-type', G.type.toUpperCase()), txt('p', 'fam-blurb', G.blurb));
    if (!inUse) card.appendChild(txt('div', 'fam-note', 'Not equipped in this slot'));
    wrap.appendChild(card);
    const nodeBtn = (id: NodeId) => {
      const n = G.nodes[id];
      const owned = !!g.nodes[id];
      const avail = nodeAvailable(g.nodes, id);
      const afford = d.confetti >= n.cost && d.pins >= n.pins;
      const p = pathOf(id);
      const active = !p || g.path === p;
      const b = el('button', 'tnode');
      b.type = 'button';
      b.classList.toggle('owned', owned);
      b.classList.toggle('avail', avail);
      b.classList.toggle('poor', avail && !afford);
      b.classList.toggle('locked', !owned && !avail);
      b.classList.toggle('idle', owned && !active);
      b.classList.toggle('legend', id.endsWith('5'));
      const tier = id === 't1' ? 'T1' : id === 't2' ? 'T2' : 'T' + id[1];
      b.appendChild(txt('div', 'tn-tier', tier));
      b.appendChild(txt('div', 'tn-name', n.name));
      const cost = el('div', 'tn-cost');
      if (owned) cost.innerHTML = iconSvg('check') + '<span>Owned</span>';
      else {
        cost.innerHTML = iconSvg('confetti') + `<span>${fmt(n.cost)}</span>` + (n.pins ? iconSvg('pin') + `<span>${n.pins}</span>` : '');
      }
      b.appendChild(cost);
      b.addEventListener('click', () => {
        audio.unlock();
        audio.click();
        this.nodeSheet(fam, id);
      });
      return b;
    };
    const shared = el('div', 'tier-row');
    shared.append(nodeBtn('t1'), el('div', 'tarrow'), nodeBtn('t2'));
    wrap.appendChild(shared);
    const paths = el('div', 'paths');
    for (const p of ['A', 'B'] as const) {
      const col = el('div', 'path');
      col.classList.toggle('on', g.path === p);
      const info = p === 'A' ? G.pathA : G.pathB;
      const ph = el('div', 'path-head');
      ph.appendChild(txt('b', '', info.name));
      ph.appendChild(txt('small', '', info.desc));
      const ownsAny = p === 'A' ? g.nodes.a3 : g.nodes.b3;
      if (g.path === p) ph.appendChild(txt('span', 'path-tag', 'IN USE'));
      else if (ownsAny) {
        ph.appendChild(
          button('Use', 'mini blue', () => {
            g.path = p;
            store.save();
            this.openWorkshop();
          }),
        );
      }
      col.appendChild(ph);
      const ids: NodeId[] = p === 'A' ? ['a3', 'a4', 'a5'] : ['b3', 'b4', 'b5'];
      for (const id of ids) col.appendChild(nodeBtn(id));
      paths.appendChild(col);
    }
    wrap.appendChild(paths);
    wrap.appendChild(txt('p', 'tree-note', 'After T2, pick a path. You can buy both paths and switch for free.'));
    return wrap;
  }

  private nodeSheet(fam: FamilyId, id: NodeId): void {
    const d = store.data;
    const G = GEAR[fam];
    const g = d.gear[fam]!;
    const n = G.nodes[id];
    const owned = !!g.nodes[id];
    const avail = nodeAvailable(g.nodes, id);
    const back = el('div', 'modal-back sheet-back');
    const sh = el('div', 'panel sheet node-sheet');
    sh.style.setProperty('--c', G.color);
    sh.appendChild(txt('div', 'ns-fam', G.name));
    sh.appendChild(txt('h2', id.endsWith('5') ? 'legend' : '', n.name));
    sh.appendChild(txt('p', 'ns-desc', n.desc));
    const close = () => back.remove();
    const row = el('div', 'btn-row');
    row.appendChild(button('', 'round ghost', close, 'close'));
    if (owned) {
      const p = pathOf(id);
      if (p && g.path !== p) {
        row.appendChild(
          button('Use this path', 'blue grow', () => {
            g.path = p;
            store.save();
            close();
            this.openWorkshop();
          }),
        );
      } else row.appendChild(txt('div', 'ns-owned', 'Owned and in use'));
    } else if (!avail) {
      const need = id === 't2' ? 'T1' : id[1] === '3' ? 'T2' : 'T' + (Number(id[1]) - 1) + ' on this path';
      row.appendChild(txt('div', 'ns-owned', 'Buy ' + need + ' first'));
    } else {
      const afford = d.confetti >= n.cost && d.pins >= n.pins;
      const label = `Buy · ${fmt(n.cost)}${n.pins ? ' + ' + n.pins + ' pin' : ''}`;
      const buy = button(label, (afford ? 'yellow' : 'disabled') + ' grow', () => {
        if (d.confetti < n.cost || d.pins < n.pins) {
          audio.deny();
          this.toast(n.pins && d.pins < n.pins ? 'You need a Golden Pin! Pop Golden Balloons and earn 3 stars.' : 'Not enough confetti yet. Replay stages to earn more!', 2800);
          return;
        }
        d.confetti -= n.cost;
        d.pins -= n.pins;
        g.nodes[id] = true;
        const p = pathOf(id);
        if (p) g.path = p;
        store.save();
        audio.buy();
        close();
        this.toast(n.name + ' unlocked!');
        this.openWorkshop();
      });
      row.appendChild(buy);
    }
    sh.appendChild(row);
    back.appendChild(sh);
    back.addEventListener('pointerdown', (e) => {
      if (e.target === back) close();
    });
    this.overlay.appendChild(back);
  }

  // ---------------------------------------------------------------- results
  openResults(r: ResultInfo): void {
    this.lastResult = r;
    const s = el('div', 'scr results');
    const card = el('div', 'panel res-card');
    const title = r.cleared ? (r.def.type === 'bonus' ? "TIME'S UP!" : 'STAGE CLEAR!') : r.failReason === 'breeze' ? 'OUT OF BREEZE!' : 'OUT OF HEARTS!';
    card.appendChild(txt('div', 'res-title ' + (r.cleared ? 'win' : 'lose'), title));
    card.appendChild(txt('div', 'res-stage', `${r.def.num} · ${r.def.name}`));
    const stars = el('div', 'res-stars');
    for (let i = 0; i < 3; i++) {
      const got = r.starsNow[i] || r.starsBefore[i];
      const st = el('div', 'rstar' + (got ? ' on' : '') + (r.starsNow[i] && !r.starsBefore[i] ? ' new' : ''), iconSvg('star'));
      st.style.animationDelay = 0.35 + i * 0.3 + 's';
      stars.appendChild(st);
    }
    card.appendChild(stars);
    const goals = el('ul', 'goals small');
    r.def.stars.forEach((rule, i) => {
      const li = el('li', r.starsNow[i] || r.starsBefore[i] ? 'got' : '');
      li.appendChild(svgIcon(r.starsNow[i] ? 'check' : r.starsBefore[i] ? 'star' : 'close'));
      li.appendChild(txt('span', '', starText(rule)));
      goals.appendChild(li);
    });
    card.appendChild(goals);
    const stats = el('div', 'res-stats');
    const stat = (k: string, v: string) => {
      const d = el('div', 'rs');
      d.append(txt('b', '', v), txt('small', '', k));
      stats.appendChild(d);
    };
    const pct = r.total ? Math.round((r.popped / r.total) * 100) : 0;
    stat('popped', r.def.type === 'bonus' ? String(r.popped) : `${pct}%`);
    stat('best combo', r.maxCombo > 0 ? String(r.maxCombo) : '0');
    if (r.cargoTotal > 0) stat('rescued', `${r.rescued}/${r.cargoTotal}`);
    else if (r.bossTime > 0) stat('boss time', `${Math.round(r.bossTime)}s`);
    else stat('golden', String(r.goldens));
    card.appendChild(stats);
    const rew = el('div', 'res-rewards');
    const line = (label: string, val: string, icon: IconName) => {
      const d = el('div', 'rr');
      d.appendChild(txt('span', '', label));
      const v = el('b', '');
      v.appendChild(svgIcon(icon));
      v.appendChild(txt('span', '', val));
      d.appendChild(v);
      rew.appendChild(d);
    };
    line('Confetti popped', '+' + fmt(r.popConfetti), 'confetti');
    if (r.clearBonus > 0) line(r.firstClear ? 'First clear bonus (x2)' : 'Clear bonus', '+' + fmt(r.clearBonus), 'confetti');
    if (r.pins > 0) line('Golden Pins', '+' + r.pins, 'pin');
    card.appendChild(rew);
    for (const u of r.unlocks) {
      const ul = el('div', 'unlock');
      ul.appendChild(txt('b', '', u.title));
      ul.appendChild(txt('span', '', u.text));
      card.appendChild(ul);
    }
    const row = el('div', 'btn-row');
    row.appendChild(button('Retry', 'blue', () => this.h.play(r.def.id), 'retry'));
    if (store.data.flags.workshop) row.appendChild(button('Gear', 'green', () => this.openWorkshop(), 'wrench'));
    row.appendChild(button('Continue', 'yellow grow', () => this.openMap(), 'map'));
    card.appendChild(row);
    s.appendChild(card);
    this.mount('results', s);
    if (r.cleared) {
      r.starsNow.forEach((got, i) => {
        if (got) setTimeout(() => audio.star(i), 350 + i * 300);
      });
    }
  }

  // ---------------------------------------------------------------- pause
  openPause(def: StageDef | null): void {
    this.pauseDef = def;
    const s = el('div', 'scr pause');
    const p = el('div', 'panel pause-card');
    p.appendChild(txt('h2', '', 'PAUSED'));
    if (def) {
      p.appendChild(txt('div', 'res-stage', `${def.num} · ${def.name}`));
      const st = store.data.stages[def.id];
      const goals = el('ul', 'goals small');
      def.stars.forEach((rule, i) => {
        const li = el('li', st?.stars[i] ? 'got' : '');
        li.appendChild(svgIcon('star'));
        li.appendChild(txt('span', '', starText(rule)));
        goals.appendChild(li);
      });
      p.appendChild(goals);
    }
    const col = el('div', 'btn-col');
    col.appendChild(button('Resume', 'yellow big', () => this.h.resume(), 'play'));
    col.appendChild(button('Restart', 'blue', () => this.h.restart(), 'retry'));
    col.appendChild(button('Settings', 'purple', () => this.openSettings('pause'), 'gear'));
    col.appendChild(button('Quit to map', 'ghost', () => this.h.quitToMap(), 'map'));
    p.appendChild(col);
    s.appendChild(p);
    this.mount('pause', s);
  }

  // ---------------------------------------------------------------- settings
  openSettings(from: ScreenId): void {
    if (from !== 'settings') this.settingsReturn = from;
    const d = store.data;
    const set = d.settings;
    const s = el('div', 'scr settings');
    const p = el('div', 'panel set-card');
    p.appendChild(txt('h2', '', 'SETTINGS'));
    const changed = () => {
      store.save();
      this.h.settingsChanged();
    };
    const slider = (label: string, get: () => number, put: (v: number) => void, min = 0, max = 1, step = 0.05, show = (v: number) => Math.round(v * 100) + '%') => {
      const row = el('label', 'set-row');
      const val = txt('span', 'set-val', show(get()));
      const lab = el('span', 'set-lbl');
      lab.append(txt('span', '', label), val);
      const inp = el('input', 'range');
      inp.type = 'range';
      inp.min = String(min);
      inp.max = String(max);
      inp.step = String(step);
      inp.value = String(get());
      inp.addEventListener('input', () => {
        put(Number(inp.value));
        val.textContent = show(Number(inp.value));
        changed();
      });
      row.append(lab, inp);
      return row;
    };
    const toggle = (label: string, get: () => boolean, put: (v: boolean) => void) => {
      const row = el('div', 'set-row tog');
      row.appendChild(txt('span', 'set-lbl', label));
      const b = el('button', 'switch' + (get() ? ' on' : ''));
      b.type = 'button';
      b.setAttribute('role', 'switch');
      b.setAttribute('aria-checked', String(get()));
      b.setAttribute('aria-label', label);
      b.addEventListener('click', () => {
        audio.unlock();
        audio.click();
        put(!get());
        b.classList.toggle('on', get());
        b.setAttribute('aria-checked', String(get()));
        changed();
      });
      row.appendChild(b);
      return row;
    };
    p.appendChild(slider('Music', () => set.music, (v) => (set.music = v)));
    p.appendChild(slider('Sound effects', () => set.sfx, (v) => (set.sfx = v)));
    p.appendChild(slider('Screen shake', () => set.shake, (v) => (set.shake = v)));
    p.appendChild(slider('Drag speed', () => set.sensitivity, (v) => (set.sensitivity = v), 0.5, 2, 0.05, (v) => v.toFixed(2) + 'x'));
    p.appendChild(toggle('Vibration', () => set.vibrate, (v) => (set.vibrate = v)));
    p.appendChild(toggle('Buttons on the other side', () => set.leftHanded, (v) => (set.leftHanded = v)));
    p.appendChild(toggle('Show FPS', () => set.showFps, (v) => (set.showFps = v)));
    // graphics quality
    const q = el('div', 'set-row seg-row');
    q.appendChild(txt('span', 'set-lbl', 'Graphics'));
    const seg = el('div', 'seg');
    for (const opt of ['auto', 'low', 'medium', 'high'] as Quality[]) {
      const b = el('button', 'seg-b' + (set.quality === opt ? ' on' : ''));
      b.type = 'button';
      b.textContent = opt[0].toUpperCase() + opt.slice(1);
      b.addEventListener('click', () => {
        audio.click();
        set.quality = opt;
        for (const c of Array.from(seg.children)) c.classList.toggle('on', c === b);
        changed();
      });
      seg.appendChild(b);
    }
    q.appendChild(seg);
    p.appendChild(q);
    // save tools
    const sv = el('div', 'save-tools');
    sv.appendChild(txt('div', 'set-sub', 'Your progress'));
    sv.appendChild(txt('p', 'set-help', 'Progress saves on this device. Copy your save code to keep it safe or move it to another device.'));
    const row = el('div', 'btn-row wrap');
    row.appendChild(button('Copy save code', 'blue', () => this.copySave(), 'copy'));
    row.appendChild(button('Load save code', 'blue', () => this.loadSave(), 'retry'));
    row.appendChild(
      button('Reset', 'pink', async () => {
        const ok = await this.confirm('Reset progress?', 'This deletes all your stars, confetti and upgrades on this device. It cannot be undone.', 'Reset');
        if (ok) {
          store.reset();
          this.h.saveReplaced();
          this.toast('Progress reset.');
          this.openSettings('settings');
        }
      }),
    );
    sv.appendChild(row);
    p.appendChild(sv);
    p.appendChild(button('Done', 'yellow big', () => this.closeSettings(), 'check'));
    s.appendChild(p);
    this.mount('settings', s);
  }

  private closeSettings(): void {
    switch (this.settingsReturn) {
      case 'pause':
        this.openPause(this.pauseDef);
        break;
      case 'map':
        this.openMap();
        break;
      case 'workshop':
        this.openWorkshop();
        break;
      case 'results':
        if (this.lastResult) this.openResults(this.lastResult);
        else this.openMap();
        break;
      default:
        this.openTitle();
    }
  }

  private copySave(): void {
    const code = store.exportCode();
    const done = () => this.toast('Save code copied!');
    try {
      if (navigator.clipboard?.writeText) {
        navigator.clipboard.writeText(code).then(done, () => this.showCode(code));
        return;
      }
    } catch {
      /* fall through */
    }
    this.showCode(code);
  }

  private showCode(code: string): void {
    const back = el('div', 'modal-back');
    const box = el('div', 'panel modal');
    box.appendChild(txt('h2', '', 'Your save code'));
    box.appendChild(txt('p', 'modal-text', 'Select it all and copy it somewhere safe.'));
    const ta = el('textarea', 'code');
    ta.value = code;
    ta.readOnly = true;
    box.appendChild(ta);
    const row = el('div', 'btn-row');
    row.appendChild(button('Done', 'yellow', () => back.remove()));
    box.appendChild(row);
    back.appendChild(box);
    this.overlay.appendChild(back);
    setTimeout(() => {
      ta.focus();
      ta.select();
    }, 50);
  }

  private loadSave(): void {
    const back = el('div', 'modal-back');
    const box = el('div', 'panel modal');
    box.appendChild(txt('h2', '', 'Load a save code'));
    box.appendChild(txt('p', 'modal-text', 'Paste a code that starts with POPSTORM1. It replaces the progress on this device.'));
    const ta = el('textarea', 'code');
    ta.placeholder = 'POPSTORM1:…';
    box.appendChild(ta);
    const row = el('div', 'btn-row');
    row.appendChild(button('Cancel', 'ghost', () => back.remove()));
    row.appendChild(
      button('Load', 'yellow', () => {
        if (store.importCode(ta.value)) {
          back.remove();
          this.h.saveReplaced();
          this.toast('Save loaded!');
          this.openSettings('settings');
        } else {
          audio.deny();
          this.toast("That code didn't work. Check that you copied all of it.", 3000);
        }
      }),
    );
    box.appendChild(row);
    back.appendChild(box);
    this.overlay.appendChild(back);
  }
}
