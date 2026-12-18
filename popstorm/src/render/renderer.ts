// The 3D view. A camera rig flies forward over the floating islands while the
// action happens on a flat plane in the rig's own space. The camera is fitted
// to whatever screen it gets, portrait phones first, and the gameplay bounds
// are worked out from that fit so nothing important is ever off screen.
import * as THREE from 'three';
import { DEG, clamp } from '../core/math';
import type { Quality } from '../core/save';
import type { Bounds } from '../sim/types';
import { Entities } from './entities';
import { Environment, type ThemeId } from './environment';
import { Labels } from './labels';
import { Particles } from './particles';
import { makeParticleAtlas } from './textures';

const PITCH = 62 * DEG;
const WMIN = 8.8; // smallest visible half width at the bottom edge
const MAX_HALF_W = 13;

export type Level = 0 | 1 | 2;

export interface ScreenPoint {
  x: number;
  y: number;
  ok: boolean;
}

export class Renderer {
  readonly canvas: HTMLCanvasElement;
  readonly gl: THREE.WebGLRenderer;
  readonly scene = new THREE.Scene();
  readonly rig = new THREE.Group();
  readonly play = new THREE.Group();
  readonly camera = new THREE.PerspectiveCamera(42, 1, 1, 420);
  readonly env: Environment;
  readonly ent: Entities;
  readonly pn: Particles;
  readonly pa: Particles;
  readonly labels: Labels;
  rigZ = 0;
  flySpeed = 8;
  cssW = 1;
  cssH = 1;
  touch: boolean;
  bounds: Bounds;
  onResize: (() => void) | null = null;
  /** Height in CSS px of the HUD bar at the top; the playfield starts below it. */
  topInsetFn: (() => number) | null = null;
  // camera fit
  private H = 30;
  private zc = 16;
  private half = 0.35;
  // shake
  private trauma = 0;
  shakeScale = 1;
  private shakeT = 0;
  // quality
  setting: Quality = 'auto';
  level: Level = 2;
  fps = 60;
  private ema = 16.7;
  private slowT = 0;
  private fogNear = 70;
  private fogFar = 230;
  private tmpV = new THREE.Vector3();
  private ray = new THREE.Raycaster();
  private ndc = new THREE.Vector2();
  private lost = false;

  constructor(canvas: HTMLCanvasElement, labelRoot: HTMLElement, touch: boolean) {
    this.canvas = canvas;
    this.touch = touch;
    const dpr = window.devicePixelRatio || 1;
    this.gl = new THREE.WebGLRenderer({
      canvas,
      antialias: dpr < 2.5,
      alpha: false,
      powerPreference: 'high-performance',
      stencil: false,
    });
    this.gl.setClearColor(0x8fd0f7, 1);
    canvas.addEventListener('webglcontextlost', (e) => {
      e.preventDefault();
      this.lost = true;
    });
    canvas.addEventListener('webglcontextrestored', () => {
      this.lost = false;
    });
    this.scene.add(this.rig);
    this.rig.add(this.camera, this.play);
    this.env = new Environment(this.scene);
    this.ent = new Entities();
    this.play.add(this.ent.root);
    const atlas = makeParticleAtlas();
    this.pn = new Particles(6000, atlas, false);
    this.pa = new Particles(3000, atlas, true);
    this.play.add(this.pn.mesh, this.pa.mesh);
    this.labels = new Labels(labelRoot, (x, y, z, out) => this.project(x, y, z, out));
    this.bounds = { halfW: 8, zTop: -21, zBottom: 5, zMid: -8, halfD: 13, visHalfWTop: 12, visHalfWBottom: 8 };
    // pick a starting quality from what the device tells us
    const cores = navigator.hardwareConcurrency || 4;
    const mem = (navigator as any).deviceMemory ?? 4;
    this.level = cores < 4 || mem < 3 ? 1 : 2;
    this.resize();
    const onResize = () => this.resize();
    window.addEventListener('resize', onResize);
    window.visualViewport?.addEventListener('resize', onResize);
    window.addEventListener('orientationchange', () => setTimeout(onResize, 120));
  }

