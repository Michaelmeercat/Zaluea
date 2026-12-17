// Instanced forests around the camera, generated cell by cell in time-sliced batches.
import * as THREE from '../lib/three.module.min.js';
import { heightAt, forestNoise, forestMask } from './world.js';
import { treeMaterial, G } from './shaders.js';
import { hash2, mulberry32, smoothstep } from './noise.js';

const CELL = 400;
const SG = 8;
const SH_STEPS = [20, 55, 120, 240, 420, 700, 1100];

function colored(geo, rgb) {
  const n = geo.getAttribute('position').count;
  const c = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) { c[i * 3] = rgb[0]; c[i * 3 + 1] = rgb[1]; c[i * 3 + 2] = rgb[2]; }
  geo.setAttribute('color', new THREE.BufferAttribute(c, 3));
  return geo;
}

function merge(geos) {
  let total = 0;
  const parts = geos.map((g) => (g.index ? g.toNonIndexed() : g));
  for (const g of parts) total += g.getAttribute('position').count;
  const pos = new Float32Array(total * 3), nor = new Float32Array(total * 3), col = new Float32Array(total * 3);
  let o = 0;
  for (const g of parts) {
    g.computeVertexNormals();
    const n = g.getAttribute('position').count;
    pos.set(g.getAttribute('position').array, o * 3);
    nor.set(g.getAttribute('normal').array, o * 3);
    col.set(g.getAttribute('color').array, o * 3);
    o += n;
  }
  const out = new THREE.BufferGeometry();
  out.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  out.setAttribute('normal', new THREE.BufferAttribute(nor, 3));
  out.setAttribute('color', new THREE.BufferAttribute(col, 3));
  return out;
}

function cone(r, h, y, seg, rgb) {
  const g = new THREE.ConeGeometry(r, h, seg, 1, true);
  g.translate(0, y + h / 2, 0);
  return colored(g, rgb);
}

function conifer() {
  const trunk = colored(new THREE.CylinderGeometry(0.22, 0.32, 3, 5, 1, true).translate(0, 1.5, 0), [0.09, 0.06, 0.04]);
  return merge([
    trunk,
    cone(3.3, 5.6, 1.8, 7, [0.85, 0.9, 0.85]),
    cone(2.6, 5.0, 4.6, 7, [0.95, 1.0, 0.95]),
    cone(1.7, 4.6, 7.6, 7, [1.05, 1.1, 1.0]),
  ]);
}

function broadleaf() {
  const trunk = colored(new THREE.CylinderGeometry(0.25, 0.4, 4, 5, 1, true).translate(0, 2, 0), [0.1, 0.07, 0.045]);
  const crown = new THREE.IcosahedronGeometry(3.8, 1);
  const p = crown.getAttribute('position');
  const rnd = mulberry32(5);
  const jit = new Map();
  for (let i = 0; i < p.count; i++) {
    const key = `${p.getX(i).toFixed(3)},${p.getY(i).toFixed(3)},${p.getZ(i).toFixed(3)}`;
    if (!jit.has(key)) jit.set(key, 0.85 + rnd() * 0.3);
    const s = jit.get(key);
    p.setXYZ(i, p.getX(i) * s, p.getY(i) * s * 0.85 + 7.2, p.getZ(i) * s);
  }
  return merge([trunk, colored(crown, [1.25, 1.5, 0.9])]);
}

function farConifer() {
  return merge([cone(2.8, 12, 0.5, 5, [0.95, 1.0, 0.95])]);
}

function farBroadleaf() {
  const g = new THREE.OctahedronGeometry(3.8, 0);
  g.scale(1, 0.85, 1);
  g.translate(0, 7, 0);
  return merge([colored(g, [1.25, 1.5, 0.9])]);
}

export class Trees {
  constructor(scene) {
    this.group = new THREE.Group();
    scene.add(this.group);
    this.material = treeMaterial();
    this.material.vertexColors = true;
    this.geos = { near: [conifer(), broadleaf()], far: [farConifer(), farBroadleaf()] };
    this.cells = new Map();
    this.work = null;
    this.radius = 1500;
    this.density = 1;
    this.nearDist = 650;
    this.lightStamp = 0;
    this._m = new THREE.Matrix4();
    this._q = new THREE.Quaternion();
    this._s = new THREE.Vector3();
    this._p = new THREE.Vector3();
    this._up = new THREE.Vector3(0, 1, 0);
  }

