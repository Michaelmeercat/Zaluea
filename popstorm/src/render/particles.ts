// GPU particles: a ring buffer of camera-facing quads. Motion is computed in
// the vertex shader from the spawn values, so the CPU only writes new ones.
import * as THREE from 'three';

export const PK = { confetti: 0, shred: 1, spark: 2, ring: 3, puff: 4, star: 5, flash: 6, frost: 7 } as const;
const STRIDE = 16;

const VERT = /* glsl */ `
attribute vec3 aPos0;
attribute vec3 aVel;
attribute float aT0;
attribute float aLife;
attribute vec3 aColor;
attribute float aSize;
attribute float aSpin;
attribute float aKind;
attribute float aSeed;
attribute float aDrag;
uniform float uTime;
uniform vec3 uHero;
varying vec2 vUv;
varying vec3 vColor;
varying float vAlpha;
void main() {
  float age = uTime - aT0;
  float u = age / max(aLife, 0.0001);
  if (aLife <= 0.0 || u < 0.0 || u > 1.0) {
    gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
    return;
  }
  float k = max(aDrag, 0.0001);
  float f = (1.0 - exp(-k * age)) / k;
  vec3 p = aPos0 + aVel * f;
  int kind = int(aKind + 0.5);
  float size = aSize;
  float alpha = 1.0;
  float rot = aSpin * age + aSeed * 6.2832;
  vec2 sc = vec2(1.0);
  vec2 cell = vec2(0.0, 0.5);
  if (kind == 0) {
    p.y -= 1.5 * age * age;
    p.x += sin(age * 9.0 + aSeed * 20.0) * 0.12;
    float h = smoothstep(0.3, 1.0, u);
    h = h * h;
    p = mix(p, uHero, h);
    sc = vec2(1.0, 0.5 + 0.5 * abs(sin(age * 11.0 + aSeed * 10.0)));
    size *= 1.0 - 0.55 * h;
    cell = vec2(0.5, 0.0);
  } else if (kind == 1) {
    p.y -= 7.0 * age * age;
    alpha = 1.0 - smoothstep(0.55, 1.0, u);
    sc = vec2(1.0, 0.42);
    cell = vec2(0.5, 0.0);
  } else if (kind == 2) {
    alpha = 1.0 - u;
    size *= 1.0 - u * 0.6;
    cell = vec2(0.0, 0.0);
  } else if (kind == 3) {
    size *= 0.25 + u;
    alpha = 1.0 - u;
    rot = 0.0;
    cell = vec2(0.5, 0.5);
  } else if (kind == 4) {
    size *= 0.6 + u * 0.9;
    alpha = (1.0 - u) * 0.75;
  } else if (kind == 5) {
    alpha = sin(u * 3.1416);
    rot = aSeed * 6.2832 + age * 1.5;
    cell = vec2(0.0, 0.0);
  } else if (kind == 6) {
    size *= 0.5 + u * 0.9;
    alpha = (1.0 - u) * (1.0 - u);
  } else {
    size *= 0.4 + u * 1.3;
    alpha = (1.0 - u) * 0.55;
  }
  vec4 mv = modelViewMatrix * vec4(p, 1.0);
  float c = cos(rot);
  float s = sin(rot);
  vec2 corner = position.xy * sc * size;
  mv.xy += vec2(c * corner.x - s * corner.y, s * corner.x + c * corner.y);
  gl_Position = projectionMatrix * mv;
  vColor = aColor;
  vAlpha = alpha;
  vUv = cell + (position.xy + 0.5) * 0.5;
}
`;

const FRAG = /* glsl */ `
uniform sampler2D uAtlas;
varying vec2 vUv;
varying vec3 vColor;
varying float vAlpha;
void main() {
  vec4 t = texture2D(uAtlas, vUv);
  float a = t.a * vAlpha;
  if (a < 0.01) discard;
  gl_FragColor = vec4(vColor * t.rgb, a);
  #include <colorspace_fragment>
}
`;

