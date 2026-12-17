// Cinematic post-processing: HDR bloom, sun shafts, lens flare, ACES tone mapping and grading.
import * as THREE from '../lib/three.module.min.js';

const VS = /* glsl */`
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position.xy, 0.0, 1.0);
  }`;

function passMat(fs, uniforms) {
  return new THREE.ShaderMaterial({
    uniforms,
    vertexShader: VS,
    fragmentShader: fs,
    depthTest: false,
    depthWrite: false,
  });
}

const PREFILTER = /* glsl */`
  uniform sampler2D tMain;
  uniform vec2 uTexel;
  uniform float uThreshold;
  uniform float uInScale;
  uniform vec3 uCamRight;
  uniform vec3 uCamUp;
  uniform vec3 uCamFwd;
  uniform vec2 uTan;
  varying vec2 vUv;
  float lum(vec3 c) { return dot(c, vec3(0.2126, 0.7152, 0.0722)); }
  void main() {
    vec4 a = texture2D(tMain, vUv + uTexel * vec2(-1.0, -1.0));
    vec4 b = texture2D(tMain, vUv + uTexel * vec2(1.0, -1.0));
    vec4 c = texture2D(tMain, vUv + uTexel * vec2(-1.0, 1.0));
    vec4 d = texture2D(tMain, vUv + uTexel * vec2(1.0, 1.0));
    a.rgb *= uInScale; b.rgb *= uInScale; c.rgb *= uInScale; d.rgb *= uInScale;
    float wa = 1.0 / (1.0 + lum(a.rgb)), wb = 1.0 / (1.0 + lum(b.rgb));
    float wc = 1.0 / (1.0 + lum(c.rgb)), wd = 1.0 / (1.0 + lum(d.rgb));
    vec3 col = (a.rgb * wa + b.rgb * wb + c.rgb * wc + d.rgb * wd) / (wa + wb + wc + wd);
    col = min(col, vec3(60.0));
    float br = max(col.r, max(col.g, col.b));
    float knee = uThreshold * 0.6;
    float soft = clamp(br - uThreshold + knee, 0.0, 2.0 * knee);
    soft = soft * soft / (4.0 * knee + 1e-4);
    float contrib = max(soft, br - uThreshold) / max(br, 1e-4);
    float alpha = clamp((a.a + b.a + c.a + d.a) * 0.25, 0.0, 1.0);
    vec2 ndc = vUv * 2.0 - 1.0;
    vec3 ray = normalize(uCamFwd + uCamRight * ndc.x * uTan.x + uCamUp * ndc.y * uTan.y);
    float sky = (1.0 - alpha) * smoothstep(-0.01, 0.04, ray.y);
    gl_FragColor = vec4(col * contrib, sky);
  }`;

const DOWN = /* glsl */`
  uniform sampler2D tSrc;
  uniform vec2 uTexel;
  varying vec2 vUv;
  void main() {
    vec4 s = texture2D(tSrc, vUv + uTexel * vec2(-1.0, -1.0));
    s += texture2D(tSrc, vUv + uTexel * vec2(1.0, -1.0));
    s += texture2D(tSrc, vUv + uTexel * vec2(-1.0, 1.0));
    s += texture2D(tSrc, vUv + uTexel * vec2(1.0, 1.0));
    gl_FragColor = s * 0.25;
  }`;

const UP = /* glsl */`
  uniform sampler2D tSrc;
  uniform sampler2D tAdd;
  uniform vec2 uTexel;
  uniform float uSpread;
  varying vec2 vUv;
  void main() {
    vec2 t = uTexel * uSpread;
    vec3 s = texture2D(tSrc, vUv).rgb * 4.0;
    s += (texture2D(tSrc, vUv + vec2(t.x, 0.0)).rgb + texture2D(tSrc, vUv - vec2(t.x, 0.0)).rgb
        + texture2D(tSrc, vUv + vec2(0.0, t.y)).rgb + texture2D(tSrc, vUv - vec2(0.0, t.y)).rgb) * 2.0;
    s += texture2D(tSrc, vUv + t).rgb + texture2D(tSrc, vUv - t).rgb
       + texture2D(tSrc, vUv + vec2(t.x, -t.y)).rgb + texture2D(tSrc, vUv + vec2(-t.x, t.y)).rgb;
    vec4 add = texture2D(tAdd, vUv);
    gl_FragColor = vec4(s / 16.0 + add.rgb, add.a);
  }`;