  setQuality(q) {
    this.radius = q.treeRadius;
    this.density = q.treeDensity;
    this.material.uniforms.uFadeStart.value = q.treeRadius - 380;
    this.material.uniforms.uFadeEnd.value = q.treeRadius - 60;
    for (const c of this.cells.values()) this.disposeCell(c);
    this.cells.clear();
    this.work = null;
  }

  lightMoved() { this.lightStamp++; }

  disposeCell(c) {
    for (const m of c.meshes) {
      this.group.remove(m);
      m.geometry.dispose();
      m.dispose && m.dispose();
    }
    c.meshes = [];
  }

  // Generator: places trees for one cell, yielding regularly so work can be time-sliced.
  *generate(cell) {
    const rnd = mulberry32((cell.ix * 7919) ^ (cell.iz * 104729) ^ 0x5bd1e995);
    const sp = 8.5 / Math.sqrt(this.density);
    const n = Math.floor(CELL / sp);
    const types = [[], []];
    let since = 0;
    for (let j = 0; j < n; j++) {
      for (let i = 0; i < n; i++) {
        const x = cell.x + (i + rnd()) * sp, z = cell.z + (j + rnd()) * sp;
        const r = rnd();
        if (++since > 160) { since = 0; yield; }
        const fn = forestNoise(x, z);
        if (fn < 0.05 || r > fn * 0.95) continue;
        const h = heightAt(x, z);
        const m = forestMask(h);
        if (m <= 0 || r > fn * m) continue;
        const hx = heightAt(x + 3, z), hz = heightAt(x, z + 3);
        const sx = (hx - h) / 3, sz = (hz - h) / 3;
        if (sx * sx + sz * sz > 0.38) continue;
        const broad = h < 140 && rnd() < 0.55 - h / 400;
        const s = 0.75 + rnd() * 0.6;
        types[broad ? 1 : 0].push(x, h - 0.6, z, s, rnd() * Math.PI * 2, rnd());
      }
    }
    cell.types = types;
    cell.sg = this.shadowGrid(cell);
    cell.lightStamp = this.lightStamp;
    this.makeMeshes(cell);
    cell.ready = true;
  }

  shadowGrid(cell) {
    const L = G.uLightDir.value;
    const hl = Math.hypot(L.x, L.z) || 1;
    const lx = L.x / hl, lz = L.z / hl, tanEl = L.y / hl;
    const out = new Float32Array((SG + 1) * (SG + 1));
    const step = CELL / SG;
    for (let j = 0; j <= SG; j++) {
      for (let i = 0; i <= SG; i++) {
        const x = cell.x + i * step, z = cell.z + j * step;
        const h = Math.max(heightAt(x, z), 0) + 6;
        let occ = 0;
        for (const d of SH_STEPS) {
          const diff = heightAt(x + lx * d, z + lz * d) - (h + d * tanEl);
          const o = diff / (5 + d * 0.07);
          if (o > occ) occ = o;
        }
        out[j * (SG + 1) + i] = 1 - smoothstep(0, 1, occ);
      }
    }
    return out;
  }

  shadowAt(cell, x, z) {
    const fx = ((x - cell.x) / CELL) * SG, fz = ((z - cell.z) / CELL) * SG;
    const x0 = Math.max(0, Math.min(SG - 1, Math.floor(fx))), z0 = Math.max(0, Math.min(SG - 1, Math.floor(fz)));
    const tx = Math.min(Math.max(fx - x0, 0), 1), tz = Math.min(Math.max(fz - z0, 0), 1);
    const g = cell.sg, W = SG + 1;
    const a = g[z0 * W + x0], b = g[z0 * W + x0 + 1], c = g[(z0 + 1) * W + x0], d = g[(z0 + 1) * W + x0 + 1];
    return (a + (b - a) * tx) * (1 - tz) + (c + (d - c) * tx) * tz;
  }

