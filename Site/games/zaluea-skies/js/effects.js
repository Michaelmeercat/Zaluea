// Visual effects: wingtip vortex trails, wind streaks, particles (spray, sparks, dust) and thermal motes.
import * as THREE from '../lib/three.module.min.js';
import { G, COMMON } from './shaders.js';
import { clamp, mulberry32 } from './noise.js';

const TRAIL_N = 46;
const T1 = new THREE.Vector3(), T2 = new THREE.Vector3(), T3 = new THREE.Vector3();
const T4 = new THREE.Vector3(), T5 = new THREE.Vector3(), T6 = new THREE.Vector3();

function additive(vs, fs, extra = {}) {
  return new THREE.ShaderMaterial({
    uniforms: { ...G, ...extra },
    vertexShader: vs,
    fragmentShader: fs,
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
  });
}

class Trail {
  constructor(scene) {
    this.pts = [];
    for (let i = 0; i < TRAIL_N; i++) this.pts.push({ p: new THREE.Vector3(), a: 0 });
    this.head = 0;
    this.count = 0;
    const geo = new THREE.BufferGeometry();
    this.pos = new Float32Array(TRAIL_N * 2 * 3);
    this.alpha = new Float32Array(TRAIL_N * 2);
    geo.setAttribute('position', new THREE.BufferAttribute(this.pos, 3).setUsage(THREE.DynamicDrawUsage));
    geo.setAttribute('aAlpha', new THREE.BufferAttribute(this.alpha, 1).setUsage(THREE.DynamicDrawUsage));
    const idx = [];
    for (let i = 0; i < TRAIL_N - 1; i++) {
      const a = i * 2, b = a + 1, c = a + 2, d = a + 3;
      idx.push(a, b, c, b, d, c);
    }
    geo.setIndex(idx);
    this.geo = geo;
    this.mesh = new THREE.Mesh(geo, additive(/* glsl */`
      attribute float aAlpha;
      varying float vA;
      varying vec3 vWP;
      void main() {
        vA = aAlpha;
        vWP = position;
        gl_Position = projectionMatrix * viewMatrix * vec4(position, 1.0);
      }`, COMMON + /* glsl */`
      varying float vA;
      varying vec3 vWP;
      void main() {
        vec3 c = (uLightColor * 0.35 + uSkyAmb * 1.2 + vec3(0.05)) * vA;
        c *= 1.0 - fogFactor(vWP);
        gl_FragColor = outColor(c, 1.0);
      }`));
    this.mesh.frustumCulled = false;
    this.mesh.renderOrder = 4;
    scene.add(this.mesh);
  }

  reset() { this.count = 0; }

  push(p, a) {
    this.head = (this.head + 1) % TRAIL_N;
    this.pts[this.head].p.copy(p);
    this.pts[this.head].a = a;
    this.count = Math.min(this.count + 1, TRAIL_N);
  }

  build(camPos, width) {
    const side = T1, dir = T2, view = T3;
    for (let i = 0; i < TRAIL_N; i++) {
      const k = i < this.count ? i : this.count - 1;
      if (k < 0) { this.alpha[i * 2] = this.alpha[i * 2 + 1] = 0; continue; }
      const cur = this.pts[(this.head - k + TRAIL_N) % TRAIL_N];
      const nxt = this.pts[(this.head - Math.max(k - 1, 0) + TRAIL_N) % TRAIL_N];
      const prv = this.pts[(this.head - Math.min(k + 1, this.count - 1) + TRAIL_N) % TRAIL_N];
      dir.copy(nxt.p).sub(prv.p);
      if (dir.lengthSq() < 1e-6) dir.set(0, 0, 1);
      view.copy(cur.p).sub(camPos);
      side.crossVectors(dir, view).normalize();
      const life = 1 - k / (TRAIL_N - 1);
      const w = width * (0.4 + 0.6 * (1 - life) + 0.2);
      const a = cur.a * life * life * (i < this.count ? 1 : 0);
      this.pos[i * 6] = cur.p.x + side.x * w; this.pos[i * 6 + 1] = cur.p.y + side.y * w; this.pos[i * 6 + 2] = cur.p.z + side.z * w;
      this.pos[i * 6 + 3] = cur.p.x - side.x * w; this.pos[i * 6 + 4] = cur.p.y - side.y * w; this.pos[i * 6 + 5] = cur.p.z - side.z * w;
      this.alpha[i * 2] = this.alpha[i * 2 + 1] = a;
    }
    this.geo.attributes.position.needsUpdate = true;
    this.geo.attributes.aAlpha.needsUpdate = true;
  }
}