export class Particles {
  mesh: THREE.Mesh;
  private data: Float32Array;
  private buf: THREE.InstancedInterleavedBuffer;
  private head = 0;
  private dmin = Infinity;
  private dmax = -1;
  private wrapped = false;
  private uniforms: { uTime: { value: number }; uHero: { value: THREE.Vector3 }; uAtlas: { value: THREE.Texture } };
  readonly max: number;
  time = 0;
  private col = new THREE.Color();

  constructor(max: number, atlas: THREE.Texture, additive: boolean) {
    this.max = max;
    this.data = new Float32Array(max * STRIDE);
    this.buf = new THREE.InstancedInterleavedBuffer(this.data, STRIDE, 1);
    this.buf.setUsage(THREE.DynamicDrawUsage);
    const geo = new THREE.InstancedBufferGeometry();
    geo.setAttribute('position', new THREE.Float32BufferAttribute([-0.5, -0.5, 0, 0.5, -0.5, 0, 0.5, 0.5, 0, -0.5, 0.5, 0], 3));
    geo.setIndex([0, 1, 2, 0, 2, 3]);
    const at = (name: string, size: number, offset: number) => geo.setAttribute(name, new THREE.InterleavedBufferAttribute(this.buf, size, offset));
    at('aPos0', 3, 0);
    at('aVel', 3, 3);
    at('aT0', 1, 6);
    at('aLife', 1, 7);
    at('aColor', 3, 8);
    at('aSize', 1, 11);
    at('aSpin', 1, 12);
    at('aKind', 1, 13);
    at('aSeed', 1, 14);
    at('aDrag', 1, 15);
    geo.instanceCount = max;
    this.uniforms = { uTime: { value: 0 }, uHero: { value: new THREE.Vector3() }, uAtlas: { value: atlas } };
    const mat = new THREE.ShaderMaterial({
      vertexShader: VERT,
      fragmentShader: FRAG,
      uniforms: this.uniforms,
      transparent: true,
      depthWrite: false,
      blending: additive ? THREE.AdditiveBlending : THREE.NormalBlending,
    });
    this.mesh = new THREE.Mesh(geo, mat);
    this.mesh.frustumCulled = false;
    this.mesh.renderOrder = additive ? 20 : 10;
  }

  emit(x: number, y: number, z: number, vx: number, vy: number, vz: number, life: number, color: number, size: number, kind: number, spin = 0, drag = 0): void {
    const i = this.head;
    this.head = (this.head + 1) % this.max;
    if (this.head === 0) this.wrapped = true;
    const o = i * STRIDE;
    const d = this.data;
    this.col.setHex(color);
    d[o] = x;
    d[o + 1] = y;
    d[o + 2] = z;
    d[o + 3] = vx;
    d[o + 4] = vy;
    d[o + 5] = vz;
    d[o + 6] = this.time;
    d[o + 7] = life;
    d[o + 8] = this.col.r;
    d[o + 9] = this.col.g;
    d[o + 10] = this.col.b;
    d[o + 11] = size;
    d[o + 12] = spin;
    d[o + 13] = kind;
    d[o + 14] = Math.random();
    d[o + 15] = drag;
    if (i < this.dmin) this.dmin = i;
    if (i > this.dmax) this.dmax = i;
  }

  clear(): void {
    for (let i = 0; i < this.max; i++) this.data[i * STRIDE + 7] = 0;
    this.buf.clearUpdateRanges();
    this.buf.needsUpdate = true;
    this.dmin = Infinity;
    this.dmax = -1;
    this.wrapped = false;
  }

  update(time: number, hx: number, hy: number, hz: number): void {
    this.time = time;
    this.uniforms.uTime.value = time;
    this.uniforms.uHero.value.set(hx, hy, hz);
    if (this.dmax >= 0) {
      this.buf.clearUpdateRanges();
      if (this.wrapped) {
        // the write head passed the end: upload everything this frame
        this.buf.addUpdateRange(0, this.max * STRIDE);
      } else {
        this.buf.addUpdateRange(this.dmin * STRIDE, (this.dmax - this.dmin + 1) * STRIDE);
      }
      this.buf.needsUpdate = true;
      this.dmin = Infinity;
      this.dmax = -1;
      this.wrapped = false;
    }
  }
}