  makeMeshes(cell) {
    this.disposeCell(cell);
    const set = cell.near ? this.geos.near : this.geos.far;
    for (let t = 0; t < 2; t++) {
      const arr = cell.types[t];
      const count = arr.length / 6;
      if (!count) continue;
      const base = set[t];
      const geo = new THREE.BufferGeometry();
      geo.setAttribute('position', base.getAttribute('position').clone());
      geo.setAttribute('normal', base.getAttribute('normal').clone());
      geo.setAttribute('color', base.getAttribute('color').clone());
      const inst = new Float32Array(count * 3);
      const mesh = new THREE.InstancedMesh(geo, this.material, count);
      for (let k = 0; k < count; k++) {
        const x = arr[k * 6], y = arr[k * 6 + 1], z = arr[k * 6 + 2], s = arr[k * 6 + 3];
        this._q.setFromAxisAngle(this._up, arr[k * 6 + 4]);
        this._s.set(s, s * (0.9 + arr[k * 6 + 5] * 0.25), s);
        this._p.set(x - cell.x, y, z - cell.z);
        this._m.compose(this._p, this._q, this._s);
        mesh.setMatrixAt(k, this._m);
        inst[k * 3] = this.shadowAt(cell, x, z);
        inst[k * 3 + 1] = arr[k * 6 + 5];
        inst[k * 3 + 2] = hash2(Math.floor(x), Math.floor(z), 3);
      }
      geo.setAttribute('aInst', new THREE.InstancedBufferAttribute(inst, 3));
      mesh.position.set(cell.x, 0, cell.z);
      mesh.updateMatrix();
      mesh.matrixAutoUpdate = false;
      mesh.computeBoundingSphere();
      mesh.renderOrder = 0;
      this.group.add(mesh);
      cell.meshes.push(mesh);
    }
  }

  refreshShadows(cell) {
    cell.sg = this.shadowGrid(cell);
    cell.lightStamp = this.lightStamp;
    for (const mesh of cell.meshes) {
      const a = mesh.geometry.getAttribute('aInst');
      const m = new THREE.Matrix4();
      for (let k = 0; k < mesh.count; k++) {
        mesh.getMatrixAt(k, m);
        a.array[k * 3] = this.shadowAt(cell, m.elements[12] + cell.x, m.elements[14] + cell.z);
      }
      a.needsUpdate = true;
    }
  }

  update(cam, budgetMs) {
    const t0 = performance.now();
    const R = this.radius;
    const cx = Math.floor(cam.x / CELL), cz = Math.floor(cam.z / CELL);
    const r = Math.ceil(R / CELL);
    let best = null, bestD = 1e9;
    for (let j = -r; j <= r; j++) {
      for (let i = -r; i <= r; i++) {
        const ix = cx + i, iz = cz + j;
        const x = ix * CELL, z = iz * CELL;
        const dx = Math.max(x - cam.x, 0, cam.x - (x + CELL)), dz = Math.max(z - cam.z, 0, cam.z - (z + CELL));
        const d = Math.hypot(dx, dz);
        if (d > R) continue;
        const key = ix * 100003 + iz;
        let c = this.cells.get(key);
        if (!c) {
          c = { ix, iz, x, z, ready: false, meshes: [], near: d < this.nearDist, types: null };
          this.cells.set(key, c);
        }
        c.seen = true;
        if (!c.ready && d < bestD) { bestD = d; best = c; }
        if (c.ready) {
          const wantNear = d < this.nearDist;
          if (wantNear !== c.near) { c.near = wantNear; this.makeMeshes(c); }
        }
      }
    }
    for (const [k, c] of this.cells) {
      if (!c.seen) {
        if (this.work && this.work.cell === c) this.work = null;
        this.disposeCell(c);
        this.cells.delete(k);
      }
      c.seen = false;
    }
    // continue / start generation
    while (performance.now() - t0 < budgetMs) {
      if (!this.work) {
        if (!best || best.ready) break;
        this.work = { cell: best, it: this.generate(best) };
        best = null;
      }
      const res = this.work.it.next();
      if (res.done) this.work = null;
    }
    // shadow refresh, one cell per frame at most
    if (performance.now() - t0 < budgetMs) {
      for (const c of this.cells.values()) {
        if (c.ready && c.lightStamp !== this.lightStamp) { this.refreshShadows(c); break; }
      }
    }
  }

  *warmup(cam) {
    for (let i = 0; i < 400; i++) {
      this.update(cam, 14);
      let pending = 0;
      for (const c of this.cells.values()) if (!c.ready) pending++;
      yield pending;
      if (!pending) break;
    }
  }
}
