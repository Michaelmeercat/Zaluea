// Camera director: chase, cockpit, wide and an automatic cinematic shot picker.
import * as THREE from '../lib/three.module.min.js';
import { obstacleAt } from './world.js';
import { clamp, lerp, mulberry32 } from './noise.js';

const UP = new THREE.Vector3(0, 1, 0);
const v1 = new THREE.Vector3(), v2 = new THREE.Vector3(), v3 = new THREE.Vector3();

export const CAM_MODES = ['chase', 'far', 'cockpit', 'cinematic'];

export class CameraDirector {
  constructor(camera) {
    this.cam = camera;
    this.mode = 'chase';
    this.pos = new THREE.Vector3();
    this.look = new THREE.Vector3();
    this.offset = new THREE.Vector3(0, 4, 18);
    this.upv = new THREE.Vector3(0, 1, 0);
    this.fov = 62;
    this.shake = 0;
    this.t = 0;
    this.rnd = mulberry32(99);
    this.shot = null;
    this.shotTime = 0;
    this.crashPoint = new THREE.Vector3();
    this.cut = true;
    this.near = 0.5;
    this._desired = new THREE.Vector3();
  }

  setMode(m) {
    if (this.mode !== m) {
      this.mode = m;
      this.shot = null;
      this.cut = true;
    }
  }

  crash(point) {
    this.crashPoint.copy(point);
    this.mode = 'crash';
    this.crashT = 0;
  }

  lineOfSight(a, b) {
    for (let i = 1; i < 6; i++) {
      const t = i / 6;
      const x = lerp(a.x, b.x, t), y = lerp(a.y, b.y, t), z = lerp(a.z, b.z, t);
      if (obstacleAt(x, z) > y - 1) return false;
    }
    return true;
  }

  // flat heading frame of the glider
  frame(g) {
    const f = v1.set(g.forward.x, 0, g.forward.z);
    if (f.lengthSq() < 1e-6) f.set(0, 0, -1);
    f.normalize();
    const r = v2.set(-f.z, 0, f.x);
    return [f, r];
  }

  newShot(g) {
    const kinds = ['flyby', 'flyby', 'side', 'orbit', 'wide', 'front', 'low'];
    let kind = kinds[Math.floor(this.rnd() * kinds.length)];
    if (this.shot && kind === this.shot.kind) kind = kinds[(kinds.indexOf(kind) + 3) % kinds.length];
    const [f, r] = this.frame(g);
    const s = { kind, dur: 5 + this.rnd() * 3.5, side: this.rnd() < 0.5 ? -1 : 1, pos: new THREE.Vector3(), a: this.rnd() * Math.PI * 2 };
    const p = g.pos;
    const speed = Math.max(g.V, 20);
    if (kind === 'flyby') {
      const ahead = speed * (2.2 + this.rnd() * 1.4);
      s.pos.copy(p).addScaledVector(f, ahead).addScaledVector(r, s.side * (16 + this.rnd() * 26)).add(v3.set(0, -6 + this.rnd() * 18, 0));
      s.dur = (ahead / speed) + 2.2;
    } else if (kind === 'wide') {
      const d = 220 + this.rnd() * 160;
      s.pos.copy(p).addScaledVector(f, speed * 3).addScaledVector(r, s.side * d).add(v3.set(0, 20 + this.rnd() * 50, 0));
      s.dur = 6.5;
    }
    if (kind === 'flyby' || kind === 'wide') {
      const ground = obstacleAt(s.pos.x, s.pos.z);
      if (s.pos.y < ground + 4) s.pos.y = ground + 4;
      if (!this.lineOfSight(s.pos, p)) {
        s.kind = 'side';
      }
    }
    this.shot = s;
    this.shotTime = 0;
    this.cut = true;
  }

