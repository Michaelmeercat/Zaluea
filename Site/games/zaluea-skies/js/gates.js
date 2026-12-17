// Wind gates: an endless course of glowing rings laid through valleys and around ridges.
import * as THREE from '../lib/three.module.min.js';
import { gateMaterial, gateDiscMaterial, beamMaterial } from './shaders.js';
import { obstacleAt } from './world.js';
import { mulberry32, clamp } from './noise.js';

const RADIUS = 12;
const INNER = 11.3;
const Z = new THREE.Vector3(0, 0, 1);

export class Gates {
  constructor(scene) {
    this.scene = scene;
    this.torus = new THREE.TorusGeometry(RADIUS, 0.62, 10, 64);
    this.disc = new THREE.CircleGeometry(RADIUS - 0.2, 48);
    this.pool = [];
    this.gates = [];
    this.rnd = mulberry32(1234);
    this.beam = new THREE.Mesh(new THREE.CylinderGeometry(1.4, 1.4, 700, 12, 1, true).translate(0, 350, 0), beamMaterial());
    this.beam.frustumCulled = false;
    this.beam.renderOrder = 3;
    this.beam.visible = false;
    scene.add(this.beam);
    this.enabled = false;
    this.seq = 0;
  }

  obtain() {
    let o = this.pool.find((p) => !p.used);
    if (!o) {
      const ringMat = gateMaterial();
      const discMat = gateDiscMaterial();
      const group = new THREE.Group();
      const ring = new THREE.Mesh(this.torus, ringMat);
      const disc = new THREE.Mesh(this.disc, discMat);
      ring.renderOrder = 3;
      disc.renderOrder = 3;
      group.add(ring, disc);
      this.scene.add(group);
      o = { group, ring, disc, ringMat, discMat, used: false };
      this.pool.push(o);
    }
    o.used = true;
    o.group.visible = true;
    return o;
  }

  clear() {
    for (const g of this.gates) { g.vis.used = false; g.vis.group.visible = false; }
    this.gates = [];
    this.beam.visible = false;
  }

  // Lays out `count` gates continuing from a point and heading.
  extend(from, heading, alt, count) {
    let x = from.x, z = from.z, hd = heading, y = alt;
    let dist = this.gates.length ? 240 + this.rnd() * 80 : 330;
    for (let i = 0; i < count; i++) {
      let best = -1e9, bestH = hd, bestSeg = 0;
      for (const dh of [-0.6, -0.34, -0.15, 0, 0.15, 0.34, 0.6]) {
        const h = hd + dh + (this.rnd() - 0.5) * 0.12;
        const nx = x + Math.sin(h) * dist, nz = z - Math.cos(h) * dist;
        let seg = 0;
        for (let s = 0.2; s <= 1.001; s += 0.2) seg = Math.max(seg, obstacleAt(x + (nx - x) * s, z + (nz - z) * s));
        const reach = y - dist * 0.09;
        let score = -Math.max(0, seg + 28 - reach) * 4;
        score += seg > 4 ? 50 : 0;
        score += Math.min(seg, reach - 40) * 0.12;
        score -= Math.abs(dh) * 25;
        score += this.rnd() * 45;
        if (score > best) { best = score; bestH = h; bestSeg = seg; }
      }
      hd = bestH;
      x += Math.sin(hd) * dist;
      z -= Math.cos(hd) * dist;
      const here = obstacleAt(x, z);
      const floor = Math.max(bestSeg, here) + 24 + this.rnd() * 26;
      let target = y - dist * (0.06 + this.rnd() * 0.06);
      if (target - here > 240) target = Math.max(y - dist * 0.24, here + 200);
      y = Math.max(target, floor, 22);
      this.gates.push({ pos: new THREE.Vector3(x, y, z), heading: hd, dir: new THREE.Vector3(), state: 'pending', t: 0, vis: null, id: this.seq++ });
      dist = 230 + this.rnd() * 95;
    }
    this.orient();
  }

  orient() {
    const g = this.gates;
    for (let i = 0; i < g.length; i++) {
      const a = g[Math.max(i - 1, 0)].pos, b = g[Math.min(i + 1, g.length - 1)].pos;
      const d = g[i].dir.copy(b).sub(a);
      if (i === 0 || d.lengthSq() < 1) d.set(Math.sin(g[i].heading), 0, -Math.cos(g[i].heading));
      d.normalize();
      d.y = clamp(d.y, -0.35, 0.35);
      d.normalize();
      if (!g[i].vis) g[i].vis = this.obtain();
      g[i].vis.group.position.copy(g[i].pos);
      g[i].vis.group.quaternion.setFromUnitVectors(Z, d);
    }
  }

