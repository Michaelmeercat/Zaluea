// The procedural world: island terrain, forests, thermals, ridge lift and spawn points.
import { makeSimplex, hash2, clamp, smoothstep, mulberry32 } from './noise.js';

export const SEED = 7243;
const nA = makeSimplex(SEED);
const nB = makeSimplex(SEED + 101);
const nC = makeSimplex(SEED + 202);

const RC = Math.cos(0.6435), RS = Math.sin(0.6435);

function fbm(noise, x, z, oct) {
  let a = 0.5, s = 0, n = 0;
  for (let i = 0; i < oct; i++) {
    s += a * noise(x, z);
    n += a;
    const nx = (x * RC - z * RS) * 2.03 + 17.1;
    const nz = (x * RS + z * RC) * 2.03 - 9.7;
    x = nx; z = nz;
    a *= 0.5;
  }
  return s / n;
}

function ridged(noise, x, z, oct) {
  let a = 0.5, s = 0, w = 1, norm = 0;
  for (let i = 0; i < oct; i++) {
    let v = 1 - Math.abs(noise(x, z));
    v *= v;
    v *= w;
    w = clamp(v * 1.7, 0, 1);
    s += v * a;
    norm += a;
    const nx = (x * RC - z * RS) * 2.07 + 31.3;
    const nz = (x * RS + z * RC) * 2.07 - 5.1;
    x = nx; z = nz;
    a *= 0.47;
  }
  return s / norm;
}

// Terrain height in metres; sea level is 0.
export function heightAt(x, z) {
  const wx = x + 650 * nB(x * 0.00026 + 11.3, z * 0.00026 - 4.1);
  const wz = z + 650 * nB(x * 0.00026 - 7.7, z * 0.00026 + 9.2);
  const c = fbm(nA, wx * 0.0001, wz * 0.0001, 3) - 0.04 + 0.075 * nC(wx * 0.00068 + 3.7, wz * 0.00068 - 8.1);
  const land = smoothstep(-0.03, 0.2, c);
  const inland = smoothstep(0.02, 0.34, c);
  const r = ridged(nC, wx * 0.00025, wz * 0.00025, 5);
  const hills = fbm(nB, wx * 0.0018, wz * 0.0018, 4);
  let h = c * 480;
  h += hills * 55 * land;
  h += r * r * 900 * inland;
  h += fbm(nA, x * 0.0105, z * 0.0105, 2) * 5 * land;
  if (h > 0 && h < 12) h = 12 * Math.pow(h / 12, 1.65);
  return h;
}

// 0..1 forest density (ignores slope; slope is handled where normals are known).
export function forestNoise(x, z) {
  const f = fbm(nC, x * 0.0021 + 40.0, z * 0.0021 - 12.0, 3) * 0.5 + 0.5;
  return smoothstep(0.44, 0.6, f);
}

export function forestMask(h) {
  if (h < 3 || h > 480) return 0;
  return smoothstep(3, 16, h) * (1 - smoothstep(360, 480, h));
}

export function forestAt(x, z, h) {
  if (h < 3 || h > 480) return 0;
  return forestNoise(x, z) * forestMask(h);
}

export function groundAt(x, z) {
  const h = heightAt(x, z);
  return h > 0 ? h : 0;
}

// Height of the highest obstacle (terrain, sea surface or forest canopy).
export function obstacleAt(x, z) {
  const h = heightAt(x, z);
  if (h <= 0) return 0;
  const f = forestAt(x, z, h);
  return h + smoothstep(0.35, 0.7, f) * 12;
}

// Wind: blows from the south-west towards the north-east.
export const WIND = { x: 0.8, z: -0.6, speed: 6.5 };

export function ridgeLift(x, y, z) {
  const ux = x - WIND.x * 45, uz = z - WIND.z * 45;
  const e = 35;
  const hx = (groundAt(ux + e, uz) - groundAt(ux - e, uz)) / (2 * e);
  const hz = (groundAt(ux, uz + e) - groundAt(ux, uz - e)) / (2 * e);
  const slope = hx * WIND.x + hz * WIND.z;
  const agl = y - groundAt(x, z);
  const fade = Math.exp(-Math.max(agl, 0) / 170);
  let w = WIND.speed * slope * fade * 1.5;
  if (w < 0) w *= 0.4;
  return clamp(w, -2.5, 7);
}