  setQuality(q: Quality): void {
    this.setting = q;
    if (q === 'low') this.level = 0;
    else if (q === 'medium') this.level = 1;
    else if (q === 'high') this.level = 2;
    this.applyPixelRatio();
  }

  private applyPixelRatio(): void {
    const dpr = window.devicePixelRatio || 1;
    const cap = this.level === 2 ? 2 : this.level === 1 ? 1.5 : 1;
    this.gl.setPixelRatio(Math.min(dpr, cap));
    this.gl.setSize(this.cssW, this.cssH, false);
  }

  /** Effects budget for the current quality level (1 = everything). */
  fxQuality(): number {
    return this.level === 2 ? 1 : this.level === 1 ? 0.7 : 0.45;
  }

  resize(): void {
    const w = Math.max(1, Math.round(window.innerWidth));
    const h = Math.max(1, Math.round(window.innerHeight));
    this.cssW = w;
    this.cssH = h;
    this.applyPixelRatio();
    this.fit();
    this.onResize?.();
  }

  /** Work out the bounds again (after the HUD is shown or hidden). */
  refit(): void {
    this.fit();
    this.onResize?.();
  }

  /** Point the camera so the playfield fills the screen; works out the bounds. */
  private fit(): void {
    const aspect = this.cssW / this.cssH;
    const portrait = aspect < 1;
    const fov = portrait ? 42 : 36;
    const half = (fov / 2) * DEG;
    const th = PITCH;
    const kd = 1 / Math.tan(th - half) - 1 / Math.tan(th + half);
    const kwB = (Math.cos(half) / Math.sin(th + half)) * Math.tan(half) * aspect;
    const dmin = portrait ? 34 : 30;
    const H = Math.max(dmin / kd, WMIN / kwB);
    const zc = H / Math.tan(th);
    this.H = H;
    this.zc = zc;
    this.half = half;
    this.camera.fov = fov;
    this.camera.aspect = aspect;
    this.camera.near = Math.max(1, H * 0.4);
    this.camera.far = H * 2.2 + 260;
    this.camera.position.set(0, H, zc);
    this.camera.rotation.set(-th, 0, 0);
    this.camera.updateProjectionMatrix();
    const zAt = (ndcY: number) => zc - H / Math.tan(th - Math.atan(ndcY * Math.tan(half)));
    // visible half width of the plane at a given screen height
    const visW = (ndcY: number) => {
      const phi = Math.atan(ndcY * Math.tan(half));
      return ((H * Math.cos(phi)) / Math.sin(th - phi)) * Math.tan(half) * aspect;
    };
    // the playfield starts just below the HUD bar, so balloons aren't hidden under it
    const inset = Math.min(this.cssH * 0.2, Math.max(0, this.topInsetFn?.() ?? 0));
    const ndcTop = 1 - (2 * inset) / this.cssH;
    const zTop = zAt(ndcTop);
    const zBottom = zAt(-1);
    const halfW = Math.min(kwB * H - 0.6, MAX_HALF_W);
    this.bounds = {
      halfW,
      zTop,
      zBottom,
      zMid: (zTop + zBottom) / 2,
      halfD: (zBottom - zTop) / 2,
      visHalfWTop: visW(ndcTop),
      visHalfWBottom: kwB * H,
      heroZMin: zAt(0.15),
      heroZMax: zAt(this.touch ? -0.72 : -0.85),
      heroZStart: zAt(-0.5),
    };
    this.applyFog();
  }

  private applyFog(): void {
    const fog = this.scene.fog as THREE.Fog | null;
    if (!fog) return;
    // keep the gameplay plane clear of fog even when the camera sits high up
    fog.near = Math.max(this.fogNear, this.H * 1.7);
    fog.far = Math.max(this.fogFar, fog.near + 150);
  }

  setTheme(id: ThemeId): void {
    this.env.setTheme(id, this.rigZ);
    const fog = this.scene.fog as THREE.Fog;
    this.fogNear = fog.near;
    this.fogFar = fog.far;
    this.applyFog();
  }