const SHAFTS = /* glsl */`
  uniform sampler2D tSrc;
  uniform vec2 uSun;
  uniform float uAspect;
  uniform float uLen;
  varying vec2 vUv;
  void main() {
    vec2 uv = vUv;
    vec2 delta = (uv - uSun) * uLen / 28.0;
    float illum = 1.0;
    float sum = 0.0;
    for (int i = 0; i < 28; i++) {
      uv -= delta;
      float m = texture2D(tSrc, uv).a;
      vec2 q = (uv - uSun) * vec2(uAspect, 1.0);
      m *= 1.0 - smoothstep(0.0, 0.45, length(q));
      sum += m * illum;
      illum *= 0.955;
    }
    gl_FragColor = vec4(vec3(sum / 28.0), 1.0);
  }`;

const COMPOSITE = /* glsl */`
  uniform sampler2D tMain;
  uniform sampler2D tBloom;
  uniform sampler2D tShafts;
  uniform float uInScale;
  uniform float uBloom;
  uniform float uExposure;
  uniform vec3 uSunCol;
  uniform float uShafts;
  uniform vec2 uSunUV;
  uniform float uSunVis;
  uniform float uFlare;
  uniform float uAspect;
  uniform float uTime;
  uniform float uVignette;
  uniform float uGrain;
  uniform float uCA;
  uniform float uFade;
  uniform vec3 uFadeColor;
  uniform float uWhiteout;
  uniform vec3 uWhiteCol;
  uniform float uSat;
  varying vec2 vUv;

  vec3 aces(vec3 x) {
    const float a = 2.51, b = 0.03, c = 2.43, d = 0.59, e = 0.14;
    return clamp((x * (a * x + b)) / (x * (c * x + d) + e), 0.0, 1.0);
  }
  vec3 toSRGB(vec3 c) {
    return mix(c * 12.92, 1.055 * pow(c, vec3(1.0 / 2.4)) - 0.055, step(0.0031308, c));
  }
  float ghost(vec2 uv, vec2 p, float size, float soft) {
    float d = length((uv - p) * vec2(uAspect, 1.0));
    return smoothstep(size, size * soft, d);
  }
  void main() {
    vec2 uv = vUv;
    vec2 dc = uv - 0.5;
    float r2 = dot(dc, dc);
    vec2 off = dc * r2 * uCA;
    vec3 col;
    col.r = texture2D(tMain, uv - off).r;
    col.g = texture2D(tMain, uv).g;
    col.b = texture2D(tMain, uv + off).b;
    col *= uInScale;
    col += texture2D(tBloom, uv).rgb * uBloom;
    col += texture2D(tShafts, uv).r * uSunCol * uShafts;

    if (uSunVis > 0.001) {
      vec2 sp = uSunUV - 0.5;
      vec3 fl = vec3(0.0);
      fl += vec3(0.25, 0.55, 0.9) * ghost(uv, 0.5 - sp * 0.42, 0.055, 0.2) * 0.35;
      fl += vec3(0.9, 0.55, 0.25) * ghost(uv, 0.5 - sp * 0.78, 0.09, 0.6) * 0.22;
      fl += vec3(0.4, 0.9, 0.6) * ghost(uv, 0.5 - sp * 1.15, 0.035, 0.3) * 0.35;
      fl += vec3(0.7, 0.4, 1.0) * ghost(uv, 0.5 + sp * 0.32, 0.025, 0.2) * 0.3;
      vec2 ds = (uv - uSunUV) * vec2(uAspect, 1.0);
      float streak = exp(-abs(ds.y) * 160.0) * exp(-abs(ds.x) * 2.2);
      fl += vec3(1.0, 0.72, 0.45) * streak * 0.55;
      float ring = smoothstep(0.03, 0.0, abs(length(ds) - 0.32)) * 0.05;
      fl += vec3(0.6, 0.8, 1.0) * ring;
      col += fl * uSunVis * uFlare * (uSunCol * 0.6 + 0.4);
    }

    col *= uExposure;
    col = aces(col);
    float l = dot(col, vec3(0.2126, 0.7152, 0.0722));
    col = max(mix(vec3(l), col, uSat), 0.0);
    // split toning: teal shadows, warm highlights
    col += vec3(-0.006, 0.004, 0.014) * (1.0 - smoothstep(0.0, 0.5, l));
    col *= mix(vec3(1.0), vec3(1.035, 1.0, 0.955), smoothstep(0.35, 1.0, l));
    col = mix(col, uWhiteCol, uWhiteout);
    col *= 1.0 - uVignette * smoothstep(0.06, 0.62, r2 * 1.6);
    col = toSRGB(clamp(col, 0.0, 1.0));
    float n = fract(sin(dot(uv * vec2(127.1, 311.7) + fract(uTime * 7.31) * 41.0, vec2(12.9898, 78.233))) * 43758.5453);
    col += (n - 0.5) * uGrain;
    col = mix(col, uFadeColor, uFade);
    gl_FragColor = vec4(col, 1.0);
  }`;