const MAXP = 700;

export class Effects {
  constructor(scene) {
    this.trailL = new Trail(scene);
    this.trailR = new Trail(scene);
    this.trailTimer = 0;
    this.rnd = mulberry32(42);

    // wind streaks
    this.nStreak = 80;
    this.streaks = [];
    for (let i = 0; i < this.nStreak; i++) this.streaks.push(new THREE.Vector3(1e9, 0, 0));
    const sg = new THREE.BufferGeometry();
    this.sPos = new Float32Array(this.nStreak * 6);
    this.sA = new Float32Array(this.nStreak * 2);
    sg.setAttribute('position', new THREE.BufferAttribute(this.sPos, 3).setUsage(THREE.DynamicDrawUsage));
    sg.setAttribute('aAlpha', new THREE.BufferAttribute(this.sA, 1).setUsage(THREE.DynamicDrawUsage));
    this.streakMesh = new THREE.LineSegments(sg, additive(/* glsl */`
      attribute float aAlpha;
      varying float vA;
      void main() { vA = aAlpha; gl_Position = projectionMatrix * viewMatrix * vec4(position, 1.0); }`,
    COMMON + /* glsl */`
      varying float vA;
      void main() { gl_FragColor = outColor((uSkyAmb * 1.6 + uLightColor * 0.25 + 0.03) * vA, 1.0); }`));
    this.streakMesh.frustumCulled = false;
    this.streakMesh.renderOrder = 4;
    scene.add(this.streakMesh);

    // particles
    this.parts = [];
    const pg = new THREE.BufferGeometry();
    this.pPos = new Float32Array(MAXP * 3);
    this.pCol = new Float32Array(MAXP * 4);
    this.pSize = new Float32Array(MAXP);
    pg.setAttribute('position', new THREE.BufferAttribute(this.pPos, 3).setUsage(THREE.DynamicDrawUsage));
    pg.setAttribute('aCol', new THREE.BufferAttribute(this.pCol, 4).setUsage(THREE.DynamicDrawUsage));
    pg.setAttribute('aSize', new THREE.BufferAttribute(this.pSize, 1).setUsage(THREE.DynamicDrawUsage));
    pg.setDrawRange(0, 0);
    this.pGeo = pg;
    this.pointScale = { value: 600 };
    const pm = new THREE.ShaderMaterial({
      uniforms: { ...G, uScale: this.pointScale },
      transparent: true,
      depthWrite: false,
      vertexShader: /* glsl */`
        uniform float uScale;
        attribute vec4 aCol;
        attribute float aSize;
        varying vec4 vCol;
        void main() {
          vCol = aCol;
          vec4 mv = viewMatrix * vec4(position, 1.0);
          gl_PointSize = clamp(aSize * uScale / max(-mv.z, 0.5), 1.0, 256.0);
          gl_Position = projectionMatrix * mv;
        }`,
      fragmentShader: COMMON + /* glsl */`
        varying vec4 vCol;
        void main() {
          vec2 q = gl_PointCoord * 2.0 - 1.0;
          float a = smoothstep(1.0, 0.2, dot(q, q)) * vCol.a;
          if (a < 0.003) discard;
          vec3 lit = vCol.rgb * (uLightColor * 0.55 + uSkyAmb * 1.3);
          gl_FragColor = outColor(lit, a);
        }`,
    });
    this.points = new THREE.Points(pg, pm);
    this.points.frustumCulled = false;
    this.points.renderOrder = 4;
    scene.add(this.points);

    // glowing sparks (additive) share the same layout
    const sg2 = new THREE.BufferGeometry();
    this.gPos = new Float32Array(240 * 3);
    this.gCol = new Float32Array(240 * 4);
    this.gSize = new Float32Array(240);
    sg2.setAttribute('position', new THREE.BufferAttribute(this.gPos, 3).setUsage(THREE.DynamicDrawUsage));
    sg2.setAttribute('aCol', new THREE.BufferAttribute(this.gCol, 4).setUsage(THREE.DynamicDrawUsage));
    sg2.setAttribute('aSize', new THREE.BufferAttribute(this.gSize, 1).setUsage(THREE.DynamicDrawUsage));
    sg2.setDrawRange(0, 0);
    this.gGeo = sg2;
    this.sparks = [];
    const gm = new THREE.ShaderMaterial({
      uniforms: { ...G, uScale: this.pointScale },
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      vertexShader: pm.vertexShader,
      fragmentShader: COMMON + /* glsl */`
        varying vec4 vCol;
        void main() {
          vec2 q = gl_PointCoord * 2.0 - 1.0;
          float a = exp(-dot(q, q) * 4.0) * vCol.a;
          gl_FragColor = outColor(vCol.rgb * a, 1.0);
        }`,
    });
    this.glow = new THREE.Points(sg2, gm);
    this.glow.frustumCulled = false;
    this.glow.renderOrder = 5;
    scene.add(this.glow);

    // thermal motes, animated entirely on the GPU
    const NM = 900;
    const mg = new THREE.BufferGeometry();
    const seeds = new Float32Array(NM * 4);
    const r = mulberry32(7);
    for (let i = 0; i < NM; i++) {
      seeds[i * 4] = r(); seeds[i * 4 + 1] = r(); seeds[i * 4 + 2] = r(); seeds[i * 4 + 3] = i % 4;
    }
    mg.setAttribute('position', new THREE.BufferAttribute(new Float32Array(NM * 3), 3));
    mg.setAttribute('aSeed', new THREE.BufferAttribute(seeds, 4));
    this.thU = {
      uTh: { value: [new THREE.Vector4(), new THREE.Vector4(), new THREE.Vector4(), new THREE.Vector4()] },
      uTh2: { value: [new THREE.Vector4(), new THREE.Vector4(), new THREE.Vector4(), new THREE.Vector4()] },
    };
    const mm = new THREE.ShaderMaterial({
      uniforms: { ...G, uScale: this.pointScale, ...this.thU },
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      vertexShader: /* glsl */`
        uniform float uTime;
        uniform float uScale;
        uniform vec3 uCamPos;
        uniform vec4 uTh[4];
        uniform vec4 uTh2[4];
        attribute vec4 aSeed;
        varying float vA;
        void main() {
          int k = int(aSeed.w + 0.5);
          vec4 t = uTh[k];
          vec4 t2 = uTh2[k];
          float H = max(t2.x - t.w, 10.0);
          float rise = 2.2 + t2.y * 0.5;
          float ang = aSeed.x * 6.2831 + uTime * (0.18 + aSeed.z * 0.25);
          float rad = t.z * 0.9 * sqrt(aSeed.y);
          float h = mod(aSeed.z * H + uTime * rise * (0.7 + aSeed.x * 0.6), H);
          vec3 p = vec3(t.x + cos(ang) * rad, t.w + h, t.y + sin(ang) * rad);
          vec4 mv = viewMatrix * vec4(p, 1.0);
          float d = length(p - uCamPos);
          vA = t2.z * smoothstep(0.0, 0.08, h / H) * (1.0 - smoothstep(0.75, 1.0, h / H)) * (1.0 - smoothstep(700.0, 1500.0, d));
          gl_PointSize = clamp(1.6 * uScale / max(-mv.z, 1.0), 1.0, 24.0);
          gl_Position = projectionMatrix * mv;
        }`,
      fragmentShader: COMMON + /* glsl */`
        varying float vA;
        void main() {
          vec2 q = gl_PointCoord * 2.0 - 1.0;
          float a = exp(-dot(q, q) * 3.0) * vA;
          if (a < 0.002) discard;
          vec3 c = (uLightColor * vec3(1.0, 0.85, 0.6) * 0.5 + uSkyAmb * 0.9 + vec3(0.04, 0.035, 0.02)) * a * 0.9;
          gl_FragColor = outColor(c, 1.0);
        }`,
    });
    this.motes = new THREE.Points(mg, mm);
    this.motes.frustumCulled = false;
    this.motes.renderOrder = 4;
    scene.add(this.motes);
  }

