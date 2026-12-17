// The sailplane: procedural model plus a point-mass glide flight model.
import * as THREE from '../lib/three.module.min.js';
import { litMaterial, COMMON, G } from './shaders.js';
import { clamp } from './noise.js';

const WHITE = [0.8, 0.81, 0.83];
const RED = [0.75, 0.05, 0.03];
const DARK = [0.025, 0.03, 0.04];
const GREY = [0.3, 0.31, 0.33];

function paint(geo, fn) {
  const p = geo.getAttribute('position');
  const c = new Float32Array(p.count * 3);
  for (let i = 0; i < p.count; i++) {
    const rgb = typeof fn === 'function' ? fn(p.getX(i), p.getY(i), p.getZ(i)) : fn;
    c[i * 3] = rgb[0]; c[i * 3 + 1] = rgb[1]; c[i * 3 + 2] = rgb[2];
  }
  geo.setAttribute('color', new THREE.BufferAttribute(c, 3));
  return geo;
}

function mergeParts(parts) {
  const list = parts.map((g) => {
    if (!g.getAttribute('normal')) g.computeVertexNormals();
    return g.index ? g.toNonIndexed() : g;
  });
  let total = 0;
  for (const g of list) total += g.getAttribute('position').count;
  const pos = new Float32Array(total * 3), nor = new Float32Array(total * 3), col = new Float32Array(total * 3);
  let o = 0;
  for (const g of list) {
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
  out.computeBoundingSphere();
  return out;
}

// Airfoil loop (chord fraction, thickness fraction), LE -> upper -> TE -> lower.
const FOIL = [
  [0, 0], [0.025, 0.028], [0.1, 0.052], [0.28, 0.064], [0.5, 0.052], [0.75, 0.027], [1, 0.004],
  [0.75, -0.006], [0.5, -0.014], [0.28, -0.024], [0.1, -0.028], [0.025, -0.019],
];

// Lofted surface through stations {x, y, z (leading edge), chord, thick, color}.
function loft(stations, mirror, capEnd = true) {
  const L = FOIL.length;
  const pos = [], col = [], idx = [];
  for (const s of stations) {
    for (const [c, t] of FOIL) {
      pos.push((mirror ? -1 : 1) * s.x, s.y + t * s.chord * (s.thick || 1), s.z + c * s.chord);
      col.push(...s.color);
    }
  }
  for (let k = 0; k < stations.length - 1; k++) {
    for (let i = 0; i < L; i++) {
      const a = k * L + i, b = k * L + ((i + 1) % L), c = (k + 1) * L + i, d = (k + 1) * L + ((i + 1) % L);
      if (!mirror) idx.push(a, b, c, b, d, c);
      else idx.push(a, c, b, b, c, d);
    }
  }
  if (capEnd) {
    const last = stations.length - 1;
    const s = stations[last];
    const ci = pos.length / 3;
    pos.push((mirror ? -1 : 1) * s.x, s.y + 0.02 * s.chord, s.z + 0.35 * s.chord);
    col.push(...s.color);
    for (let i = 0; i < L; i++) {
      const a = last * L + i, b = last * L + ((i + 1) % L);
      if (!mirror) idx.push(ci, a, b); else idx.push(ci, b, a);
    }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
  g.setIndex(idx);
  g.computeVertexNormals();
  return g;
}

const SPAN = 8.45;
const DIH = Math.tan(3.2 * Math.PI / 180);
function wingStation(x, color, cut = 0) {
  const chord = 0.98 - ((x - 0.3) / (SPAN - 0.3)) * 0.6;
  return { x, y: 0.34 + x * DIH, z: -0.82 + (x - 0.3) * 0.028, chord: chord - cut, thick: chord / (chord - cut), color };
}

function buildWing(mirror) {
  const ail = 0.2;
  const st = [
    wingStation(0.25, WHITE), wingStation(2.4, WHITE), wingStation(4.55, WHITE),
    wingStation(4.6, WHITE, ail), wingStation(6.9, WHITE, ail), wingStation(6.92, RED, ail),
    wingStation(7.85, RED, ail), wingStation(7.9, RED), wingStation(SPAN, RED),
  ];
  return loft(st, mirror);
}

function buildModel() {
  // fuselage (lathe) — nose towards -z
  const prof = [
    [0, 2.62], [0.12, 2.52], [0.22, 2.36], [0.31, 2.08], [0.37, 1.7], [0.395, 1.2], [0.385, 0.6],
    [0.34, 0.0], [0.25, -0.7], [0.17, -1.6], [0.13, -2.6], [0.105, -3.6], [0.085, -4.4], [0.04, -4.62], [0, -4.66],
  ].reverse().map(([r, y]) => new THREE.Vector2(r, y));
  const fus = new THREE.LatheGeometry(prof, 18);
  fus.rotateX(-Math.PI / 2);
  const fp = fus.getAttribute('position');
  for (let i = 0; i < fp.count; i++) {
    const z = fp.getZ(i);
    fp.setX(i, fp.getX(i) * 0.86);
    fp.setY(i, fp.getY(i) * 1.05 + (z > 0.4 ? (z - 0.4) * 0.045 : 0));
  }
  fus.computeVertexNormals();
  paint(fus, (x, y, z) => (z > 3.9 && y > 0.12 ? RED : y < -0.33 && z < 0.6 && z > -0.4 ? GREY : WHITE));

  const wingR = buildWing(false);
  const wingL = buildWing(true);

  // winglets
  const tipY = 0.34 + SPAN * DIH;
  const wl = (s) => {
    const g = new THREE.BoxGeometry(0.035, 0.5, 0.34);
    g.translate(0, 0.25, 0);
    g.rotateZ(-0.18 * s);
    g.translate(s * (SPAN - 0.02), tipY, -0.82 + (SPAN - 0.3) * 0.028 + 0.14);
    return paint(g, RED);
  };

  // fin (YZ shape extruded along x)
  const fin = new THREE.Shape();
  fin.moveTo(3.45, 0.15); fin.lineTo(4.38, 0.18); fin.lineTo(4.3, 1.36); fin.lineTo(3.92, 1.36); fin.lineTo(3.45, 0.15);
  const finG = new THREE.ExtrudeGeometry(fin, { depth: 0.07, bevelEnabled: false, steps: 1 });
  // shape is in XY; map shape x -> z, shape y -> y, extrusion z -> x
  const fpos = finG.getAttribute('position');
  for (let i = 0; i < fpos.count; i++) {
    const sx = fpos.getX(i), sy = fpos.getY(i), sz = fpos.getZ(i);
    fpos.setXYZ(i, sz - 0.035, sy, sx);
  }
  finG.computeVertexNormals();
  paint(finG, (x, y) => (y > 1.0 ? RED : WHITE));
  // flip winding (axis swap mirrored the geometry)
  const finFixed = finG.index ? finG.toNonIndexed() : finG;
  const fa = finFixed.getAttribute('position').array;
  const ca = finFixed.getAttribute('color').array;
  for (let t = 0; t < fa.length; t += 9) {
    for (let k = 0; k < 3; k++) {
      const tmp = fa[t + 3 + k]; fa[t + 3 + k] = fa[t + 6 + k]; fa[t + 6 + k] = tmp;
      const tc = ca[t + 3 + k]; ca[t + 3 + k] = ca[t + 6 + k]; ca[t + 6 + k] = tc;
    }
  }
  finFixed.computeVertexNormals();

  // horizontal stabiliser on top of the fin (T-tail)
  const stab = (mirror) => loft([
    { x: 0.02, y: 1.37, z: 3.88, chord: 0.44, color: WHITE },
    { x: 1.45, y: 1.37, z: 3.98, chord: 0.3, color: RED },
  ], mirror);

  const body = mergeParts([fus, wingR, wingL, wl(1), wl(-1), finFixed, stab(false), stab(true)]);

  const canopy = new THREE.SphereGeometry(1, 24, 14, 0, Math.PI * 2, 0, Math.PI * 0.55);
  canopy.scale(0.3, 0.34, 0.74);
  canopy.translate(0, 0.2, -1.15);
  paint(canopy, [0.02, 0.03, 0.05]);

  // control surfaces, each built in its own hinge frame
  const aileron = (mirror) => {
    const m = mirror ? -1 : 1;
    const x0 = 4.62, x1 = 7.84;
    const s0 = wingStation(x0, WHITE), s1 = wingStation(x1, WHITE);
    const p0 = new THREE.Vector3(m * x0, s0.y + 0.004, s0.z + s0.chord - 0.2);
    const p1 = new THREE.Vector3(m * x1, s1.y + 0.004, s1.z + s1.chord - 0.2);
    const len = p0.distanceTo(p1);
    const g = new THREE.BoxGeometry(len, 0.02, 0.2).translate(m * len / 2, 0, 0.1);
    paint(g, (x) => (Math.abs(x) > 6.92 - x0 ? RED : WHITE));
    const yaw = Math.atan2(-(p1.z - p0.z), Math.abs(p1.x - p0.x)) * m;
    const roll = Math.atan2(p1.y - p0.y, Math.abs(p1.x - p0.x)) * m;
    return { geo: g, pos: p0, yaw, roll };
  };

  const rudderG = paint(new THREE.BoxGeometry(0.05, 1.15, 0.25).translate(0, 0.6, 0.125), (x, y) => (y > 0.85 ? RED : WHITE));
  const elevSt = (mirror) => loft([
    { x: 0.02, y: 0, z: 0, chord: 0.2, color: WHITE },
    { x: 1.42, y: 0, z: 0, chord: 0.16, color: RED },
  ], mirror);
  const elev = mergeParts([elevSt(false), elevSt(true)]);

  return { body, canopy, aileronR: aileron(false), aileronL: aileron(true), rudderG, elev };
}

function canopyMaterial() {
  return new THREE.ShaderMaterial({
    uniforms: { ...G },
    transparent: true,
    vertexShader: /* glsl */`
      varying vec3 vWP; varying vec3 vN;
      void main() {
        vec4 wp = modelMatrix * vec4(position, 1.0);
        vWP = wp.xyz; vN = normalize(mat3(modelMatrix) * normal);
        gl_Position = projectionMatrix * viewMatrix * wp;
      }`,
    fragmentShader: COMMON + /* glsl */`
      varying vec3 vWP; varying vec3 vN;
      void main() {
        vec3 n = normalize(vN);
        vec3 V = normalize(uCamPos - vWP);
        float fres = 0.06 + 0.94 * pow(1.0 - max(dot(n, V), 0.0), 4.0);
        vec3 R = reflect(-V, n);
        vec3 c = skyBase(R) * fres * 1.2;
        vec3 H = normalize(uLightDir + V);
        c += uLightColor * pow(max(dot(n, H), 0.0), 220.0) * 6.0;
        c = applyFog(c, vWP);
        gl_FragColor = outColor(c + vec3(0.004, 0.006, 0.01), clamp(0.45 + fres * 0.6, 0.0, 0.95));
      }`,
  });
}

const K0 = 1.85e-4;
const K1 = 320;
const GRAV = 9.81;

export class Glider {
  constructor(scene) {
    const m = buildModel();
    this.group = new THREE.Group();
    this.group.rotation.order = 'YXZ';
    const mat = litMaterial({ gloss: 60, spec: 0.55, refl: 0.4 });
    this.body = new THREE.Mesh(m.body, mat);
    this.canopy = new THREE.Mesh(m.canopy, canopyMaterial());
    this.canopy.renderOrder = 3;
    this.group.add(this.body, this.canopy);
    const pivot = (geo, at, yaw = 0, roll = 0) => {
      const outer = new THREE.Group();
      outer.position.copy(at);
      outer.rotation.set(0, yaw, roll, 'YZX');
      const inner = new THREE.Group();
      inner.add(new THREE.Mesh(geo, mat));
      outer.add(inner);
      this.group.add(outer);
      return inner;
    };
    this.ailR = pivot(m.aileronR.geo, m.aileronR.pos, m.aileronR.yaw, m.aileronR.roll);
    this.ailL = pivot(m.aileronL.geo, m.aileronL.pos, m.aileronL.yaw, m.aileronL.roll);
    this.rudder = pivot(m.rudderG, new THREE.Vector3(0, 0.19, 4.35));
    this.elevator = pivot(m.elev, new THREE.Vector3(0, 1.37, 4.3));
    scene.add(this.group);

    this.pos = new THREE.Vector3();
    this.prevPos = new THREE.Vector3();
    this.vel = new THREE.Vector3();
    this.forward = new THREE.Vector3(0, 0, -1);
    this.right = new THREE.Vector3(1, 0, 0);
    this.up = new THREE.Vector3(0, 1, 0);
    this.tipL = new THREE.Vector3();
    this.tipR = new THREE.Vector3();
    this.nose = new THREE.Vector3();
    this.tail = new THREE.Vector3();
    this.belly = new THREE.Vector3();
    this.reset(new THREE.Vector3(0, 500, 0), 0, 38);
  }

  reset(pos, heading, speed) {
    this.pos.copy(pos);
    this.prevPos.copy(pos);
    this.psi = heading;
    this.gamma = -0.04;
    this.bank = 0;
    this.V = speed;
    this.n = 1;
    this.gRate = 0;
    this.turnRate = 0;
    this.lift = 0;
    this.vs = 0;
    this.stalled = false;
    this.stallTime = 0;
    this.boost = 0;
    this.alpha = 0.03;
    this.turbB = 0; this.turbP = 0;
    this.visualRoll = 0;
    this.syncTransform();
  }

  update(dt, input, airLift, assist = true) {
    // ---- bank (roll)
    const maxBank = 1.18;
    const target = clamp(input.roll, -1, 1) * maxBank;
    let dB = (target - this.bank) * (1 - Math.exp(-dt * 3.4));
    const maxRate = 1.9 * dt;
    dB = clamp(dB, -maxRate, maxRate);
    this.bank += dB + this.turbB * dt;
    this.rollRate = dB / Math.max(dt, 1e-4);

    // ---- pitch (flight path angle rate)
    const vStall = 19 * Math.sqrt(Math.max(this.n, 1));
    let rate = clamp(input.pitch, -1, 1) * 0.85;
    if (Math.abs(input.pitch) < 0.06) rate += (-0.045 - this.gamma) * 0.55;
    const margin = this.V - vStall;
    if (assist && margin < 7 && rate > 0) rate *= clamp(margin / 7, 0, 1);
    if (margin < 4) rate -= (4 - margin) * 0.09;
    this.stalled = margin < 0;
    if (this.stalled) {
      this.stallTime += dt;
      rate -= 0.9;
      this.bank += Math.sin(this.stallTime * 7.3) * 0.6 * dt;
    } else {
      this.stallTime = 0;
    }
    rate += this.turbP;
    this.gRate = rate;
    this.gamma = clamp(this.gamma + rate * dt, -1.35, 1.05);

    // ---- turning (coordinated)
    this.turnRate = (GRAV * Math.tan(this.bank) / Math.max(this.V, 14)) * 1.25;
    this.psi += this.turnRate * dt;

    // ---- energy
    this.n = 1 / Math.cos(this.bank) + Math.max(this.V * rate / GRAV, -0.5) * 0.6;
    const V = this.V;
    const n2 = this.n * this.n;
    let dV = -GRAV * Math.sin(this.gamma) - (K0 * V * V + K1 * n2 / (V * V));
    if (V > 76) dV -= (V - 76) * 0.4;
    if (this.boost > 0) {
      const b = Math.min(this.boost, 30 * dt);
      dV += b / dt;
      this.boost -= b;
    }
    this.V = Math.max(V + dV * dt, 9);

    // ---- integrate
    const cg = Math.cos(this.gamma);
    this.lift = airLift;
    this.vel.set(Math.sin(this.psi) * cg * this.V, Math.sin(this.gamma) * this.V + airLift, -Math.cos(this.psi) * cg * this.V);
    this.prevPos.copy(this.pos);
    this.pos.addScaledVector(this.vel, dt);
    this.vs = this.vel.y;

    // visual angle of attack
    const aoa = clamp(0.032 * this.n * (38 / this.V) * (38 / this.V), -0.04, 0.3);
    this.alpha += (aoa - this.alpha) * (1 - Math.exp(-dt * 4));
    this.syncTransform();

    // control surfaces
    const ail = clamp(dB * 18 + input.roll * 0.25, -0.45, 0.45);
    this.ailR.rotation.x = -ail;
    this.ailL.rotation.x = ail;
    this.elevator.rotation.x = clamp(-rate * 0.4, -0.35, 0.35);
    this.rudder.rotation.y = clamp(-this.turnRate * 0.5, -0.3, 0.3);
  }

  syncTransform() {
    const g = this.group;
    g.position.copy(this.pos);
    g.rotation.set(this.gamma + this.alpha, -this.psi, -this.bank, 'YXZ');
    g.updateMatrixWorld(true);
    const e = g.matrixWorld.elements;
    this.right.set(e[0], e[1], e[2]);
    this.up.set(e[4], e[5], e[6]);
    this.forward.set(-e[8], -e[9], -e[10]);
    const m = g.matrixWorld;
    this.tipR.set(SPAN, 0.34 + SPAN * DIH, -0.6).applyMatrix4(m);
    this.tipL.set(-SPAN, 0.34 + SPAN * DIH, -0.6).applyMatrix4(m);
    this.nose.set(0, 0, -2.6).applyMatrix4(m);
    this.tail.set(0, 0.25, 4.5).applyMatrix4(m);
    this.belly.set(0, -0.42, -0.3).applyMatrix4(m);
  }

  get speedKmh() { return this.V * 3.6; }
}