// ---------------------------------------------------------------- thermals
export const TH_CELL = 1600;
const thCache = new Map();

export function thermalInCell(ix, iz) {
  const key = ix * 100003 + iz;
  if (thCache.has(key)) return thCache.get(key);
  let th = null;
  if (hash2(ix, iz, 1) < 0.78) {
    const x = (ix + 0.18 + 0.64 * hash2(ix, iz, 2)) * TH_CELL;
    const z = (iz + 0.18 + 0.64 * hash2(ix, iz, 3)) * TH_CELL;
    const g = heightAt(x, z);
    if (g > 6) {
      const r = 75 + 55 * hash2(ix, iz, 4);
      const s = 3.2 + 3.6 * hash2(ix, iz, 5);
      const top = Math.max(g + 380, 820 + 260 * hash2(ix, iz, 6));
      th = { x, z, r, s, top, ground: g, seed: hash2(ix, iz, 7) };
    }
  }
  if (thCache.size > 4000) thCache.clear();
  thCache.set(key, th);
  return th;
}

export function thermalsNear(x, z, radiusCells, out) {
  out.length = 0;
  const cx = Math.floor(x / TH_CELL), cz = Math.floor(z / TH_CELL);
  for (let j = -radiusCells; j <= radiusCells; j++) {
    for (let i = -radiusCells; i <= radiusCells; i++) {
      const th = thermalInCell(cx + i, cz + j);
      if (th) out.push(th);
    }
  }
  return out;
}

const _near = [];
// Vertical air velocity from thermals at a point; also reports the strongest core nearby.
export function thermalLift(x, y, z, info) {
  thermalsNear(x, z, 1, _near);
  let w = 0, best = null, bestD = 1e9;
  for (const th of _near) {
    const dx = x - th.x, dz = z - th.z;
    const d2 = dx * dx + dz * dz;
    const R = th.r;
    if (d2 > (R * 3.2) * (R * 3.2)) continue;
    const d = Math.sqrt(d2);
    const core = Math.exp(-d2 / (R * R));
    const q = (d - 1.9 * R) / (0.6 * R);
    const ring = -0.25 * Math.exp(-q * q);
    const agl = y - th.ground;
    const prof = smoothstep(15, 110, agl) * (1 - smoothstep(th.top - 170, th.top + 20, y));
    w += th.s * (core + ring) * prof;
    if (d < bestD) { bestD = d; best = th; }
  }
  if (info) { info.thermal = best; info.dist = bestD; }
  return w;
}

// ---------------------------------------------------------------- spawn
export function sunAzimuthVec(az) {
  return { x: Math.sin(az), z: -Math.cos(az) };
}

// Finds a scenic place to start: low ground or sea with mountains ahead.
export function findSpawn(seed, preferAz) {
  const rnd = mulberry32(seed);
  let fallback = null;
  for (let attempt = 0; attempt < 260; attempt++) {
    const x = (rnd() - 0.5) * 36000, z = (rnd() - 0.5) * 36000;
    const g = heightAt(x, z);
    if (g > 140) continue;
    let best = -1, bestA = 0;
    for (let k = 0; k < 16; k++) {
      const a = (k / 16) * Math.PI * 2;
      const dx = Math.sin(a), dz = -Math.cos(a);
      let maxH = -1e9, land = 0, near = 0;
      for (let d = 500; d <= 4000; d += 250) {
        const h = heightAt(x + dx * d, z + dz * d);
        if (h > maxH) maxH = h;
        if (h > 4) land++;
        if (d < 1200 && h > 250) near++;
      }
      let score = (maxH > 260 ? Math.min(maxH, 750) : 0) + land * 18 - near * 200;
      if (preferAz !== undefined) {
        let da = Math.abs(((a - preferAz + Math.PI * 3) % (Math.PI * 2)) - Math.PI);
        score += (1 - da / Math.PI) * 220;
      }
      if (score > best) { best = score; bestA = a; }
    }
    const cand = { x, z, heading: bestA, alt: Math.max(g, 0) + 360 + rnd() * 90, score: best };
    if (!fallback || best > fallback.score) fallback = cand;
    if (best > 900) return cand;
  }
  return fallback || { x: 0, z: 0, heading: 0, alt: 600 };
}
