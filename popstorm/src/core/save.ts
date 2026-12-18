// Save data: kept in localStorage when available, mirrored to the artifact's
// private per-player database when the game runs as a claude.ai artifact, and
// exportable as a copy/paste code (school devices often wipe browser data).
import type { FamilyId, NodeId } from '../content/gear';

export type Quality = 'auto' | 'low' | 'medium' | 'high';

export interface Settings {
  music: number;
  sfx: number;
  vibrate: boolean;
  shake: number;
  quality: Quality;
  sensitivity: number;
  showFps: boolean;
  leftHanded: boolean;
}

export interface GearSave {
  owned: boolean;
  nodes: Partial<Record<NodeId, boolean>>;
  path: 'A' | 'B';
}

export interface StageSave {
  cleared: boolean;
  stars: [boolean, boolean, boolean];
  bestPct: number;
  golden: boolean;
  plays: number;
}

export interface Loadout {
  main: FamilyId;
  podL: FamilyId | null;
  podR: FamilyId | null;
  backpack: FamilyId | null;
}

export interface SaveData {
  v: number;
  savedAt: number;
  confetti: number;
  pins: number;
  totalPops: number;
  totalConfetti: number;
  stages: Record<string, StageSave>;
  flags: Record<string, boolean>;
  gear: Partial<Record<FamilyId, GearSave>>;
  loadout: Loadout;
  settings: Settings;
}

const KEY = 'popstorm.save.v1';

export function defaultSettings(): Settings {
  return { music: 0.55, sfx: 0.85, vibrate: true, shake: 1, quality: 'auto', sensitivity: 1, showFps: false, leftHanded: false };
}

export function defaultSave(): SaveData {
  return {
    v: 1,
    savedAt: 0,
    confetti: 0,
    pins: 0,
    totalPops: 0,
    totalConfetti: 0,
    stages: {},
    flags: {},
    gear: { quill: { owned: true, nodes: {}, path: 'A' } },
    loadout: { main: 'quill', podL: null, podR: null, backpack: null },
    settings: defaultSettings(),
  };
}

function isObj(v: unknown): v is Record<string, any> {
  return !!v && typeof v === 'object' && !Array.isArray(v);
}

/** Merge unknown JSON into a well-formed save (tolerates old or partial data). */
export function sanitize(raw: unknown): SaveData {
  const d = defaultSave();
  if (!isObj(raw)) return d;
  const num = (v: unknown, def: number) => (typeof v === 'number' && isFinite(v) ? v : def);
  d.savedAt = num(raw.savedAt, 0);
  d.confetti = Math.max(0, num(raw.confetti, 0));
  d.pins = Math.max(0, num(raw.pins, 0));
  d.totalPops = num(raw.totalPops, 0);
  d.totalConfetti = num(raw.totalConfetti, 0);
  if (isObj(raw.stages)) {
    for (const [k, s] of Object.entries(raw.stages)) {
      if (!isObj(s)) continue;
      const st = Array.isArray(s.stars) ? s.stars : [];
      d.stages[k] = {
        cleared: !!s.cleared,
        stars: [!!st[0], !!st[1], !!st[2]],
        bestPct: num(s.bestPct, 0),
        golden: !!s.golden,
        plays: num(s.plays, 0),
      };
    }
  }
  if (isObj(raw.flags)) for (const [k, v] of Object.entries(raw.flags)) d.flags[k] = !!v;
  if (isObj(raw.gear)) {
    for (const [k, g] of Object.entries(raw.gear)) {
      if (!isObj(g)) continue;
      const nodes: Partial<Record<NodeId, boolean>> = {};
      if (isObj(g.nodes)) for (const [n, v] of Object.entries(g.nodes)) if (v) nodes[n as NodeId] = true;
      (d.gear as any)[k] = { owned: !!g.owned, nodes, path: g.path === 'B' ? 'B' : 'A' };
    }
  }
  d.gear.quill = d.gear.quill ?? { owned: true, nodes: {}, path: 'A' };
  d.gear.quill.owned = true;
  if (isObj(raw.loadout)) {
    const l = raw.loadout;
    const fam = (v: unknown): FamilyId | null => (v === 'quill' || v === 'needle' || v === 'frost' || v === 'missile' ? v : null);
    d.loadout = { main: fam(l.main) ?? 'quill', podL: fam(l.podL), podR: fam(l.podR), backpack: fam(l.backpack) };
  }
  if (isObj(raw.settings)) {
    const s = raw.settings;
    const def = defaultSettings();
    d.settings = {
      music: Math.min(1, Math.max(0, num(s.music, def.music))),
      sfx: Math.min(1, Math.max(0, num(s.sfx, def.sfx))),
      vibrate: s.vibrate === undefined ? def.vibrate : !!s.vibrate,
      shake: Math.min(1, Math.max(0, num(s.shake, def.shake))),
      quality: s.quality === 'low' || s.quality === 'medium' || s.quality === 'high' ? s.quality : 'auto',
      sensitivity: Math.min(2, Math.max(0.4, num(s.sensitivity, def.sensitivity))),
      showFps: !!s.showFps,
      leftHanded: !!s.leftHanded,
    };
  }
  return d;
}

