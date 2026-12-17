// Quadtree level-of-detail terrain built on the CPU in small time-sliced batches.
import * as THREE from '../lib/three.module.min.js';
import { heightAt, forestAt } from './world.js';
import { G, terrainMaterial } from './shaders.js';
import { smoothstep } from './noise.js';

const RES = 32;
const VPS = RES + 1;
const B = VPS + 2;
const ROOT = 16384;
const SH = 8; // shadow grid resolution per node
const SHADOW_STEPS = [16, 40, 80, 150, 260, 430, 700, 1100, 1700];

function buildIndex() {
  const idx = [];
  for (let j = 0; j < RES; j++) {
    for (let i = 0; i < RES; i++) {
      const a = j * VPS + i, b = a + 1, c = a + VPS, d = c + 1;
      idx.push(a, c, b, b, c, d);
    }
  }
  const base = VPS * VPS;
  const edges = [];
  // north edge, outward -z: i increasing
  edges.push(Array.from({ length: VPS }, (_, i) => i));
  // east edge, outward +x: j increasing at i = RES
  edges.push(Array.from({ length: VPS }, (_, j) => j * VPS + RES));
  // south edge, outward +z: i decreasing at j = RES
  edges.push(Array.from({ length: VPS }, (_, k) => RES * VPS + (RES - k)));
  // west edge, outward -x: j decreasing at i = 0
  edges.push(Array.from({ length: VPS }, (_, k) => (RES - k) * VPS));
  edges.forEach((e, ei) => {
    const s0 = base + ei * VPS;
    for (let k = 0; k < RES; k++) {
      const e0 = e[k], e1 = e[k + 1], s0k = s0 + k, s1k = s0 + k + 1;
      idx.push(e0, e1, s0k, e1, s1k, s0k);
    }
  });
  return idx;
}

class Node {
  constructor(x, z, size) {
    this.x = x; this.z = z; this.size = size;
    this.mesh = null;
    this.children = null;
    this.ready = false;
    this.minY = -50; this.maxY = 700;
    this.lastUsed = 0;
    this.splitFrame = 0;
    this.reqFrame = -1;
    this.shadowStamp = -1;
    this.queued = false;
  }
}

export class Terrain {
  constructor(scene, opts) {
    this.group = new THREE.Group();
    scene.add(this.group);
    this.material = terrainMaterial();
    this.indexArray = new Uint16Array(buildIndex());
    this.roots = new Map();
    this.frame = 0;
    this.queue = [];
    this.visible = [];
    this.prevVisible = new Set();
    this.lightStamp = 0;
    this.shadowCursor = 0;
    this.hbuf = new Float32Array(B * B);
    this.setQuality(opts);
  }

  setQuality({ lodK = 1.6, minSize = 128, viewDist = 15000 } = {}) {
    this.lodK = lodK;
    this.minSize = minSize;
    this.viewDist = viewDist;
  }

  root(ix, iz) {
    const key = ix + ',' + iz;
    let r = this.roots.get(key);
    if (!r) {
      r = new Node(ix * ROOT, iz * ROOT, ROOT);
      this.roots.set(key, r);
    }
    return r;
  }

  dist(node, cam) {
    const dx = Math.max(node.x - cam.x, 0, cam.x - (node.x + node.size));
    const dz = Math.max(node.z - cam.z, 0, cam.z - (node.z + node.size));
    const dy = Math.max(node.minY - cam.y, 0, cam.y - node.maxY);
    return Math.sqrt(dx * dx + dy * dy + dz * dz);
  }

  request(node, d) {
    node.reqFrame = this.frame;
    node.prio = d + node.size * 0.25;
    if (!node.queued) {
      node.queued = true;
      this.queue.push(node);
    }
  }

  visit(node, cam) {
    const d = this.dist(node, cam);
    if (d > this.viewDist) return;
    node.lastUsed = this.frame;
    const wantSplit = node.size > this.minSize && d < node.size * this.lodK;
    if (wantSplit) {
      node.splitFrame = this.frame;
      if (!node.children) {
        const h = node.size / 2;
        node.children = [
          new Node(node.x, node.z, h), new Node(node.x + h, node.z, h),
          new Node(node.x, node.z + h, h), new Node(node.x + h, node.z + h, h),
        ];
        for (const c of node.children) { c.minY = node.minY; c.maxY = node.maxY; }
      }
      let all = true;
      for (const c of node.children) {
        if (!c.ready) {
          const cd = this.dist(c, cam);
          if (cd <= this.viewDist) { all = false; this.request(c, cd); }
        }
      }
      if (all) {
        for (const c of node.children) this.visit(c, cam);
        return;
      }
    } else if (node.children && this.frame - node.splitFrame > 900) {
      this.disposeChildren(node);
    }
    if (node.ready) this.visible.push(node);
    else this.request(node, d);
  }

