// Cumulus clouds built from instanced camera-facing puffs. Thermals sit under most of them.
import * as THREE from '../lib/three.module.min.js';
import { cloudMaterial, G } from './shaders.js';
import { thermalInCell, TH_CELL, heightAt } from './world.js';
import { hash2, mulberry32, clamp } from './noise.js';

const DECO_CELL = 2600;
const MAX = 1200;

function makeCluster(cx, cy, cz, radius, height, count, seed, opacity) {
  const rnd = mulberry32(Math.floor(seed * 1e9) + 7);
  const puffs = [];
  for (let k = 0; k < count; k++) {
    const layer = k < count * 0.45 ? rnd() * 0.25 : 0.25 + rnd() * 0.75;
    const a = rnd() * Math.PI * 2;
    const r = radius * Math.sqrt(rnd()) * (1 - 0.55 * layer);
    const size = radius * (0.62 - 0.22 * layer) * (0.8 + 0.45 * rnd());
    puffs.push({
      x: cx + Math.cos(a) * r,
      y: cy + layer * height + size * 0.25,
      z: cz + Math.sin(a) * r * 0.85,
      size,
      ox: Math.cos(a) * r / radius,
      oz: Math.sin(a) * r / radius,
      layer,
      opacity: opacity * (0.75 + 0.25 * rnd()),
      seed: rnd(),
    });
  }
  return { x: cx, y: cy + height * 0.4, z: cz, radius, height, puffs };
}

export class Clouds {
  constructor(scene, puffTex) {
    const base = new THREE.PlaneGeometry(2, 2);
    const geo = new THREE.InstancedBufferGeometry();
    geo.index = base.index;
    geo.setAttribute('position', base.getAttribute('position'));
    geo.setAttribute('uv', base.getAttribute('uv'));
    this.aPuff = new THREE.InstancedBufferAttribute(new Float32Array(MAX * 4), 4);
    this.aShade = new THREE.InstancedBufferAttribute(new Float32Array(MAX * 4), 4);
    this.aPuff.setUsage(THREE.DynamicDrawUsage);
    this.aShade.setUsage(THREE.DynamicDrawUsage);
    geo.setAttribute('aPuff', this.aPuff);
    geo.setAttribute('aShade', this.aShade);
    geo.instanceCount = 0;
    this.geo = geo;
    this.mesh = new THREE.Mesh(geo, cloudMaterial(puffTex));
    this.mesh.frustumCulled = false;
    this.mesh.renderOrder = 2;
    scene.add(this.mesh);
    this.cache = new Map();
    this.active = [];
    this.clusters = [];
    this.order = new Uint16Array(MAX);
    this.dist = new Float32Array(MAX);
    this.timer = 0;
    this.radius = 7500;
    this.density = 1;
    this.inside = 0;
    this.drift = 0;
  }

  setQuality(q) {
    this.radius = q.cloudRadius;
    this.density = q.cloudDensity;
    this.cache.clear();
    this.timer = 0;
  }

  thermalCluster(ix, iz) {
    const key = 't' + ix + ',' + iz;
    if (this.cache.has(key)) return this.cache.get(key);
    const th = thermalInCell(ix, iz);
    let cl = null;
    if (th) {
      const radius = th.r * 1.6 + 60;
      const n = Math.round((8 + th.s * 1.2) * this.density);
      cl = makeCluster(th.x, th.top, th.z, radius, radius * 0.75, n, th.seed, 0.9);
      cl.thermal = th;
    }
    this.cache.set(key, cl);
    return cl;
  }

