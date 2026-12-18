// Gear families and their upgrade trees (T1 -> T2 -> Path A or B -> T5).
import type { DamageType } from '../sim/types';

export type NodeId = 't1' | 't2' | 'a3' | 'a4' | 'a5' | 'b3' | 'b4' | 'b5';
export const NODE_ORDER: NodeId[] = ['t1', 't2', 'a3', 'a4', 'a5', 'b3', 'b4', 'b5'];

export type FamilyId = 'quill' | 'needle' | 'frost' | 'missile';
export type SlotKind = 'main' | 'pod' | 'backpack';
export type SlotId = 'main' | 'podL' | 'podR' | 'backpack';

export interface GearNode {
  id: NodeId;
  name: string;
  desc: string;
  cost: number;
  pins: number;
}

export interface GearFamily {
  id: FamilyId;
  slot: SlotKind;
  name: string;
  type: DamageType;
  blurb: string;
  color: string;
  pathA: { name: string; desc: string };
  pathB: { name: string; desc: string };
  nodes: Record<NodeId, GearNode>;
}

function nodes(list: [NodeId, string, string][]): Record<NodeId, GearNode> {
  const cost: Record<NodeId, [number, number]> = {
    t1: [100, 0],
    t2: [250, 0],
    a3: [600, 0],
    a4: [1500, 0],
    a5: [3500, 1],
    b3: [600, 0],
    b4: [1500, 0],
    b5: [3500, 1],
  };
  const out = {} as Record<NodeId, GearNode>;
  for (const [id, name, desc] of list) out[id] = { id, name, desc, cost: cost[id][0], pins: cost[id][1] };
  return out;
}

export const GEAR: Record<FamilyId, GearFamily> = {
  quill: {
    id: 'quill',
    slot: 'main',
    name: 'Quill Blaster',
    type: 'sharp',
    blurb: 'Fast, reliable quills that fly toward your target.',
    color: '#ffcf70',
    pathA: { name: 'Fanfire', desc: 'Wide spreads that cover the whole sky.' },
    pathB: { name: 'Railquill', desc: 'Piercing speed that punches through lines and armor.' },
    nodes: nodes([
      ['t1', 'Quick Quills', '+25% fire rate.'],
      ['t2', 'Barbed Tips', 'Quills pop 1 more balloon before stopping.'],
      ['a3', 'Triple Fan', 'Fire 3 quills in a fan.'],
      ['a4', 'Five-Way', 'Fire 5 quills in a wide fan, a little faster.'],
      ['a5', 'Porcupine Rain', 'LEGENDARY: every quill bursts into 3 more when it pops a balloon.'],
      ['b3', 'Supersonic', 'Quills fly twice as fast and pop 3 more balloons.'],
      ['b4', 'Tungsten Tips', 'Double damage, and armor no longer slows your quills.'],
      ['b5', 'Hyper Rail', 'LEGENDARY: every 6th shot is a rail that pierces across the whole screen.'],
    ]),
  },
  needle: {
    id: 'needle',
    slot: 'pod',
    name: 'Needle Pod',
    type: 'sharp',
    blurb: 'A wing pod that aims needles at nearby balloons all by itself.',
    color: '#8fe3ff',
    pathA: { name: 'Gatling', desc: 'More needles, faster and faster.' },
    pathB: { name: 'Sniper', desc: 'Picks off the toughest targets with huge hits.' },
    nodes: nodes([
      ['t1', 'Quick Load', '+30% fire rate.'],
      ['t2', 'Long Needles', 'Needles pop 1 more balloon.'],
      ['a3', 'Twin Needles', 'Fires 2 needles at once.'],
      ['a4', 'Spin-Up', 'Fires faster and faster while shooting.'],
      ['a5', 'Needle Storm', 'LEGENDARY: a storm of needles, 30 per second.'],
      ['b3', 'Marksman', 'Aims at the toughest balloon. 3x damage.'],
      ['b4', 'Crit Tips', '25% chance to land a 3x critical hit.'],
      ['b5', 'Deadeye', 'LEGENDARY: 10x damage to heavies and bosses.'],
    ]),
  },
  frost: {
    id: 'frost',
    slot: 'pod',
    name: 'Frost Pod',
    type: 'frost',
    blurb: 'Sprays freezing mist that slows balloons down.',
    color: '#bdf0ff',
    pathA: { name: 'Deep Freeze', desc: 'Freeze balloons solid, then shatter them.' },
    pathB: { name: 'Blizzard', desc: 'Slow down the whole sky.' },
    nodes: nodes([
      ['t1', 'Long Spray', 'A longer frost cone.'],
      ['t2', 'Flash Chill', 'Chills balloons twice as fast.'],
      ['a3', 'Freeze Solid', 'Chilled balloons freeze solid and take +50% damage.'],
      ['a4', 'Shatter', 'Frozen balloons shatter when popped, hitting balloons nearby.'],
      ['a5', 'Absolute Zero', 'LEGENDARY: shards freeze other balloons, setting off chain reactions.'],
      ['b3', 'Cold Aura', 'Balloons near you are slowed.'],
      ['b4', 'Ice Wind', 'The aura also slows enemy shots.'],
      ['b5', 'Whiteout', 'LEGENDARY: everything on screen moves 40% slower.'],
    ]),
  },
  missile: {
    id: 'missile',
    slot: 'backpack',
    name: 'Missile Rack',
    type: 'blast',
    blurb: 'A backpack that fires homing missiles every few seconds.',
    color: '#ff9a62',
    pathA: { name: 'Swarm Rack', desc: 'Lots and lots of little missiles.' },
    pathB: { name: 'Heavy Payload', desc: 'Fewer, much bigger booms.' },
    nodes: nodes([
      ['t1', 'Extra Missile', '+1 missile per salvo.'],
      ['t2', 'Fast Reload', 'Salvos come every 3 seconds.'],
      ['a3', 'Double Salvo', 'Twice as many mini-missiles.'],
      ['a4', 'Cluster Tips', 'Missiles split in two when they hit.'],
      ['a5', 'Micro-Missile Hive', 'LEGENDARY: 24 mini-missiles per salvo.'],
      ['b3', 'Big Missile', 'One huge missile with a big blast.'],
      ['b4', 'Heavy Blast', '+50% blast damage and size.'],
      ['b5', 'Pop Nuke', 'LEGENDARY: a blast across the whole screen every 15 seconds.'],
    ]),
  },
};

export const SLOT_LABEL: Record<SlotId, string> = {
  main: 'Main Weapon',
  podL: 'Left Wing Pod',
  podR: 'Right Wing Pod',
  backpack: 'Backpack',
};

export function slotKind(slot: SlotId): SlotKind {
  return slot === 'main' ? 'main' : slot === 'backpack' ? 'backpack' : 'pod';
}

/** Can this node be bought, given what is already owned? */
export function nodeAvailable(owned: Partial<Record<NodeId, boolean>>, id: NodeId): boolean {
  if (owned[id]) return false;
  switch (id) {
    case 't1':
      return true;
    case 't2':
      return !!owned.t1;
    case 'a3':
    case 'b3':
      return !!owned.t2;
    case 'a4':
      return !!owned.a3;
    case 'a5':
      return !!owned.a4;
    case 'b4':
      return !!owned.b3;
    case 'b5':
      return !!owned.b4;
  }
}

export function pathOf(id: NodeId): 'A' | 'B' | null {
  return id[0] === 'a' ? 'A' : id[0] === 'b' ? 'B' : null;
}