  disposeChildren(node) {
    if (!node.children) return;
    for (const c of node.children) {
      this.disposeChildren(c);
      if (c.mesh) {
        this.group.remove(c.mesh);
        c.mesh.geometry.dispose();
        c.mesh = null;
      }
      c.ready = false;
      c.reqFrame = -2;
    }
    node.children = null;
  }

  update(cam, budgetMs) {
    this.frame++;
    const rx = Math.floor(cam.x / ROOT), rz = Math.floor(cam.z / ROOT);
    this.visible.length = 0;
    for (let j = -1; j <= 1; j++) {
      for (let i = -1; i <= 1; i++) {
        const r = this.root(rx + i, rz + j);
        if (!r.ready && this.dist(r, cam) <= this.viewDist) this.build(r);
        this.visit(r, cam);
      }
    }
    // drop roots that are far away
    if (this.frame % 120 === 0) {
      for (const [k, r] of this.roots) {
        const [ix, iz] = k.split(',').map(Number);
        if (Math.abs(ix - rx) > 2 || Math.abs(iz - rz) > 2) {
          this.disposeChildren(r);
          if (r.mesh) { this.group.remove(r.mesh); r.mesh.geometry.dispose(); }
          this.roots.delete(k);
        }
      }
    }
    // visibility
    const now = new Set(this.visible);
    for (const n of this.prevVisible) if (!now.has(n) && n.mesh) n.mesh.visible = false;
    for (const n of now) if (n.mesh) n.mesh.visible = true;
    this.prevVisible = now;

    // build queued nodes, nearest first
    const t0 = performance.now();
    if (this.queue.length) {
      this.queue = this.queue.filter((n) => {
        const keep = n.reqFrame >= this.frame - 2 && !n.ready;
        if (!keep) n.queued = false;
        return keep;
      });
      this.queue.sort((a, b) => a.prio - b.prio);
      while (this.queue.length && performance.now() - t0 < budgetMs) {
        const n = this.queue.shift();
        n.queued = false;
        if (!n.ready) this.build(n);
      }
    }
    // refresh shadows after the light moves
    if (this.lightDirty && performance.now() - t0 < budgetMs) {
      const list = this.visible;
      let done = 0;
      while (performance.now() - t0 < budgetMs && done < list.length) {
        const n = list[this.shadowCursor % list.length];
        this.shadowCursor++;
        done++;
        if (n.shadowStamp !== this.lightStamp) this.refreshShadow(n);
      }
      if (list.every((n) => n.shadowStamp === this.lightStamp)) this.lightDirty = false;
    }
    return this.queue.length;
  }

  lightMoved() {
    this.lightStamp++;
    this.lightDirty = true;
  }

  // Generates everything needed around a position synchronously (loading screen).
  *warmup(cam) {
    for (let pass = 0; pass < 40; pass++) {
      this.update(cam, 12);
      yield this.queue.length;
      if (!this.queue.length) break;
    }
  }

  shadowGrid(node) {
    const L = G.uLightDir.value;
    const hl = Math.hypot(L.x, L.z) || 1;
    const lx = L.x / hl, lz = L.z / hl;
    const tanEl = L.y / hl;
    const out = new Float32Array((SH + 1) * (SH + 1));
    const step = node.size / SH;
    for (let j = 0; j <= SH; j++) {
      for (let i = 0; i <= SH; i++) {
        const x = node.x + i * step, z = node.z + j * step;
        const h = Math.max(heightAt(x, z), 0);
        let occ = 0;
        for (let k = 0; k < SHADOW_STEPS.length; k++) {
          const d = SHADOW_STEPS[k];
          const hs = heightAt(x + lx * d, z + lz * d);
          const diff = hs - (h + d * tanEl);
          const o = diff / (5 + d * 0.07);
          if (o > occ) occ = o;
        }
        out[j * (SH + 1) + i] = 1 - smoothstep(0, 1, occ);
      }
    }
    return out;
  }

  applyShadow(node, sg, dat) {
    const n = VPS;
    for (let j = 0; j < n; j++) {
      const fy = (j / RES) * SH;
      const y0 = Math.min(Math.floor(fy), SH - 1);
      const ty = fy - y0;
      for (let i = 0; i < n; i++) {
        const fx = (i / RES) * SH;
        const x0 = Math.min(Math.floor(fx), SH - 1);
        const tx = fx - x0;
        const a = sg[y0 * (SH + 1) + x0], b = sg[y0 * (SH + 1) + x0 + 1];
        const c = sg[(y0 + 1) * (SH + 1) + x0], d = sg[(y0 + 1) * (SH + 1) + x0 + 1];
        dat[(j * n + i) * 2 + 1] = (a + (b - a) * tx) * (1 - ty) + (c + (d - c) * tx) * ty;
      }
    }
    // skirts copy their edge vertex
    this.copySkirts(dat, 2, 1);
  }