  decoCluster(ix, iz) {
    const key = 'd' + ix + ',' + iz;
    if (this.cache.has(key)) return this.cache.get(key);
    let cl = null;
    if (hash2(ix, iz, 91) < 0.4) {
      const x = (ix + 0.5 + (hash2(ix, iz, 92) - 0.5) * 0.7) * DECO_CELL;
      const z = (iz + 0.5 + (hash2(ix, iz, 93) - 0.5) * 0.7) * DECO_CELL;
      const g = Math.max(heightAt(x, z), 0);
      const y = Math.max(g + 400, 1000 + hash2(ix, iz, 94) * 600);
      const radius = 110 + hash2(ix, iz, 95) * 170;
      const n = Math.round((6 + hash2(ix, iz, 96) * 6) * this.density);
      cl = makeCluster(x, y, z, radius, radius * 0.55, n, hash2(ix, iz, 97), 0.8);
    }
    this.cache.set(key, cl);
    return cl;
  }

  rebuild(cam) {
    const R = this.radius;
    const list = [];
    const tx = Math.floor(cam.x / TH_CELL), tz = Math.floor(cam.z / TH_CELL);
    const tr = Math.ceil(R / TH_CELL);
    for (let j = -tr; j <= tr; j++) {
      for (let i = -tr; i <= tr; i++) {
        const cl = this.thermalCluster(tx + i, tz + j);
        if (cl && Math.hypot(cl.x - cam.x, cl.z - cam.z) < R) list.push(cl);
      }
    }
    const dx = Math.floor(cam.x / DECO_CELL), dz = Math.floor(cam.z / DECO_CELL);
    const dr = Math.ceil(R / DECO_CELL);
    for (let j = -dr; j <= dr; j++) {
      for (let i = -dr; i <= dr; i++) {
        const cl = this.decoCluster(dx + i, dz + j);
        if (cl && Math.hypot(cl.x - cam.x, cl.z - cam.z) < R) list.push(cl);
      }
    }
    this.clusters = list;
    const act = [];
    for (const cl of list) for (const p of cl.puffs) if (act.length < MAX) act.push(p);
    this.active = act;
    if (this.cache.size > 3000) this.cache.clear();
  }

  update(cam, dt) {
    this.timer -= dt;
    if (this.timer <= 0) {
      this.timer = 0.6;
      this.rebuild(cam);
    }
    const act = this.active;
    const n = act.length;
    const L = G.uLightDir.value;
    for (let i = 0; i < n; i++) {
      const p = act[i];
      const dx = p.x - cam.x, dy = p.y - cam.y, dz = p.z - cam.z;
      this.dist[i] = dx * dx + dy * dy + dz * dz;
      this.order[i] = i;
    }
    const ord = Array.prototype.slice.call(this.order.subarray(0, n));
    ord.sort((a, b) => this.dist[b] - this.dist[a]);
    const P = this.aPuff.array, S = this.aShade.array;
    for (let k = 0; k < n; k++) {
      const p = act[ord[k]];
      P[k * 4] = p.x; P[k * 4 + 1] = p.y; P[k * 4 + 2] = p.z; P[k * 4 + 3] = p.size;
      const facing = clamp(p.ox * L.x + p.oz * L.z, -1, 1) * 0.5 + 0.5;
      S[k * 4] = facing; S[k * 4 + 1] = p.layer; S[k * 4 + 2] = p.opacity; S[k * 4 + 3] = p.seed;
    }
    this.geo.instanceCount = n;
    this.aPuff.addUpdateRange(0, n * 4);
    this.aShade.addUpdateRange(0, n * 4);
    this.aPuff.needsUpdate = true;
    this.aShade.needsUpdate = true;

    // how deep inside a cloud is the camera (for the white-out overlay)
    let inside = 0;
    for (const cl of this.clusters) {
      const ex = (cam.x - cl.x) / (cl.radius * 0.95);
      const ey = (cam.y - cl.y) / (cl.height * 0.75 + 30);
      const ez = (cam.z - cl.z) / (cl.radius * 0.85);
      const d = ex * ex + ey * ey + ez * ez;
      if (d < 1) inside = Math.max(inside, 1 - d);
    }
    this.inside = inside;
  }
}