  setViewport(heightPx, fovDeg) {
    this.pointScale.value = heightPx / (2 * Math.tan(THREE.MathUtils.degToRad(fovDeg) / 2));
  }

  setThermals(list, cam) {
    const arr = list.slice().sort((a, b) => Math.hypot(a.x - cam.x, a.z - cam.z) - Math.hypot(b.x - cam.x, b.z - cam.z));
    for (let i = 0; i < 4; i++) {
      const th = arr[i];
      if (th) {
        this.thU.uTh.value[i].set(th.x, th.z, th.r, th.ground);
        this.thU.uTh2.value[i].set(th.top - 120, th.s, 1, 0);
      } else {
        this.thU.uTh2.value[i].set(0, 0, 0, 0);
      }
    }
  }

  resetTrails() {
    this.trailL.reset();
    this.trailR.reset();
  }

  emit(kind, pos, vel, n) {
    for (let i = 0; i < n; i++) {
      const R = this.rnd;
      if (kind === 'spark') {
        if (this.sparks.length >= 240) break;
        const dir = new THREE.Vector3(R() - 0.5, R() - 0.5, R() - 0.5).normalize();
        this.sparks.push({
          p: pos.clone().addScaledVector(dir, 6 + R() * 5), v: dir.multiplyScalar(14 + R() * 20).addScaledVector(vel, 0.25),
          life: 0.7 + R() * 0.6, age: 0, size: 1.2 + R() * 1.4, c: [0.4, 2.6, 2.2], drag: 2.2, g: 0,
        });
        continue;
      }
      if (this.parts.length >= MAXP) break;
      if (kind === 'spray') {
        this.parts.push({
          p: pos.clone().add(new THREE.Vector3((R() - 0.5) * 3, 0, (R() - 0.5) * 3)),
          v: new THREE.Vector3(vel.x * 0.35 + (R() - 0.5) * 6, 3 + R() * 7, vel.z * 0.35 + (R() - 0.5) * 6),
          life: 0.8 + R() * 0.8, age: 0, size: 0.8 + R() * 1.6, grow: 2.5, c: [1, 1, 1], a: 0.55, drag: 1.2, g: 9.8,
        });
      } else if (kind === 'splash') {
        const a = R() * Math.PI * 2, s = 6 + R() * 18;
        this.parts.push({
          p: pos.clone(), v: new THREE.Vector3(Math.cos(a) * s * 0.5, 8 + R() * 22, Math.sin(a) * s * 0.5),
          life: 1.4 + R() * 1.4, age: 0, size: 1.5 + R() * 3, grow: 4, c: [1, 1, 1], a: 0.7, drag: 0.8, g: 9.8,
        });
      } else if (kind === 'dust') {
        const a = R() * Math.PI * 2, s = 3 + R() * 10;
        this.parts.push({
          p: pos.clone(), v: new THREE.Vector3(Math.cos(a) * s, 2 + R() * 7, Math.sin(a) * s),
          life: 2 + R() * 2, age: 0, size: 3 + R() * 4, grow: 6, c: [0.55, 0.45, 0.33], a: 0.6, drag: 1.0, g: -0.4,
        });
      } else if (kind === 'debris') {
        this.parts.push({
          p: pos.clone(), v: new THREE.Vector3((R() - 0.5) * 30, 6 + R() * 16, (R() - 0.5) * 30).addScaledVector(vel, 0.3),
          life: 2.5 + R(), age: 0, size: 0.35 + R() * 0.4, grow: 0, c: [0.85, 0.85, 0.87], a: 1, drag: 0.3, g: 9.8,
        });
      }
    }
  }