function progressScore(d: SaveData): number {
  let s = d.totalConfetti + d.pins * 1000;
  for (const st of Object.values(d.stages)) s += (st.cleared ? 500 : 0) + st.stars.filter(Boolean).length * 200;
  return s;
}

export class SaveStore {
  data: SaveData = defaultSave();
  private canLocal = false;
  private cloudDoc: any = null;
  private cloudBusy = false;
  private cloudDirty = false;
  private cloudTimer: number | null = null;
  /** Called when a newer save arrives from the cloud. */
  onExternalLoad: (() => void) | null = null;

  load(initial?: unknown): void {
    try {
      const k = '__ps_test';
      localStorage.setItem(k, '1');
      localStorage.removeItem(k);
      this.canLocal = true;
    } catch {
      this.canLocal = false;
    }
    let raw: unknown = null;
    if (this.canLocal) {
      try {
        const s = localStorage.getItem(KEY);
        if (s) raw = JSON.parse(s);
      } catch {
        raw = null;
      }
    }
    this.data = sanitize(raw);
    // Hot-reload snapshot from the artifact runtime (keeps progress across republishes).
    if (isObj(initial) && isObj((initial as any).save)) {
      const hot = sanitize((initial as any).save);
      if (hot.savedAt > this.data.savedAt) this.data = hot;
    }
    try {
      (window as any).claude?.hot?.snapshot?.(() => ({ save: this.data }));
    } catch {
      /* not running as an artifact */
    }
  }

  save(): void {
    this.data.savedAt = Date.now();
    if (this.canLocal) {
      try {
        localStorage.setItem(KEY, JSON.stringify(this.data));
      } catch {
        /* storage full or blocked */
      }
    }
    this.queueCloud();
  }

  /** Connect the artifact's private per-player database, if available. */
  async attachCloud(): Promise<void> {
    const c = (window as any).claude;
    if (!c || typeof c.use !== 'function') return;
    try {
      const [db, user] = await Promise.all([c.use('db'), c.use('user')]);
      if (!db || !user) return;
      const id = await user.id();
      if (!id) return;
      const doc = db.doc(`data/users/${id}/popstorm`);
      const snap = await doc.get();
      this.cloudDoc = doc;
      if (snap && snap.exists) {
        const remoteRaw = snap.data();
        let remote: SaveData | null = null;
        try {
          remote = sanitize(typeof remoteRaw?.json === 'string' ? JSON.parse(remoteRaw.json) : null);
        } catch {
          remote = null;
        }
        if (remote && (remote.savedAt > this.data.savedAt || progressScore(remote) > progressScore(this.data) + 2000)) {
          if (progressScore(remote) >= progressScore(this.data) - 500) {
            this.data = remote;
            if (this.canLocal) {
              try {
                localStorage.setItem(KEY, JSON.stringify(this.data));
              } catch {
                /* ignore */
              }
            }
            this.onExternalLoad?.();
            return;
          }
        }
        if (this.data.savedAt > (remote?.savedAt ?? 0)) this.queueCloud();
      } else if (this.data.savedAt > 0 && snap && snap.metadata?.fromCache === false) {
        // only seed the cloud copy when the server has confirmed there is none
        this.queueCloud();
      }
    } catch {
      this.cloudDoc = null;
    }
  }

  private queueCloud(): void {
    if (!this.cloudDoc) return;
    this.cloudDirty = true;
    if (this.cloudTimer !== null) return;
    this.cloudTimer = window.setTimeout(() => {
      this.cloudTimer = null;
      void this.flushCloud();
    }, 1500);
  }

  private async flushCloud(): Promise<void> {
    if (!this.cloudDoc || this.cloudBusy || !this.cloudDirty) return;
    this.cloudBusy = true;
    this.cloudDirty = false;
    try {
      await this.cloudDoc.set({ json: JSON.stringify(this.data), savedAt: this.data.savedAt });
    } catch {
      /* will retry on next save */
    } finally {
      this.cloudBusy = false;
      if (this.cloudDirty) this.queueCloud();
    }
  }

  exportCode(): string {
    const json = JSON.stringify(this.data);
    const b64 = btoa(unescape(encodeURIComponent(json)));
    return 'POPSTORM1:' + b64;
  }

  importCode(code: string): boolean {
    try {
      const trimmed = code.trim();
      if (!trimmed.startsWith('POPSTORM1:')) return false;
      const json = decodeURIComponent(escape(atob(trimmed.slice('POPSTORM1:'.length))));
      const parsed = JSON.parse(json);
      this.data = sanitize(parsed);
      this.save();
      return true;
    } catch {
      return false;
    }
  }

  reset(): void {
    const settings = this.data.settings;
    this.data = defaultSave();
    this.data.settings = settings;
    this.save();
  }
}

export const store = new SaveStore();