  update(dt, g, opts = {}) {
    this.t += dt;
    const cam = this.cam;
    let fovTarget = 62;
    const speedK = clamp((g.V - 32) / 45, 0, 1);
    const [f, r] = this.frame(g);
    let near = 0.5;

    if (this.mode === 'chase' || this.mode === 'far') {
      const far = this.mode === 'far';
      const portrait = cam.aspect < 1 ? 1.32 : 1;
      const dist = ((far ? 34 : 17.5) + speedK * (far ? 8 : 4)) * portrait;
      const height = (far ? 8.5 : 3.6) + speedK * 0.6;
      // follow direction blends the flat heading with the actual flight path
      const fd = v3.copy(g.forward).lerp(f, 0.55).normalize();
      const desired = this._desired.copy(fd).multiplyScalar(-dist).addScaledVector(UP, height * portrait);
      const k = this.cut ? 1 : 1 - Math.exp(-dt * 5.5);
      this.offset.lerp(desired, k);
      this.pos.copy(g.pos).add(this.offset);
      this.look.copy(g.pos).addScaledVector(g.forward, far ? 30 : 22).addScaledVector(UP, far ? 1.5 : 0.8);
      const upT = v3.copy(UP).lerp(g.up, 0.32).normalize();
      this.upv.lerp(upT, this.cut ? 1 : 1 - Math.exp(-dt * 6)).normalize();
      fovTarget = (far ? 56 : 62) + speedK * 15;
      near = 0.5;
    } else if (this.mode === 'cockpit') {
      // tail camera: rides above the fin and banks with the glider
      this.pos.set(0, 2.25, 5.7).applyMatrix4(g.group.matrixWorld);
      this.look.copy(this.pos).addScaledVector(g.forward, 60).addScaledVector(g.up, -8.5);
      this.upv.copy(g.up);
      fovTarget = 66 + speedK * 10;
      near = 0.1;
    } else if (this.mode === 'crash') {
      this.crashT += dt;
      if (this.crashT < dt * 1.5) {
        this.pos.copy(this.crashPoint).addScaledVector(f, -30).addScaledVector(r, 18).add(v3.set(0, 12, 0));
        const ground = obstacleAt(this.pos.x, this.pos.z);
        if (this.pos.y < ground + 6) this.pos.y = ground + 6;
      }
      this.pos.y += dt * 2.5;
      this.pos.addScaledVector(r, dt * 3);
      this.look.lerp(this.crashPoint, 1 - Math.exp(-dt * 4));
      this.upv.copy(UP);
      fovTarget = 48;
    } else {
      // cinematic / attract
      if (!this.shot || this.shotTime > this.shot.dur) this.newShot(g);
      const s = this.shot;
      this.shotTime += dt;
      const t = this.shotTime;
      const d0 = Math.max(g.pos.distanceTo(this.pos), 1);
      if (s.kind === 'flyby' || s.kind === 'wide') {
        this.pos.copy(s.pos);
        const dist = Math.max(g.pos.distanceTo(s.pos), 8);
        fovTarget = clamp(THREE.MathUtils.radToDeg(2 * Math.atan((s.kind === 'wide' ? 34 : 12) / dist)), 9, 62);
        this.look.copy(g.pos);
      } else if (s.kind === 'side') {
        const off = v3.copy(r).multiplyScalar(s.side * (24 - t * 1.2)).addScaledVector(f, -6 + t * 2.2).addScaledVector(UP, 1.5);
        this.pos.copy(g.pos).add(off);
        this.look.copy(g.pos).addScaledVector(f, 4);
        fovTarget = 42;
      } else if (s.kind === 'orbit') {
        const a = s.a + t * 0.32 * s.side;
        this.pos.copy(g.pos).addScaledVector(f, Math.cos(a) * 26).addScaledVector(r, Math.sin(a) * 26).addScaledVector(UP, 4 + Math.sin(t * 0.4) * 3);
        this.look.copy(g.pos);
        fovTarget = 50;
      } else if (s.kind === 'front') {
        this.pos.copy(g.pos).addScaledVector(f, 24 - t * 0.6).addScaledVector(r, s.side * 5).addScaledVector(UP, 2.4);
        this.look.copy(g.pos).addScaledVector(f, -6);
        fovTarget = 46;
      } else {
        // low: below and behind, looking up past the wing into the sky
        this.pos.copy(g.pos).addScaledVector(f, -16 + t * 0.4).addScaledVector(r, s.side * 9).addScaledVector(UP, -5);
        this.look.copy(g.pos).addScaledVector(f, 12).addScaledVector(UP, 2);
        fovTarget = 52;
      }
      const ground = obstacleAt(this.pos.x, this.pos.z);
      if (this.pos.y < ground + 3) this.pos.y = ground + 3;
      if (s.kind !== 'flyby' && s.kind !== 'wide' && this.shotTime > 0.5 && !this.lineOfSight(this.pos, g.pos)) this.shot = null;
      if ((s.kind === 'flyby' || s.kind === 'wide') && t > 1.2 && d0 > 900) this.shot = null;
      this.upv.copy(UP);
      near = 0.8;
    }

    // keep the camera out of the ground
    if (this.mode !== 'cockpit') {
      const ground = obstacleAt(this.pos.x, this.pos.z);
      if (this.pos.y < ground + 2) this.pos.y = ground + 2;
    }

    // shake
    const shake = this.shake * (this.mode === 'cockpit' ? 0.5 : 1);
    const sx = (Math.sin(this.t * 37.1) + Math.sin(this.t * 23.3 + 1.3)) * 0.5 * shake;
    const sy = (Math.sin(this.t * 41.7 + 2.1) + Math.sin(this.t * 19.9)) * 0.5 * shake;

    this.fov = this.cut ? fovTarget : lerp(this.fov, fovTarget, 1 - Math.exp(-dt * 3));
    cam.position.copy(this.pos);
    cam.up.copy(this.upv);
    cam.lookAt(this.look);
    if (shake > 0) {
      cam.rotateX(sy * 0.01);
      cam.rotateY(sx * 0.01);
    }
    // keep a sensible horizontal field of view in portrait
    let fov = this.fov;
    if (cam.aspect < 1) {
      const h = Math.tan(THREE.MathUtils.degToRad(fov) / 2) / Math.max(cam.aspect, 0.45) * 0.72;
      fov = THREE.MathUtils.radToDeg(2 * Math.atan(h));
    }
    if (Math.abs(cam.fov - fov) > 0.01 || cam.near !== near) {
      cam.fov = fov;
      cam.near = near;
      cam.updateProjectionMatrix();
    }
    cam.updateMatrixWorld();
    this.cut = false;
  }
}