  /** Rig-local point to CSS pixels. */
  project(x: number, y: number, z: number, out: ScreenPoint): ScreenPoint {
    const v = this.tmpV.set(x, y, z);
    v.applyMatrix4(this.play.matrixWorld).project(this.camera);
    out.ok = v.z < 1 && v.z > -1;
    out.x = (v.x * 0.5 + 0.5) * this.cssW;
    out.y = (-v.y * 0.5 + 0.5) * this.cssH;
    return out;
  }

  /** CSS pixels to a rig-local point on the action plane (y = 0). */
  screenToPlane(sx: number, sy: number, out: { x: number; z: number }): boolean {
    this.ndc.set((sx / this.cssW) * 2 - 1, -(sy / this.cssH) * 2 + 1);
    this.ray.setFromCamera(this.ndc, this.camera);
    const o = this.ray.ray.origin;
    const d = this.ray.ray.direction;
    if (d.y > -1e-4) return false;
    const t = -(o.y - this.rig.position.y) / d.y;
    out.x = o.x + d.x * t - this.rig.position.x;
    out.z = o.z + d.z * t - this.rig.position.z;
    return true;
  }

  private sp: ScreenPoint = { x: 0, y: 0, ok: false };
  private pp = { x: 0, z: 0 };
  /** Convert a finger drag in pixels to movement on the plane at (x, z). */
  dragToWorld(dxPx: number, dyPx: number, x: number, z: number, out: { x: number; z: number }): void {
    this.project(x, 0, z, this.sp);
    if (!this.sp.ok || !this.screenToPlane(this.sp.x + dxPx, this.sp.y + dyPx, this.pp)) {
      const k = (this.bounds.visHalfWBottom * 2) / this.cssW;
      out.x = dxPx * k;
      out.z = dyPx * k;
      return;
    }
    out.x = this.pp.x - x;
    out.z = this.pp.z - z;
  }

  addShake(amount: number): void {
    this.trauma = Math.min(1, this.trauma + amount * 0.55);
  }

  /** Advance the flight, scenery and shake. */
  update(dt: number, time: number, flying: boolean): void {
    if (flying) this.rigZ -= this.flySpeed * dt;
    this.rig.position.z = this.rigZ;
    this.env.update(dt, this.rigZ, time);
    // trauma shake: offset grows with the square of trauma
    this.trauma = Math.max(0, this.trauma - dt * 1.7);
    this.shakeT += dt;
    const s = this.trauma * this.trauma * this.shakeScale;
    const t = this.shakeT * 31;
    const ox = s * 0.9 * (Math.sin(t * 1.13) + Math.sin(t * 2.37) * 0.5);
    const oy = s * 0.7 * (Math.sin(t * 1.71 + 1.3) + Math.sin(t * 2.91) * 0.5);
    this.camera.position.set(ox, this.H + oy, this.zc);
    this.camera.rotation.set(-PITCH, 0, s * 0.025 * Math.sin(t * 0.93));
    this.rig.updateMatrixWorld(true);
  }

  render(frameMs: number): void {
    if (this.lost) return;
    this.trackPerformance(frameMs);
    this.gl.render(this.scene, this.camera);
  }

  /** In auto mode, drop a quality level when frames stay slow. */
  private trackPerformance(ms: number): void {
    if (ms <= 0 || ms > 250) return;
    this.ema += (ms - this.ema) * 0.05;
    this.fps = 1000 / this.ema;
    if (this.setting !== 'auto' || this.level === 0) return;
    if (this.ema > 24) {
      this.slowT += ms / 1000;
      if (this.slowT > 2.5) {
        this.level = (this.level - 1) as Level;
        this.slowT = 0;
        this.ema = 16.7;
        this.applyPixelRatio();
      }
    } else {
      this.slowT = Math.max(0, this.slowT - ms / 2000);
    }
  }

  /** Height of the camera above the plane (bigger on tall screens). */
  get cameraHeight(): number {
    return this.H;
  }

  clampToField(x: number): number {
    return clamp(x, -this.bounds.halfW, this.bounds.halfW);
  }
}
