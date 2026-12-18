// Stage description format (data lives in content/stages.ts).
import type { BalloonKind, MoveType, PowerUpId } from './types';

export type Formation = 'line' | 'vee' | 'grid' | 'column' | 'random' | 'arc' | 'ring' | 'stream' | 'cluster' | 'single';
export type Entry = 'top' | 'below' | 'left' | 'right';

export interface WaveSpec {
  kind: BalloonKind;
  count: number;
  formation: Formation;
  enter?: Entry;
  x?: number; // normalized center x (-1..1)
  z?: number; // normalized z for 'below', 'left', 'right' entries
  spacing?: number; // normalized spacing between members
  rows?: number;
  speed?: number; // normalized speed
  bob?: number;
  interval?: number; // seconds between members (stream)
  move?: MoveType;
  path?: number[]; // normalized control points for 'path' mover
  pathDur?: number;
  color?: number | 'rainbow' | 'random';
  tier?: number;
  powerup?: PowerUpId;
  hold?: number; // hover time for heavies
  spread?: number; // random spread for 'random'
}

export type StageEvent =
  | { t: number; type: 'wave'; spec: WaveSpec }
  | { t: number; type: 'tip'; text: string; touch?: string; dur?: number }
  | { t: number; type: 'banner'; text: string; sub?: string; style?: 'stage' | 'boss' | 'warn' }
  | { t: number; type: 'lifter'; cargo: 'sheep' | 'barn'; x: number; z: number; n: number; speed?: number }
  | { t: number; type: 'waitClear'; max?: number }
  | { t: number; type: 'boss'; boss: 'duke' | 'bobbina' };

export type StarRule =
  | { kind: 'clear' }
  | { kind: 'popPct'; pct: number }
  | { kind: 'noHits' }
  | { kind: 'golden' }
  | { kind: 'rescuePct'; pct: number }
  | { kind: 'breeze'; pct: number }
  | { kind: 'bossTime'; sec: number }
  | { kind: 'hearts'; n: number }
  | { kind: 'pops'; n: number }
  | { kind: 'goldens'; n: number };

export interface StageDef {
  id: string;
  num: string;
  name: string;
  type: 'sweep' | 'rescue' | 'defend' | 'bonus' | 'boss';
  blurb: string;
  music: 'meadow' | 'boss' | 'bonus';
  stars: [StarRule, StarRule, StarRule];
  events: StageEvent[];
  breezeMul?: number;
  breezeLabel?: string;
  noFail?: boolean; // bonus stages
  duration?: number; // bonus: ends after this many seconds
  seed: number;
  clearBonus: number;
}

export function starText(r: StarRule): string {
  switch (r.kind) {
    case 'clear':
      return 'Clear the stage';
    case 'popPct':
      return `Pop ${Math.round(r.pct * 100)}% of the balloons`;
    case 'noHits':
      return "Don't get hit";
    case 'golden':
      return 'Pop the Golden Balloon';
    case 'rescuePct':
      return r.pct >= 1 ? 'Rescue every animal' : `Rescue ${Math.round(r.pct * 100)}% of the animals`;
    case 'breeze':
      return `Keep the orchard above ${Math.round(r.pct * 100)}%`;
    case 'bossTime':
      return `Beat the boss in under ${r.sec}s`;
    case 'hearts':
      return `Finish with ${r.n}+ hearts`;
    case 'pops':
      return `Pop ${r.n} balloons`;
    case 'goldens':
      return `Pop ${r.n} Golden Balloons`;
  }
}
