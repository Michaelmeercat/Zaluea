// Progression rules: star checks, rewards, unlocks and what is open on the map.
import { GEAR, type FamilyId, type SlotId } from '../content/gear';
import { WORLD1_MAP, STAGES } from '../content/stages';
import type { StarRule } from '../sim/stagedef';
import { MAX_BREEZE, type StageStats } from '../sim/world';
import type { SaveData, StageSave } from './save';

export interface StarContext {
  cleared: boolean;
  stats: StageStats;
  hearts: number;
}

export function starMet(r: StarRule, c: StarContext): boolean {
  const s = c.stats;
  if (!c.cleared && r.kind !== 'pops' && r.kind !== 'goldens') return false;
  switch (r.kind) {
    case 'clear':
      return c.cleared;
    case 'popPct':
      return s.total > 0 && s.popped / s.total >= r.pct - 1e-6;
    case 'noHits':
      return s.hits === 0;
    case 'golden':
      return s.goldens > 0;
    case 'rescuePct':
      return s.cargoTotal > 0 ? s.rescued / s.cargoTotal >= r.pct - 1e-6 : true;
    case 'breeze':
      return s.breezeMin / MAX_BREEZE >= r.pct - 1e-6;
    case 'bossTime':
      return s.bossTime > 0 && s.bossTime <= r.sec;
    case 'hearts':
      return c.hearts >= r.n;
    case 'pops':
      return c.cleared && s.popped >= r.n;
    case 'goldens':
      return c.cleared && s.goldens >= r.n;
  }
}

export function stageSave(d: SaveData, id: string): StageSave {
  let s = d.stages[id];
  if (!s) {
    s = { cleared: false, stars: [false, false, false], bestPct: 0, golden: false, plays: 0 };
    d.stages[id] = s;
  }
  return s;
}

export function starCount(d: SaveData): number {
  let n = 0;
  for (const st of STAGES) {
    const s = d.stages[st.id];
    if (s) n += s.stars.filter(Boolean).length;
  }
  return n;
}

export const MAX_STARS = STAGES.length * 3;

export function stageUnlocked(d: SaveData, id: string): boolean {
  const node = WORLD1_MAP.find((n) => n.id === id);
  if (!node) return false;
  if (node.requiresGolden) return !!d.stages[node.requiresGolden]?.golden;
  if (!node.requires) return true;
  return !!d.stages[node.requires]?.cleared;
}

/** The next stage the player should play (for the map's "next" marker). */
export function nextStage(d: SaveData): string {
  for (const n of WORLD1_MAP) {
    if (n.requiresGolden) continue;
    if (stageUnlocked(d, n.id) && !d.stages[n.id]?.cleared) return n.id;
  }
  return '1-6';
}

export function slotUnlocked(d: SaveData, slot: SlotId): boolean {
  if (slot === 'main') return true;
  if (slot === 'podL') return !!d.flags.podL;
  if (slot === 'podR') return !!d.flags.podR;
  return !!d.flags.backpack;
}

export function slotUnlockText(slot: SlotId): string {
  if (slot === 'podL') return 'Clear 1-3 to unlock';
  if (slot === 'podR') return 'Clear 1-5 to unlock';
  if (slot === 'backpack') return 'Beat Big Bobbina (1-6) to unlock';
  return '';
}

function give(d: SaveData, fam: FamilyId): void {
  const g = d.gear[fam];
  if (g) g.owned = true;
  else d.gear[fam] = { owned: true, nodes: {}, path: 'A' };
}

export interface Unlock {
  title: string;
  text: string;
}

/** Apply first-clear unlocks for a stage. Returns what was unlocked. */
export function applyUnlocks(d: SaveData, id: string): Unlock[] {
  const out: Unlock[] = [];
  if (id === '1-2' && !d.flags.workshop) {
    d.flags.workshop = true;
    out.push({ title: 'Workshop open!', text: 'Spend confetti on upgrades for your Quill Blaster.' });
  }
  if (id === '1-3' && !d.flags.podL) {
    d.flags.podL = true;
    give(d, 'needle');
    if (!d.loadout.podL && d.loadout.podR !== 'needle') d.loadout.podL = 'needle';
    out.push({ title: 'New gear: ' + GEAR.needle.name, text: 'A wing pod that shoots needles on its own. It is on your left wing.' });
  }
  if (id === '1-5' && !d.flags.podR) {
    d.flags.podR = true;
    give(d, 'frost');
    if (!d.loadout.podR && d.loadout.podL !== 'frost') d.loadout.podR = 'frost';
    out.push({ title: 'New gear: ' + GEAR.frost.name, text: 'Sprays freezing mist that slows balloons. It is on your right wing.' });
  }
  if (id === '1-6' && !d.flags.backpack) {
    d.flags.backpack = true;
    give(d, 'missile');
    if (!d.loadout.backpack) d.loadout.backpack = 'missile';
    out.push({ title: 'New gear: ' + GEAR.missile.name, text: 'Homing missiles fire from your backpack every few seconds.' });
    out.push({ title: 'World 1 complete!', text: 'Sunset Canyon is coming in the next update.' });
  }
  return out;
}

/** Which families can go in a slot (owned ones only). */
export function familiesFor(d: SaveData, slot: SlotId): FamilyId[] {
  const kind = slot === 'main' ? 'main' : slot === 'backpack' ? 'backpack' : 'pod';
  return (Object.keys(GEAR) as FamilyId[]).filter((f) => GEAR[f].slot === kind && d.gear[f]?.owned);
}

/** Put a family in a slot. A pod family can only be on one wing at a time. */
export function equip(d: SaveData, slot: SlotId, fam: FamilyId | null): void {
  const l = d.loadout;
  if (slot === 'main') {
    if (fam) l.main = fam;
    return;
  }
  if (slot === 'backpack') {
    l.backpack = fam;
    return;
  }
  const other = slot === 'podL' ? 'podR' : 'podL';
  if (fam && l[other] === fam) l[other] = l[slot];
  l[slot] = fam;
}