  start(glider) {
    this.clear();
    this.enabled = true;
    this.rnd = mulberry32(Math.floor(Math.random() * 1e9));
    this.extend(glider.pos, glider.psi, glider.pos.y - 15, 7);
  }

  stop() {
    this.enabled = false;
    this.clear();
  }

  next() {
    return this.gates.find((g) => g.state === 'pending');
  }

  update(dt, glider, events) {
    if (!this.enabled) return;
    const nxt = this.next();
    if (nxt) {
      const p0 = glider.prevPos, p1 = glider.pos;
      const d0 = v(p0, nxt.pos).dot(nxt.dir), d1 = v(p1, nxt.pos).dot(nxt.dir);
      if (d0 < 0 && d1 >= 0) {
        const t = d0 / (d0 - d1);
        const hit = new THREE.Vector3().lerpVectors(p0, p1, t);
        const r = hit.distanceTo(nxt.pos);
        if (r < INNER + 0.6) {
          nxt.state = 'passed';
          nxt.t = 0;
          events.push({ type: 'gate', perfect: r < 4, pos: nxt.pos.clone() });
        } else {
          nxt.state = 'missed';
          nxt.t = 0;
          events.push({ type: 'miss', close: r < RADIUS + 5 });
        }
      } else if (d1 > 40) {
        nxt.state = 'missed';
        nxt.t = 0;
        events.push({ type: 'miss', close: false });
      } else if (glider.pos.distanceTo(nxt.pos) > 1500) {
        // the player wandered off: lay a fresh course ahead of them
        this.clear();
        this.extend(glider.pos, glider.psi, glider.pos.y - 15, 7);
        events.push({ type: 'newcourse' });
        return;
      }
    }
    // keep enough gates ahead
    const pending = this.gates.filter((g) => g.state === 'pending').length;
    if (pending < 5 && this.gates.length) {
      const last = this.gates[this.gates.length - 1];
      this.extend(last.pos, last.heading, last.pos.y, 4);
    }
    // visuals
    let rank = 0;
    for (const g of this.gates) {
      const vis = g.vis;
      g.t += dt;
      if (g.state === 'pending') {
        const k = rank === 0 ? 2.4 : rank === 1 ? 1.0 : rank === 2 ? 0.55 : 0.32;
        const pulse = rank === 0 ? 1 + Math.sin(g.t * 5) * 0.12 : 1;
        vis.ringMat.uniforms.uIntensity.value = k * pulse;
        vis.discMat.uniforms.uIntensity.value = rank === 0 ? 1.2 : 0.4;
        vis.ringMat.uniforms.uFlash.value = 0;
        vis.discMat.uniforms.uFlash.value = 0;
        vis.ringMat.uniforms.uColor.value.setRGB(0.22, 1.0, 0.86);
        vis.group.scale.setScalar(1);
        vis.group.visible = rank < 6;
        if (rank === 0) {
          this.beam.position.copy(g.pos);
          const dist = glider.pos.distanceTo(g.pos);
          this.beam.material.uniforms.uIntensity.value = clamp((dist - 120) / 300, 0, 1) * 1.4;
          this.beam.visible = true;
        }
        rank++;
      } else {
        const passed = g.state === 'passed';
        const t = g.t;
        const fl = passed ? Math.max(0, 1 - t * 2.5) : 0;
        vis.ringMat.uniforms.uFlash.value = fl;
        vis.discMat.uniforms.uFlash.value = fl;
        if (!passed) vis.ringMat.uniforms.uColor.value.setRGB(1.0, 0.35, 0.25);
        vis.ringMat.uniforms.uIntensity.value = Math.max(0, 1.2 - t * 1.4);
        vis.discMat.uniforms.uIntensity.value = 0;
        vis.group.scale.setScalar(passed ? 1 + t * 0.9 : 1);
        if (t > 1.2) vis.group.visible = false;
      }
    }
    if (rank === 0) this.beam.visible = false;
    // recycle old gates
    while (this.gates.length && this.gates[0].state !== 'pending' && this.gates[0].t > 1.5) {
      const g = this.gates.shift();
      g.vis.used = false;
      g.vis.group.visible = false;
    }
  }
}

const _tmp = new THREE.Vector3();
function v(p, c) { return _tmp.copy(p).sub(c); }
