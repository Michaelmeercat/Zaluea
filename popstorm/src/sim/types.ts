// Shared simulation types. The simulation is plain TypeScript (no Three.js):
// it works on the flat "action plane" in rig-local coordinates where -Z is
// forward (up the screen) and +Z is toward the camera (down the screen).

export type DamageType = 'sharp' | 'blast' | 'heat' | 'shock' | 'frost';

export type BalloonKind =
  | 'bobber'
  | 'nester'
  | 'zipper'
  | 'splitter'
  | 'popper'
  | 'gift'
  | 'golden'
  | 'pup'
  | 'duck'
  | 'lifter'
  | 'duckling'
  | 'dummy';

export type MoveType = 'drift' | 'path' | 'zip' | 'hover' | 'flee' | 'chase' | 'free' | 'ring' | 'still' | 'group';

export type PowerUpId = 'frenzy' | 'bubble' | 'heart' | 'popbomb' | 'giant' | 'slowmo' | 'golden';

export interface Balloon {
  id: number;
  alive: boolean;
  kind: BalloonKind;
  // normalized position (-1..1 across the playfield) and velocity (units/s)
  nx: number;
  nz: number;
  nvx: number;
  nvz: number;
  // world position (rig space) + previous (for interpolation)
  x: number;
  z: number;
  px: number;
  pz: number;
  r: number;
  scale: number;
  hp: number;
  maxHp: number;
  shell: number; // nester outer layer
  tier: number; // splitter size
  color: number;
  age: number;
  flash: number;
  rise: number; // >0 while rising up from the islands (can't be hit)
  riseDur: number;
  move: MoveType;
  t: number; // mover time (scaled by slow effects)
  sx: number; // spawn origin (normalized)
  sz: number;
  a: number; // mover params
  b: number;
  c: number;
  d: number;
  path: number[] | null; // normalized control points [x0,z0,x1,z1,...]
  state: number;
  stateT: number;
  heading: number;
  value: number;
  breeze: number;
  contact: boolean;
  flee: boolean;
  group: number; // lifter group
  slow: number; // seconds of slow remaining
  chill: number; // frost build-up 0..1
  frozen: number; // seconds frozen
  stamp: number; // collision query stamp
  wob: number; // squash/stretch impulse
  hitDir: number;
  powerup: PowerUpId | null;
  missileLock: number; // missiles currently homing on this balloon
  counts: boolean; // counts toward the stage's pop percentage
  y: number; // render height offset (rising from the islands, bobbing)
}

export type ShotKind = 'quill' | 'mini' | 'needle' | 'missile' | 'shard' | 'storm';

export interface Shot {
  id: number;
  alive: boolean;
  kind: ShotKind;
  x: number;
  z: number;
  px: number;
  pz: number;
  vx: number;
  vz: number;
  r: number;
  dmg: number;
  pierce: number;
  life: number;
  maxLife: number;
  dtype: DamageType;
  hits: number[]; // ids already hit (pierce)
  split: boolean; // porcupine rain
  ignoreResist: boolean;
  crit: number; // crit chance
  critMul: number;
  heavyMul: number; // bonus vs heavies/bosses
  target: number; // homing target id (-1 none)
  turn: number; // homing turn rate
  blast: number; // explosion radius on hit (0 = none)
  blastDmg: number;
  splitOnHit: number; // missiles that split
  freezeOnHit: boolean;
  big: boolean;
  tref: Balloon | null; // homing target
  tboss: boolean; // homing on the boss
  quiet: boolean; // no hit sparks (damage over time)
}

export type EnemyShotKind = 'gumball' | 'ring' | 'bigball';

export interface EnemyShot {
  alive: boolean;
  kind: EnemyShotKind;
  x: number;
  z: number;
  px: number;
  pz: number;
  vx: number;
  vz: number;
  r: number;
  life: number;
  grow: number; // rings grow over time
  age: number;
}

export interface Pickup {
  alive: boolean;
  kind: PowerUpId;
  x: number;
  z: number;
  px: number;
  pz: number;
  vx: number;
  vz: number;
  age: number;
}

export interface Cargo {
  alive: boolean;
  id: number;
  group: number;
  kind: 'sheep' | 'barn';
  x: number;
  z: number;
  px: number;
  pz: number;
  falling: number; // >0 once released (parachuting)
  lost: boolean;
  y: number;
}

export interface Bounds {
  halfW: number; // gameplay half width (x)
  zTop: number; // far edge (negative)
  zBottom: number; // near edge (positive)
  zMid: number;
  halfD: number;
  visHalfWTop: number; // visible half width at the top edge
  visHalfWBottom: number;
  heroZMin?: number; // how far up the screen the hero may fly
  heroZMax?: number; // lowest the hero may fly (above the touch buttons)
  heroZStart?: number;
}

/** Events the simulation emits for the renderer, audio and HUD. */
export type SimEvent =
  | { type: 'pop'; x: number; z: number; color: number; size: number; kind: BalloonKind; combo: number; value: number }
  | { type: 'shell'; x: number; z: number; size: number }
  | { type: 'hitBalloon'; x: number; z: number; resisted: boolean; crit: boolean }
  | { type: 'escape'; x: number; kind: BalloonKind; drain: number }
  | { type: 'shoot'; kind: ShotKind }
  | { type: 'rail'; x0: number; z0: number; x1: number; z1: number }
  | { type: 'heroHit'; x: number; z: number; shield: boolean }
  | { type: 'dash'; x: number; z: number }
  | { type: 'special'; x: number; z: number }
  | { type: 'explosion'; x: number; z: number; r: number }
  | { type: 'powerup'; kind: PowerUpId; x: number; z: number }
  | { type: 'golden'; x: number; z: number; pin: boolean }
  | { type: 'combo'; level: number }
  | { type: 'rescue'; x: number; z: number }
  | { type: 'cargoLost' }
  | { type: 'banner'; text: string; sub: string; style: 'stage' | 'boss' | 'warn' | 'clear' }
  | { type: 'tip'; text: string; dur: number }
  | { type: 'bossLayer'; x: number; z: number; size: number }
  | { type: 'bossDefeated'; x: number; z: number }
  | { type: 'bossShout'; x: number; z: number; kind: 'quack' | 'roar' }
  | { type: 'enemyShoot'; x: number; z: number }
  | { type: 'freeze'; x: number; z: number }
  | { type: 'shatter'; x: number; z: number }
  | { type: 'synergy'; name: string; x: number; z: number }
  | { type: 'label'; text: string; x: number; z: number; color: string };