  update(dt, glider, camPos, opts) {
    // ---- trails
    const strength = clamp((glider.n - 1.2) * 1.4 + (glider.V - 52) / 30, 0, 1) * (opts.trails ? 1 : 0);
    this.trailTimer += dt;
    if (this.trailTimer > 0.03) {
      this.trailTimer = 0;
      this.trailL.push(glider.tipL, strength * 0.5);
      this.trailR.push(glider.tipR, strength * 0.5);
    } else {
      // keep the head glued to the wingtip
      this.trailL.pts[this.trailL.head].p.copy(glider.tipL);
      this.trailR.pts[this.trailR.head].p.copy(glider.tipR);
    }
    this.trailL.build(camPos, 0.16);
    this.trailR.build(camPos, 0.16);

    // ---- wind streaks
    const sp = glider.V;
    const vis = clamp((sp - 26) / 40, 0, 1) * (opts.streaks ? 1 : 0);
    const vel = glider.vel;
    const vdir = T4.copy(vel).normalize();
    const len = sp * 0.045;
    for (let i = 0; i < this.nStreak; i++) {
      const s = this.streaks[i];
      const rel = T5.copy(s).sub(camPos);
      if (rel.lengthSq() > 55 * 55 || rel.dot(vdir) < -25) {
        const R = this.rnd;
        s.copy(camPos).addScaledVector(vdir, 20 + R() * 35).add(T6.set((R() - 0.5) * 50, (R() - 0.5) * 30, (R() - 0.5) * 50));
      }
      const d = s.distanceTo(camPos);
      const a = vis * clamp(1 - d / 50, 0, 1) * clamp((d - 3) / 6, 0, 1) * 0.18;
      this.sPos[i * 6] = s.x; this.sPos[i * 6 + 1] = s.y; this.sPos[i * 6 + 2] = s.z;
      this.sPos[i * 6 + 3] = s.x - vdir.x * len; this.sPos[i * 6 + 4] = s.y - vdir.y * len; this.sPos[i * 6 + 5] = s.z - vdir.z * len;
      this.sA[i * 2] = a; this.sA[i * 2 + 1] = 0;
    }
    this.streakMesh.geometry.attributes.position.needsUpdate = true;
    this.streakMesh.geometry.attributes.aAlpha.needsUpdate = true;
    this.streakMesh.visible = vis > 0.01;

    // ---- particles
    let n = 0;
    for (let i = this.parts.length - 1; i >= 0; i--) {
      const p = this.parts[i];
      p.age += dt;
      if (p.age > p.life) { this.parts.splice(i, 1); continue; }
      p.v.y -= p.g * dt;
      p.v.multiplyScalar(Math.exp(-p.drag * dt));
      p.p.addScaledVector(p.v, dt);
      if (p.g > 0 && p.p.y < 0 && p.c[0] === 1) { p.p.y = 0; p.v.y = 0; }
    }
    for (const p of this.parts) {
      const t = p.age / p.life;
      this.pPos[n * 3] = p.p.x; this.pPos[n * 3 + 1] = p.p.y; this.pPos[n * 3 + 2] = p.p.z;
      this.pCol[n * 4] = p.c[0]; this.pCol[n * 4 + 1] = p.c[1]; this.pCol[n * 4 + 2] = p.c[2];
      this.pCol[n * 4 + 3] = p.a * (1 - t) * Math.min(1, p.age * 10);
      this.pSize[n] = p.size + p.grow * t;
      n++;
    }
    this.pGeo.setDrawRange(0, n);
    if (n) {
      this.pGeo.attributes.position.needsUpdate = true;
      this.pGeo.attributes.aCol.needsUpdate = true;
      this.pGeo.attributes.aSize.needsUpdate = true;
    }

    let m = 0;
    for (let i = this.sparks.length - 1; i >= 0; i--) {
      const p = this.sparks[i];
      p.age += dt;
      if (p.age > p.life) { this.sparks.splice(i, 1); continue; }
      p.v.multiplyScalar(Math.exp(-p.drag * dt));
      p.p.addScaledVector(p.v, dt);
    }
    for (const p of this.sparks) {
      const t = p.age / p.life;
      this.gPos[m * 3] = p.p.x; this.gPos[m * 3 + 1] = p.p.y; this.gPos[m * 3 + 2] = p.p.z;
      this.gCol[m * 4] = p.c[0]; this.gCol[m * 4 + 1] = p.c[1]; this.gCol[m * 4 + 2] = p.c[2];
      this.gCol[m * 4 + 3] = (1 - t) * (1 - t);
      this.gSize[m] = p.size;
      m++;
    }
    this.gGeo.setDrawRange(0, m);
    if (m) {
      this.gGeo.attributes.position.needsUpdate = true;
      this.gGeo.attributes.aCol.needsUpdate = true;
      this.gGeo.attributes.aSize.needsUpdate = true;
    }
  }
}
