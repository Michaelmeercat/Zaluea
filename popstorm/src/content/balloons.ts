import type { BalloonKind, DamageType } from '../sim/types';

export interface BalloonDef {
  name: string;
  hp: number;
  r: number; // collision radius (world units)
  scale: number; // render scale
  value: number; // confetti
  breeze: number; // breeze stolen if it escapes
  resist?: Partial<Record<DamageType, number>>; // damage multipliers
  contact?: boolean; // hurts the hero on touch
  flee?: boolean; // leaves the screen without stealing breeze
  heavy?: boolean;
}

export const LATEX_COLORS = [0xff4d6d, 0xff8c42, 0xffd23f, 0x3ddc97, 0x4cc9f0, 0x7b6cff, 0xff6fd8];

export const BALLOONS: Record<BalloonKind, BalloonDef> = {
  bobber: { name: 'Bobber', hp: 1, r: 0.78, scale: 0.92, value: 1, breeze: 1.5 },
  nester: { name: 'Nester', hp: 1, r: 1.02, scale: 0.78, value: 2, breeze: 2 },
  zipper: { name: 'Zipper', hp: 2, r: 0.72, scale: 1, value: 2, breeze: 1.5 },
  splitter: { name: 'Splitter', hp: 4, r: 1.35, scale: 1.55, value: 1, breeze: 4 },
  popper: { name: 'Popper', hp: 2, r: 0.84, scale: 0.98, value: 2, breeze: 1.5 },
  gift: { name: 'Gift Balloon', hp: 3, r: 0.88, scale: 0.95, value: 3, breeze: 0, flee: true },
  golden: { name: 'Golden Balloon', hp: 10, r: 0.85, scale: 0.98, value: 40, breeze: 0, flee: true },
  pup: { name: 'Balloon Pup', hp: 5, r: 1.05, scale: 1, value: 8, breeze: 5, contact: true },
  duck: { name: 'Rubber Ducky', hp: 22, r: 1.55, scale: 1.6, value: 25, breeze: 8, contact: true, heavy: true, resist: { sharp: 0.6 } },
  lifter: { name: 'Lifter', hp: 1, r: 0.74, scale: 0.86, value: 2, breeze: 0 },
  duckling: { name: 'Duckling', hp: 1, r: 0.66, scale: 0.75, value: 1, breeze: 1 },
  dummy: { name: 'Practice Dummy', hp: 999999, r: 0.95, scale: 1.1, value: 0, breeze: 0 },
};

export const SPLITTER_TIERS = [
  { hp: 1, r: 0.74, scale: 0.86, breeze: 1.5 },
  { hp: 2, r: 1.02, scale: 1.18, breeze: 2.5 },
  { hp: 4, r: 1.35, scale: 1.55, breeze: 4 },
];

export const SPLITTER_COLOR = 0xa66cff;
export const POPPER_COLOR = 0xffb703;
export const GOLD_COLOR = 0xffc93c;
export const DUCKLING_COLOR = 0xffe14d;