export class Post {
  constructor(renderer, { hdr = true } = {}) {
    this.renderer = renderer;
    this.hdr = hdr;
    this.type = hdr ? THREE.HalfFloatType : THREE.UnsignedByteType;
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.Float32BufferAttribute([-1, -1, 0, 3, -1, 0, -1, 3, 0], 3));
    geo.setAttribute('uv', new THREE.Float32BufferAttribute([0, 0, 2, 0, 0, 2], 2));
    this.quad = new THREE.Mesh(geo);
    this.quad.frustumCulled = false;
    this.qScene = new THREE.Scene();
    this.qScene.add(this.quad);
    this.qCam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);

    this.levels = 5;
    this.samples = 4;
    this.shaftsOn = true;
    this.main = null;
    this.down = [];
    this.up = [];
    this.shafts = null;
    this.inScale = hdr ? 1 : 4;

    this.mPre = passMat(PREFILTER, {
      tMain: { value: null }, uTexel: { value: new THREE.Vector2() }, uThreshold: { value: 1.0 },
      uInScale: { value: this.inScale }, uCamRight: { value: new THREE.Vector3() }, uCamUp: { value: new THREE.Vector3() },
      uCamFwd: { value: new THREE.Vector3() }, uTan: { value: new THREE.Vector2() },
    });
    this.mDown = passMat(DOWN, { tSrc: { value: null }, uTexel: { value: new THREE.Vector2() } });
    this.mUp = passMat(UP, { tSrc: { value: null }, tAdd: { value: null }, uTexel: { value: new THREE.Vector2() }, uSpread: { value: 1.0 } });
    this.mShafts = passMat(SHAFTS, { tSrc: { value: null }, uSun: { value: new THREE.Vector2() }, uAspect: { value: 1 }, uLen: { value: 0.85 } });
    this.mComp = passMat(COMPOSITE, {
      tMain: { value: null }, tBloom: { value: null }, tShafts: { value: null },
      uInScale: { value: this.inScale }, uBloom: { value: 0.65 }, uExposure: { value: 1 },
      uSunCol: { value: new THREE.Color() }, uShafts: { value: 0.0 }, uSunUV: { value: new THREE.Vector2() },
      uSunVis: { value: 0 }, uFlare: { value: 1 }, uAspect: { value: 1 }, uTime: { value: 0 },
      uVignette: { value: 0.42 }, uGrain: { value: 0.022 }, uCA: { value: 0.012 }, uFade: { value: 0 },
      uFadeColor: { value: new THREE.Color(0, 0, 0) }, uWhiteout: { value: 0 }, uWhiteCol: { value: new THREE.Color(0.8, 0.82, 0.85) },
      uSat: { value: 1.08 },
    });
    this.blank = new THREE.DataTexture(new Uint8Array([0, 0, 0, 255]), 1, 1);
    this.blank.needsUpdate = true;
  }

  rt(w, h, opts = {}) {
    return new THREE.WebGLRenderTarget(Math.max(1, w), Math.max(1, h), {
      type: this.type,
      format: THREE.RGBAFormat,
      minFilter: THREE.LinearFilter,
      magFilter: THREE.LinearFilter,
      depthBuffer: false,
      stencilBuffer: false,
      generateMipmaps: false,
      ...opts,
    });
  }

  configure({ samples, levels, shafts }) {
    this.samples = samples;
    this.levels = levels;
    this.shaftsOn = shafts;
    this.w = 0;
  }

  setSize(w, h) {
    w = Math.max(2, Math.round(w));
    h = Math.max(2, Math.round(h));
    if (w === this.w && h === this.h) return;
    this.w = w; this.h = h;
    this.dispose();
    this.main = this.rt(w, h, { depthBuffer: true, samples: this.samples });
    this.down = [];
    this.up = [];
    let bw = Math.ceil(w / 2), bh = Math.ceil(h / 2);
    for (let i = 0; i < this.levels; i++) {
      this.down.push(this.rt(bw, bh));
      if (i < this.levels - 1) this.up.push(this.rt(bw, bh));
      bw = Math.max(1, Math.ceil(bw / 2));
      bh = Math.max(1, Math.ceil(bh / 2));
    }
    const sw = this.down[1] ? this.down[1].width : bw, sh = this.down[1] ? this.down[1].height : bh;
    this.shafts = this.rt(sw, sh, { type: THREE.UnsignedByteType });
  }

  dispose() {
    if (this.main) this.main.dispose();
    for (const r of this.down) r.dispose();
    for (const r of this.up) r.dispose();
    if (this.shafts) this.shafts.dispose();
  }

  pass(mat, target) {
    this.quad.material = mat;
    this.renderer.setRenderTarget(target);
    this.renderer.render(this.qScene, this.qCam);
  }

  render(scene, camera, p) {
    const r = this.renderer;
    r.setRenderTarget(this.main);
    r.setClearColor(0x000000, 0);
    r.clear(true, true, false);
    r.render(scene, camera);

    // camera basis for the sky mask
    const e = camera.matrixWorld.elements;
    const pre = this.mPre.uniforms;
    pre.uCamRight.value.set(e[0], e[1], e[2]);
    pre.uCamUp.value.set(e[4], e[5], e[6]);
    pre.uCamFwd.value.set(-e[8], -e[9], -e[10]);
    const tanY = Math.tan(THREE.MathUtils.degToRad(camera.fov) / 2);
    pre.uTan.value.set(tanY * camera.aspect, tanY);
    pre.tMain.value = this.main.texture;
    pre.uTexel.value.set(1 / this.main.width, 1 / this.main.height);
    pre.uThreshold.value = p.threshold;
    this.pass(this.mPre, this.down[0]);
    for (let i = 1; i < this.levels; i++) {
      this.mDown.uniforms.tSrc.value = this.down[i - 1].texture;
      this.mDown.uniforms.uTexel.value.set(1 / this.down[i - 1].width, 1 / this.down[i - 1].height);
      this.pass(this.mDown, this.down[i]);
    }
    for (let i = this.levels - 2; i >= 0; i--) {
      const src = i === this.levels - 2 ? this.down[this.levels - 1] : this.up[i + 1];
      this.mUp.uniforms.tSrc.value = src.texture;
      this.mUp.uniforms.tAdd.value = this.down[i].texture;
      this.mUp.uniforms.uTexel.value.set(1 / src.width, 1 / src.height);
      this.pass(this.mUp, this.up[i]);
    }
    const c = this.mComp.uniforms;
    const useShafts = this.shaftsOn && p.shafts > 0.001 && this.down[1];
    if (useShafts) {
      this.mShafts.uniforms.tSrc.value = this.down[1].texture;
      this.mShafts.uniforms.uSun.value.copy(p.sunUV);
      this.mShafts.uniforms.uAspect.value = camera.aspect;
      this.pass(this.mShafts, this.shafts);
      c.tShafts.value = this.shafts.texture;
    } else {
      c.tShafts.value = this.blank;
    }
    c.tMain.value = this.main.texture;
    c.tBloom.value = this.up[0] ? this.up[0].texture : this.down[0].texture;
    c.uBloom.value = p.bloom;
    c.uExposure.value = p.exposure;
    c.uSunCol.value.copy(p.sunColor);
    c.uShafts.value = useShafts ? p.shafts : 0;
    c.uSunUV.value.copy(p.sunUV);
    c.uSunVis.value = p.sunVis;
    c.uFlare.value = p.flare;
    c.uAspect.value = camera.aspect;
    c.uTime.value = p.time;
    c.uVignette.value = p.vignette;
    c.uGrain.value = p.grain;
    c.uCA.value = p.ca;
    c.uFade.value = p.fade;
    c.uWhiteout.value = p.whiteout;
    c.uWhiteCol.value.copy(p.whiteColor);
    c.uSat.value = p.sat !== undefined ? p.sat : 1.08;
    this.pass(this.mComp, null);
  }
}