  copySkirts(arr, stride, off) {
    const base = VPS * VPS;
    for (let k = 0; k < VPS; k++) {
      const e = [k, k * VPS + RES, RES * VPS + (RES - k), (RES - k) * VPS];
      for (let ei = 0; ei < 4; ei++) arr[(base + ei * VPS + k) * stride + off] = arr[e[ei] * stride + off];
    }
  }

  refreshShadow(node) {
    if (!node.mesh) return;
    const sg = this.shadowGrid(node);
    const attr = node.mesh.geometry.getAttribute('aData');
    this.applyShadow(node, sg, attr.array);
    attr.needsUpdate = true;
    node.shadowStamp = this.lightStamp;
  }

  build(node) {
    const step = node.size / RES;
    const H = this.hbuf;
    for (let j = 0; j < B; j++) {
      const z = node.z + (j - 1) * step;
      for (let i = 0; i < B; i++) H[j * B + i] = heightAt(node.x + (i - 1) * step, z);
    }
    const nV = VPS * VPS + 4 * VPS;
    const pos = new Float32Array(nV * 3);
    const nor = new Float32Array(nV * 3);
    const dat = new Float32Array(nV * 2);
    let minY = 1e9, maxY = -1e9;
    for (let j = 0; j < VPS; j++) {
      for (let i = 0; i < VPS; i++) {
        const v = j * VPS + i;
        const h = H[(j + 1) * B + i + 1];
        pos[v * 3] = i * step;
        pos[v * 3 + 1] = h;
        pos[v * 3 + 2] = j * step;
        let nx = H[(j + 1) * B + i] - H[(j + 1) * B + i + 2];
        let nz = H[j * B + i + 1] - H[(j + 2) * B + i + 1];
        let ny = 2 * step;
        const l = Math.hypot(nx, ny, nz);
        nx /= l; ny /= l; nz /= l;
        nor[v * 3] = nx; nor[v * 3 + 1] = ny; nor[v * 3 + 2] = nz;
        const f = forestAt(node.x + i * step, node.z + j * step, h);
        dat[v * 2] = f * smoothstep(0.72, 0.86, ny);
        dat[v * 2 + 1] = 1;
        if (h < minY) minY = h;
        if (h > maxY) maxY = h;
      }
    }
    const drop = step * 1.5 + 6;
    const base = VPS * VPS;
    for (let k = 0; k < VPS; k++) {
      const e = [k, k * VPS + RES, RES * VPS + (RES - k), (RES - k) * VPS];
      for (let ei = 0; ei < 4; ei++) {
        const s = base + ei * VPS + k, src = e[ei];
        pos[s * 3] = pos[src * 3];
        pos[s * 3 + 1] = pos[src * 3 + 1] - drop;
        pos[s * 3 + 2] = pos[src * 3 + 2];
        nor[s * 3] = nor[src * 3]; nor[s * 3 + 1] = nor[src * 3 + 1]; nor[s * 3 + 2] = nor[src * 3 + 2];
        dat[s * 2] = dat[src * 2];
      }
    }
    const sg = this.shadowGrid(node);
    this.applyShadow(node, sg, dat);
    node.shadowStamp = this.lightStamp;

    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    geo.setAttribute('normal', new THREE.BufferAttribute(nor, 3));
    geo.setAttribute('aData', new THREE.BufferAttribute(dat, 2));
    geo.setIndex(new THREE.BufferAttribute(this.indexArray.slice(), 1));
    const half = node.size / 2;
    geo.boundingSphere = new THREE.Sphere(
      new THREE.Vector3(half, (minY + maxY) / 2, half),
      Math.sqrt(half * half * 2 + ((maxY - minY + drop) / 2) ** 2) + 1,
    );
    geo.boundingBox = new THREE.Box3(new THREE.Vector3(0, minY - drop, 0), new THREE.Vector3(node.size, maxY, node.size));
    const mesh = new THREE.Mesh(geo, this.material);
    mesh.position.set(node.x, 0, node.z);
    mesh.matrixAutoUpdate = false;
    mesh.updateMatrix();
    mesh.visible = false;
    this.group.add(mesh);
    node.mesh = mesh;
    node.minY = minY;
    node.maxY = maxY;
    node.ready = true;
  }
}
