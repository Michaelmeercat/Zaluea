// Sky dome and the time-of-day lighting model.
import * as THREE from '../lib/three.module.min.js';
import { G, skyMaterial } from './shaders.js';
import { clamp, smoothstep, lerp } from './noise.js';

// Keyframes by sun elevation (degrees). Colours are linear HDR.
const KEYS = [
  { el: -30, zen: [0.0025, 0.004, 0.012], hor: [0.008, 0.012, 0.028], glow: [0, 0, 0], sun: [0, 0, 0], li: 0, amb: [0.012, 0.018, 0.04], gnd: [0.004, 0.005, 0.008], fog: 1.5, exp: 1.75 },
  { el: -12, zen: [0.006, 0.01, 0.032], hor: [0.03, 0.04, 0.08], glow: [0.03, 0.025, 0.05], sun: [0, 0, 0], li: 0, amb: [0.02, 0.03, 0.062], gnd: [0.006, 0.007, 0.012], fog: 1.5, exp: 1.9 },
  { el: -5, zen: [0.022, 0.034, 0.1], hor: [0.2, 0.15, 0.2], glow: [0.5, 0.2, 0.12], sun: [1.0, 0.25, 0.08], li: 0, amb: [0.05, 0.055, 0.1], gnd: [0.012, 0.012, 0.016], fog: 1.6, exp: 1.7 },
  { el: -1, zen: [0.04, 0.062, 0.19], hor: [0.5, 0.27, 0.2], glow: [1.3, 0.42, 0.14], sun: [1.0, 0.32, 0.08], li: 0.35, amb: [0.09, 0.085, 0.13], gnd: [0.02, 0.016, 0.014], fog: 1.7, exp: 1.25 },
  { el: 3, zen: [0.05, 0.1, 0.3], hor: [0.72, 0.42, 0.26], glow: [1.6, 0.6, 0.2], sun: [1.0, 0.48, 0.17], li: 1.6, amb: [0.12, 0.125, 0.19], gnd: [0.04, 0.03, 0.02], fog: 1.5, exp: 1.0 },
  { el: 9, zen: [0.05, 0.145, 0.45], hor: [0.66, 0.52, 0.42], glow: [1.25, 0.62, 0.26], sun: [1.0, 0.66, 0.36], li: 2.5, amb: [0.14, 0.17, 0.25], gnd: [0.06, 0.05, 0.035], fog: 1.25, exp: 0.92 },
  { el: 22, zen: [0.05, 0.17, 0.52], hor: [0.52, 0.6, 0.72], glow: [0.75, 0.62, 0.45], sun: [1.0, 0.86, 0.68], li: 3.0, amb: [0.16, 0.22, 0.33], gnd: [0.07, 0.065, 0.05], fog: 1.0, exp: 0.88 },
  { el: 60, zen: [0.04, 0.15, 0.52], hor: [0.45, 0.57, 0.76], glow: [0.4, 0.4, 0.36], sun: [1.0, 0.96, 0.9], li: 3.2, amb: [0.18, 0.25, 0.37], gnd: [0.08, 0.075, 0.06], fog: 0.85, exp: 0.86 },
];

function sample(el) {
  if (el <= KEYS[0].el) return [KEYS[0], KEYS[0], 0];
  for (let i = 0; i < KEYS.length - 1; i++) {
    const a = KEYS[i], b = KEYS[i + 1];
    if (el <= b.el) {
      const t = (el - a.el) / (b.el - a.el);
      return [a, b, t * t * (3 - 2 * t)];
    }
  }
  const k = KEYS[KEYS.length - 1];
  return [k, k, 0];
}

function setC(c, a, b, t, s = 1) {
  c.setRGB(lerp(a[0], b[0], t) * s, lerp(a[1], b[1], t) * s, lerp(a[2], b[2], t) * s);
}

export const TIME_PRESETS = {
  golden: 17.35,
  sunset: 17.86,
  night: 20.6,
  morning: 7.25,
  noon: 12.6,
};

export class Sky {
  constructor(scene) {
    const geo = new THREE.SphereGeometry(100, 48, 24);
    this.mesh = new THREE.Mesh(geo, skyMaterial());
    this.mesh.frustumCulled = false;
    this.mesh.renderOrder = 1;
    scene.add(this.mesh);
    this.hour = TIME_PRESETS.golden;
    this.exposure = 1;
    this.sunEl = 0;
    this.lightChanged = true;
    this._lastLight = new THREE.Vector3();
    this._sunLight = new THREE.Color();
    this._moonLight = new THREE.Color();
    this.maxEl = 52;
    this.azOffset = -0.35; // rotates the sun path so evenings face west-south-west
  }

  sunDirection(hour, out) {
    const t = ((hour - 6) / 12) * Math.PI; // 0 at sunrise, PI at sunset
    const el = Math.sin(t) * this.maxEl * (Math.PI / 180);
    // azimuth: east (PI/2) at sunrise, south (PI) at noon, west (3PI/2) at sunset
    const az = Math.PI / 2 + ((hour - 6) / 12) * Math.PI + this.azOffset * Math.sin(t);
    out.set(Math.sin(az) * Math.cos(el), Math.sin(el), -Math.cos(az) * Math.cos(el));
    return out;
  }

  sunAzimuth(hour) {
    const t = ((hour - 6) / 12) * Math.PI;
    return Math.PI / 2 + ((hour - 6) / 12) * Math.PI + this.azOffset * Math.sin(t);
  }

  update(hour) {
    this.hour = ((hour % 24) + 24) % 24;
    const sun = G.uSunDir.value;
    this.sunDirection(this.hour, sun);
    const el = Math.asin(clamp(sun.y, -1, 1)) * 180 / Math.PI;
    this.sunEl = el;
    const [a, b, t] = sample(el);
    setC(G.uZenith.value, a.zen, b.zen, t);
    setC(G.uHorizon.value, a.hor, b.hor, t);
    setC(G.uGlow.value, a.glow, b.glow, t);
    setC(G.uSunColor.value, a.sun, b.sun, t);
    setC(G.uSkyAmb.value, a.amb, b.amb, t);
    setC(G.uGroundAmb.value, a.gnd, b.gnd, t);
    const li = lerp(a.li, b.li, t);
    const fogMul = lerp(a.fog, b.fog, t);
    this.exposure = lerp(a.exp, b.exp, t);

    // moon sits roughly opposite the sun
    const moon = G.uMoonDir.value;
    moon.set(-sun.x * 0.85 + 0.25, Math.max(-sun.y, 0.0) * 0.9 + 0.32, -sun.z * 0.85 + 0.15).normalize();

    const night = smoothstep(-3, -13, el);
    G.uNight.value = night;
    G.uStars.value = smoothstep(-5, -15, el);
    const sunLight = this._sunLight.copy(G.uSunColor.value).multiplyScalar(li);
    const moonLight = this._moonLight.setRGB(0.32 * 0.55, 0.42 * 0.55, 0.7 * 0.55);
    const m = smoothstep(-1.5, -8, el);
    G.uLightColor.value.copy(sunLight).lerp(moonLight, m);
    G.uLightDir.value.copy(sun).lerp(moon, m).normalize();
    if (G.uLightDir.value.y < 0.02) {
      G.uLightDir.value.y = 0.02;
      G.uLightDir.value.normalize();
    }
    G.uFogDensity.value = 0.00012 * fogMul;
    G.uFogBase.value = 0.000017 * fogMul;

    if (this._lastLight.distanceToSquared(G.uLightDir.value) > 0.00012) {
      this._lastLight.copy(G.uLightDir.value);
      this.lightChanged = true;
    }
  }
}
