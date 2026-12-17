// Touch joystick (floating), mouse drag, keyboard and optional tilt steering.
import { clamp } from './noise.js';

function curve(v) {
  const a = Math.abs(v);
  if (a < 0.06) return 0;
  return Math.sign(v) * Math.pow((a - 0.06) / 0.94, 1.3);
}

export class Input {
  constructor(surface, stickEl, knobEl) {
    this.surface = surface;
    this.stickEl = stickEl;
    this.knobEl = knobEl;
    this.roll = 0;
    this.pitch = 0;
    this.mode = 'touch';
    this.invert = false;
    this.enabled = false;
    this.touched = false;
    this.lastActive = 0;
    this.stick = { id: null, ox: 0, oy: 0, x: 0, y: 0, nx: 0, ny: 0 };
    this.keys = new Set();
    this.kRoll = 0;
    this.kPitch = 0;
    this.tilt = { ok: false, r: 0, p: 0, p0: null, seen: false };
    this.onAnyInput = null;

    const down = (e) => {
      if (!this.enabled || this.stick.id !== null) return;
      if (e.pointerType === 'mouse' && e.button !== 0) return;
      this.stick.id = e.pointerId;
      this.stick.ox = this.stick.x = e.clientX;
      this.stick.oy = this.stick.y = e.clientY;
      try { surface.setPointerCapture(e.pointerId); } catch (err) { /* ignore */ }
      this.showStick(true);
      this.touched = true;
      if (this.onAnyInput) this.onAnyInput();
      e.preventDefault();
    };
    const move = (e) => {
      if (e.pointerId !== this.stick.id) return;
      this.stick.x = e.clientX;
      this.stick.y = e.clientY;
      e.preventDefault();
    };
    const up = (e) => {
      if (e.pointerId !== this.stick.id) return;
      this.stick.id = null;
      this.stick.nx = this.stick.ny = 0;
      this.showStick(false);
    };
    surface.addEventListener('pointerdown', down);
    surface.addEventListener('pointermove', move);
    surface.addEventListener('pointerup', up);
    surface.addEventListener('pointercancel', up);
    surface.addEventListener('lostpointercapture', up);

    window.addEventListener('keydown', (e) => {
      const k = e.key.toLowerCase();
      if (['arrowleft', 'arrowright', 'arrowup', 'arrowdown', 'a', 'd', 'w', 's'].includes(k)) {
        this.keys.add(k);
        if (this.enabled) e.preventDefault();
        if (this.onAnyInput) this.onAnyInput();
      }
    });
    window.addEventListener('keyup', (e) => this.keys.delete(e.key.toLowerCase()));
    window.addEventListener('blur', () => this.keys.clear());

    window.addEventListener('deviceorientation', (e) => {
      if (e.beta === null || e.gamma === null) return;
      this.tilt.seen = true;
      const ang = (screen.orientation && screen.orientation.angle) || window.orientation || 0;
      let r, p;
      const b = e.beta, g = e.gamma;
      if (ang === 90) { r = b; p = -g; }
      else if (ang === -90 || ang === 270) { r = -b; p = g; }
      else if (ang === 180) { r = -g; p = -b; }
      else { r = g; p = b; }
      this.tilt.r = r;
      this.tilt.p = p;
      if (this.tilt.p0 === null) this.tilt.p0 = p;
    });
  }

  // iOS asks for permission from a tap.
  async enableTilt() {
    try {
      const DOE = window.DeviceOrientationEvent;
      if (DOE && typeof DOE.requestPermission === 'function') {
        const res = await DOE.requestPermission();
        if (res !== 'granted') return false;
      }
    } catch (e) {
      return false;
    }
    this.tilt.p0 = null;
    return new Promise((resolve) => {
      setTimeout(() => resolve(this.tilt.seen), 700);
    });
  }

  calibrate() { this.tilt.p0 = this.tilt.p; }

  showStick(on) {
    if (!this.stickEl) return;
    this.stickEl.style.opacity = on ? '1' : '0';
    if (on) this.stickEl.style.transform = `translate(${this.stick.ox}px, ${this.stick.oy}px)`;
  }

  release() {
    this.stick.id = null;
    this.stick.nx = this.stick.ny = 0;
    this.keys.clear();
    this.roll = this.pitch = 0;
    this.kRoll = this.kPitch = 0;
    this.showStick(false);
  }

  update(dt) {
    const s = this.stick;
    let roll = 0, pitch = 0;
    if (s.id !== null) {
      const R = clamp(Math.min(innerWidth, innerHeight) * 0.13, 46, 84);
      let dx = s.x - s.ox, dy = s.y - s.oy;
      const d = Math.hypot(dx, dy);
      if (d > R) {
        // drag the origin along so the stick never runs out of travel
        s.ox += (dx / d) * (d - R);
        s.oy += (dy / d) * (d - R);
        dx = s.x - s.ox; dy = s.y - s.oy;
        this.stickEl.style.transform = `translate(${s.ox}px, ${s.oy}px)`;
      }
      s.nx = dx / R;
      s.ny = dy / R;
      if (this.knobEl) this.knobEl.style.transform = `translate(${dx}px, ${dy}px)`;
      roll = curve(s.nx);
      pitch = -curve(s.ny);
      this.lastActive = performance.now();
    }
    // keyboard with smooth ramps
    const kr = (this.keys.has('arrowright') || this.keys.has('d') ? 1 : 0) - (this.keys.has('arrowleft') || this.keys.has('a') ? 1 : 0);
    const kp = (this.keys.has('arrowup') || this.keys.has('w') ? 1 : 0) - (this.keys.has('arrowdown') || this.keys.has('s') ? 1 : 0);
    const ramp = (cur, tgt) => cur + clamp(tgt - cur, -dt * 3.2, dt * 3.2);
    this.kRoll = ramp(this.kRoll, kr);
    this.kPitch = ramp(this.kPitch, kp);
    if (kr || kp) this.lastActive = performance.now();
    roll += this.kRoll;
    pitch += this.kPitch;
    // tilt
    if (this.mode === 'tilt' && this.tilt.seen && this.tilt.p0 !== null) {
      roll += curve(clamp(this.tilt.r / 26, -1, 1));
      pitch += curve(clamp((this.tilt.p - this.tilt.p0) / 20, -1, 1));
    }
    if (this.invert) pitch = -pitch;
    this.roll = clamp(roll, -1, 1);
    this.pitch = clamp(pitch, -1, 1);
  }
}
