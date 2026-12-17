// Shared uniforms, GLSL atmosphere/lighting chunks, procedural textures and materials.
import * as THREE from '../lib/three.module.min.js';
import { tileableNoise } from './noise.js';

export const G = {
  uTime: { value: 0 },
  uCamPos: { value: new THREE.Vector3() },
  uSunDir: { value: new THREE.Vector3(0, 0.2, -1).normalize() },
  uMoonDir: { value: new THREE.Vector3(0, 0.5, 1).normalize() },
  uSunColor: { value: new THREE.Color(1, 0.8, 0.6) },
  uLightDir: { value: new THREE.Vector3(0, 0.3, -1).normalize() },
  uLightColor: { value: new THREE.Color(1, 0.9, 0.8) },
  uSkyAmb: { value: new THREE.Color(0.2, 0.25, 0.35) },
  uGroundAmb: { value: new THREE.Color(0.08, 0.07, 0.05) },
  uZenith: { value: new THREE.Color(0.1, 0.2, 0.5) },
  uHorizon: { value: new THREE.Color(0.6, 0.6, 0.6) },
  uGlow: { value: new THREE.Color(1, 0.6, 0.3) },
  uFogDensity: { value: 0.00018 },
  uFogFalloff: { value: 0.0011 },
  uFogBase: { value: 0.00003 },
  uNight: { value: 0 },
  uStars: { value: 0 },
  uCirrus: { value: 0.6 },
  uOutScale: { value: 1 },
  uShadowPos: { value: new THREE.Vector4(0, 0, 0, 0) },
  uShadowAxes: { value: new THREE.Vector4(1, 0, 0, 1) },
  uNoiseTex: { value: null },
  uWaterTex: { value: null },
};

export const COMMON = /* glsl */`
uniform float uTime;
uniform vec3 uCamPos;
uniform vec3 uSunDir;
uniform vec3 uMoonDir;
uniform vec3 uSunColor;
uniform vec3 uLightDir;
uniform vec3 uLightColor;
uniform vec3 uSkyAmb;
uniform vec3 uGroundAmb;
uniform vec3 uZenith;
uniform vec3 uHorizon;
uniform vec3 uGlow;
uniform float uFogDensity;
uniform float uFogFalloff;
uniform float uFogBase;
uniform float uNight;
uniform float uOutScale;
uniform vec4 uShadowPos;
uniform vec4 uShadowAxes;
uniform sampler2D uNoiseTex;

vec3 skyBase(vec3 d) {
  float y = d.y;
  float h = clamp(y, 0.0, 1.0);
  // with a low sun the horizon is warm towards it and cool lavender-blue away from it
  vec2 sh = uSunDir.xz;
  float shl = length(sh), dhl = length(d.xz);
  float sf = (shl > 1e-3 && dhl > 1e-3) ? dot(d.xz / dhl, sh / shl) * 0.5 + 0.5 : 0.5;
  float low = (1.0 - smoothstep(0.05, 0.6, uSunDir.y)) * (1.0 - uNight);
  vec3 hor = uHorizon * mix(vec3(1.0), mix(vec3(0.6, 0.68, 0.98), vec3(1.12, 1.0, 0.88), sf * sf), low);
  vec3 col = mix(hor, uZenith, pow(h, 0.5));
  float sd = max(dot(d, uSunDir), 0.0);
  float band = exp(-abs(y) * 4.5);
  col += uGlow * (pow(sd, 5.0) * band * 1.1 + pow(sd, 28.0) * 0.55);
  col = mix(col, hor * 0.8, smoothstep(0.0, -0.3, y));
  return col;
}

vec3 fogColor(vec3 rd) {
  vec3 fd = normalize(vec3(rd.x, max(rd.y, 0.0) * 0.3 + 0.012, rd.z));
  return skyBase(fd);
}

float fogFactor(vec3 wp) {
  vec3 v = wp - uCamPos;
  float dist = length(v);
  float ry = v.y / max(dist, 0.001);
  float b = uFogFalloff;
  float k = ry * b;
  float t = abs(k) < 1e-5 ? dist : (1.0 - exp(-dist * k)) / k;
  float od = uFogDensity * exp(-b * max(uCamPos.y, -50.0)) * t + uFogBase * dist;
  float f = 1.0 - exp(-od);
  return max(f, smoothstep(9500.0, 15000.0, dist));
}

vec3 applyFog(vec3 col, vec3 wp) {
  float f = fogFactor(wp);
  vec3 rd = normalize(wp - uCamPos);
  return mix(col, fogColor(rd), f);
}

vec3 litDiffuse(vec3 albedo, vec3 n, float shadow) {
  float ndl = max(dot(n, uLightDir), 0.0);
  vec3 c = uLightColor * ndl * shadow + uSkyAmb * (0.62 + 0.38 * n.y) + uGroundAmb * (0.5 - 0.5 * n.y);
  return albedo * c;
}

float gliderShadow(vec3 wp) {
  if (uShadowPos.w < 0.01) return 1.0;
  vec2 d = wp.xz - uShadowPos.xz;
  float u = dot(d, uShadowAxes.xy);
  float v = dot(d, uShadowAxes.zw);
  float wing = (1.0 - smoothstep(7.6, 8.6, abs(u))) * (1.0 - smoothstep(0.35, 0.85, abs(v - 0.45)));
  float body = (1.0 - smoothstep(0.3, 0.65, abs(u))) * (1.0 - smoothstep(3.2, 3.9, abs(v + 0.9)));
  float tail = (1.0 - smoothstep(1.3, 1.8, abs(u))) * (1.0 - smoothstep(0.2, 0.55, abs(v + 4.25)));
  return 1.0 - clamp(max(max(wing, body), tail), 0.0, 1.0) * uShadowPos.w;
}

vec4 outColor(vec3 c, float a) { return vec4(c * uOutScale, a); }
`;

// ------------------------------------------------------------------ textures
export function makeNoiseTexture() {
  const S = 256;
  const r = tileableNoise(S, 4, 5, 11);
  const g = tileableNoise(S, 8, 5, 23);
  const b = tileableNoise(S, 16, 4, 37);
  const a = tileableNoise(S, 32, 3, 51);
  const data = new Uint8Array(S * S * 4);
  const stretch = (v) => Math.max(0, Math.min(255, Math.round(((v - 0.5) * 1.9 + 0.5) * 255)));
  for (let i = 0; i < S * S; i++) {
    data[i * 4] = stretch(r[i]);
    data[i * 4 + 1] = stretch(g[i]);
    data[i * 4 + 2] = stretch(b[i]);
    data[i * 4 + 3] = stretch(a[i]);
  }
  const tex = new THREE.DataTexture(data, S, S, THREE.RGBAFormat);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.magFilter = THREE.LinearFilter;
  tex.minFilter = THREE.LinearMipmapLinearFilter;
  tex.generateMipmaps = true;
  tex.anisotropy = 4;
  tex.needsUpdate = true;
  return tex;
}

export function makeWaterTexture() {
  const S = 256;
  const h1 = tileableNoise(S, 8, 4, 71);
  const h2 = tileableNoise(S, 16, 3, 83);
  const H = new Float32Array(S * S);
  for (let i = 0; i < S * S; i++) {
    const y = Math.floor(i / S), x = i % S;
    // add some directional swell lines that tile
    const sw = Math.sin((x / S) * Math.PI * 2 * 6 + (y / S) * Math.PI * 2 * 3 + h1[i] * 4) * 0.25;
    H[i] = h1[i] * 0.7 + h2[i] * 0.3 + sw * 0.3;
  }
  const data = new Uint8Array(S * S * 4);
  const k = 7.0;
  for (let y = 0; y < S; y++) {
    for (let x = 0; x < S; x++) {
      const l = H[y * S + ((x - 1 + S) % S)], rr = H[y * S + ((x + 1) % S)];
      const d = H[((y - 1 + S) % S) * S + x], u = H[((y + 1) % S) * S + x];
      let nx = (l - rr) * k, nz = (d - u) * k;
      const len = Math.hypot(nx, 1, nz);
      nx /= len; nz /= len;
      const i = (y * S + x) * 4;
      data[i] = Math.round((nx * 0.5 + 0.5) * 255);
      data[i + 1] = Math.round((nz * 0.5 + 0.5) * 255);
      data[i + 2] = Math.round(H[y * S + x] * 255);
      data[i + 3] = 255;
    }
  }
  const tex = new THREE.DataTexture(data, S, S, THREE.RGBAFormat);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.magFilter = THREE.LinearFilter;
  tex.minFilter = THREE.LinearMipmapLinearFilter;
  tex.generateMipmaps = true;
  tex.anisotropy = 4;
  tex.needsUpdate = true;
  return tex;
}

// Soft cumulus puff texture drawn on a canvas.
export function makePuffTexture() {
  const S = 128;
  const cv = document.createElement('canvas');
  cv.width = cv.height = S;
  const ctx = cv.getContext('2d');
  const img = ctx.createImageData(S, S);
  const n = tileableNoise(S, 4, 5, 97);
  const n2 = tileableNoise(S, 8, 4, 131);
  for (let y = 0; y < S; y++) {
    for (let x = 0; x < S; x++) {
      const dx = (x + 0.5) / S * 2 - 1, dy = (y + 0.5) / S * 2 - 1;
      const r = Math.sqrt(dx * dx + dy * dy);
      const i = y * S + x;
      const edge = 1 - Math.min(1, r / (0.62 + 0.38 * (n[i] * 0.7 + n2[i] * 0.3)));
      let a = Math.pow(Math.max(edge, 0), 0.9);
      a = Math.min(1, a * 1.6);
      // shading term stored in RGB: brighter toward the top, darker at the bottom
      const shade = 0.55 + 0.45 * (1 - (dy * 0.5 + 0.5)) + (n2[i] - 0.5) * 0.25;
      const p = i * 4;
      img.data[p] = img.data[p + 1] = img.data[p + 2] = Math.max(0, Math.min(255, Math.round(shade * 255)));
      img.data[p + 3] = Math.round(a * 255);
    }
  }
  ctx.putImageData(img, 0, 0);
  const tex = new THREE.CanvasTexture(cv);
  tex.colorSpace = THREE.NoColorSpace;
  tex.premultiplyAlpha = false;
  tex.generateMipmaps = true;
  tex.minFilter = THREE.LinearMipmapLinearFilter;
  return tex;
}

// ------------------------------------------------------------------ materials
function mat(opts) {
  const m = new THREE.ShaderMaterial(opts);
  return m;
}

export function terrainMaterial() {
  return mat({
    uniforms: { ...G },
    vertexShader: /* glsl */`
      attribute vec2 aData;
      varying vec3 vWP;
      varying vec3 vN;
      varying vec2 vData;
      void main() {
        vec4 wp = modelMatrix * vec4(position, 1.0);
        vWP = wp.xyz;
        vN = normal;
        vData = aData;
        gl_Position = projectionMatrix * viewMatrix * wp;
      }`,
    fragmentShader: COMMON + /* glsl */`
      varying vec3 vWP;
      varying vec3 vN;
      varying vec2 vData;
      void main() {
        vec3 n = normalize(vN);
        float h = vWP.y;
        float dist = length(vWP - uCamPos);
        vec4 nz = texture2D(uNoiseTex, vWP.xz * 0.0019);
        // the 37 m detail tile would show as a regular pattern far away, so fade it to neutral
        vec4 nz2 = mix(vec4(0.5), texture2D(uNoiseTex, vWP.xz * 0.027), 1.0 - smoothstep(500.0, 2200.0, length(vWP - uCamPos)));
        vec4 nz3 = texture2D(uNoiseTex, vWP.xz * 0.21);
        float detailFade = 1.0 - smoothstep(150.0, 900.0, dist);
        float var = nz.r * 0.55 + nz2.g * 0.45;
        float slope = 1.0 - n.y;

        vec3 sand = mix(vec3(0.56, 0.44, 0.27), vec3(0.66, 0.55, 0.36), nz2.b);
        vec3 grass = mix(vec3(0.062, 0.118, 0.026), vec3(0.16, 0.175, 0.052), smoothstep(0.3, 0.75, nz.g));
        grass = mix(grass, vec3(0.16, 0.13, 0.05), smoothstep(0.62, 0.85, nz2.r) * 0.6);
        vec3 forest = mix(vec3(0.022, 0.05, 0.016), vec3(0.04, 0.065, 0.02), nz2.b);
        float strata = sin(h * 0.085 + nz.b * 7.0 + nz2.r * 2.5) * 0.5 + 0.5;
        vec3 rock = mix(vec3(0.1, 0.094, 0.088), vec3(0.26, 0.243, 0.225), clamp(nz2.r * 0.5 + nz3.g * 0.25 * detailFade + strata * 0.4, 0.0, 1.0));
        rock = mix(rock, rock * vec3(1.08, 0.95, 0.82), smoothstep(0.55, 0.8, nz.r));
        vec3 alpine = mix(vec3(0.2, 0.18, 0.1), vec3(0.15, 0.17, 0.08), nz2.g);
        vec3 snow = vec3(0.82, 0.85, 0.9);

        vec3 col = grass;
        col = mix(col, alpine, smoothstep(300.0, 470.0, h + var * 90.0));
        col = mix(col, forest, smoothstep(0.3, 0.75, vData.x));
        float beachH = 1.6 + var * 3.2;
        col = mix(sand, col, smoothstep(beachH - 0.8, beachH + 1.6, h));
        float hiRock = smoothstep(380.0, 720.0, h) * 0.1;
        float rockAmt = smoothstep(0.24 - hiRock, 0.38 - hiRock, slope + (var - 0.5) * 0.2 + (strata - 0.5) * 0.06);
        col = mix(col, rock, rockAmt);
        float snowAmt = smoothstep(600.0, 690.0, h + var * 110.0) * (1.0 - smoothstep(0.28, 0.48, slope));
        col = mix(col, snow, snowAmt);
        col *= mix(1.0, 0.75 + 0.5 * nz3.r, detailFade * (1.0 - snowAmt) * 0.8);

        // wet sand and the seabed
        float wet = 1.0 - smoothstep(0.0, 0.9, h);
        col *= 1.0 - wet * 0.45;
        float depth = max(-h, 0.0);
        col = mix(col, vec3(0.06, 0.25, 0.24), smoothstep(0.2, 4.0, depth) * 0.75);
        col = mix(col, vec3(0.004, 0.022, 0.045), smoothstep(3.0, 38.0, depth));

        float shadow = vData.y * gliderShadow(vWP);
        vec3 lit = litDiffuse(col, n, shadow);
        // underwater light falloff
        lit *= mix(1.0, 0.45, smoothstep(0.0, 20.0, depth));

        // surf along the shoreline
        float band = smoothstep(-1.6, -0.3, h) * (1.0 - smoothstep(0.15, 0.9, h));
        float waves = sin(h * 5.0 - uTime * 1.3 + nz2.b * 9.0) * 0.5 + 0.5;
        float foam = band * smoothstep(0.55, 0.95, waves) * (0.6 + 0.4 * nz3.b);
        lit = mix(lit, (uLightColor * max(uLightDir.y, 0.15) + uSkyAmb) * 0.85, foam * 0.8);

        lit = applyFog(lit, vWP);
        gl_FragColor = outColor(lit, 1.0);
      }`,
  });
}

export function skyMaterial() {
  return mat({
    uniforms: { ...G, uStars: G.uStars, uCirrus: G.uCirrus },
    side: THREE.BackSide,
    depthWrite: false,
    vertexShader: /* glsl */`
      varying vec3 vDir;
      void main() {
        vDir = position;
        vec4 p = projectionMatrix * viewMatrix * vec4(position + cameraPosition, 1.0);
        gl_Position = p.xyww;
      }`,
    fragmentShader: COMMON + /* glsl */`
      uniform float uStars;
      uniform float uCirrus;
      varying vec3 vDir;
      float hash13(vec3 p) {
        p = fract(p * 0.1031);
        p += dot(p, p.zyx + 31.32);
        return fract((p.x + p.y) * p.z);
      }
      void main() {
        vec3 d = normalize(vDir);
        vec3 col = skyBase(d);
        float sd = dot(d, uSunDir);
        float sunVis = smoothstep(-0.03, 0.01, d.y);
        float disk = smoothstep(0.99975, 0.99988, sd);
        col += uSunColor * disk * 55.0 * sunVis;
        col += uSunColor * pow(max(sd, 0.0), 900.0) * 6.0 * sunVis;

        // stars
        if (uStars > 0.001 && d.y > -0.02) {
          vec3 sp = d * 260.0;
          vec3 cell = floor(sp);
          float hsh = hash13(cell);
          if (hsh > 0.93) {
            vec3 jit = vec3(hash13(cell + 17.1), hash13(cell + 41.7), hash13(cell + 73.3)) - 0.5;
            vec3 cp = cell + 0.5 + jit * 0.7;
            float dd = length(sp - cp);
            float tw = 0.65 + 0.35 * sin(uTime * (2.0 + hsh * 7.0) + hsh * 80.0);
            float b = smoothstep(0.16, 0.0, dd) * (hsh - 0.93) * 40.0 * tw;
            vec3 sc = mix(vec3(0.75, 0.85, 1.0), vec3(1.0, 0.85, 0.7), hash13(cell + 5.0));
            col += sc * b * uStars * smoothstep(-0.02, 0.15, d.y);
          }
          // milky band
          float band = exp(-pow(dot(d, normalize(vec3(0.3, 0.55, 0.78))) * 3.2, 2.0));
          float mw = texture2D(uNoiseTex, d.xz / (d.y + 1.2) * 1.6).g;
          col += vec3(0.05, 0.055, 0.08) * band * mw * uStars * 1.5;
        }
        // moon
        float md = dot(d, uMoonDir);
        float moon = smoothstep(0.99955, 0.99968, md);
        vec3 mn = normalize(d - uMoonDir * md);
        float phase = 0.6 + 0.4 * dot(mn, normalize(cross(uMoonDir, vec3(0.0, 1.0, 0.0))));
        col += vec3(0.9, 0.92, 1.0) * moon * 3.5 * uNight * phase;
        col += vec3(0.2, 0.25, 0.4) * pow(max(md, 0.0), 300.0) * 0.6 * uNight;

        // high cirrus
        if (d.y > 0.0 && uCirrus > 0.001) {
          float t = 5200.0 / (d.y + 0.04);
          vec2 p = (uCamPos.xz + d.xz * t) * 0.000045 + vec2(uTime * 0.0012, uTime * 0.0004);
          float c1 = texture2D(uNoiseTex, p * vec2(1.0, 0.32)).r;
          float c2 = texture2D(uNoiseTex, p * 2.7 + vec2(0.3, 0.7)).b;
          float c = smoothstep(0.42, 0.9, c1 * 0.75 + c2 * 0.45) * smoothstep(0.0, 0.18, d.y) * uCirrus;
          vec3 lightc = uSkyAmb * 1.4 + uLightColor * 0.35 + uGlow * pow(max(sd, 0.0), 2.0) * 1.6;
          col = mix(col, lightc, c * 0.55);
        }
        gl_FragColor = outColor(col, 0.0);
      }`,
  });
}

export function waterMaterial() {
  return mat({
    uniforms: { ...G },
    transparent: true,
    depthWrite: true,
    vertexShader: /* glsl */`
      varying vec3 vWP;
      void main() {
        vec4 wp = modelMatrix * vec4(position, 1.0);
        vWP = wp.xyz;
        gl_Position = projectionMatrix * viewMatrix * wp;
      }`,
    fragmentShader: COMMON + /* glsl */`
      uniform sampler2D uWaterTex;
      varying vec3 vWP;
      void main() {
        vec3 V = uCamPos - vWP;
        float dist = length(V);
        V /= dist;
        vec2 p = vWP.xz;
        vec2 a = texture2D(uWaterTex, p * 0.011 + vec2(uTime * 0.006, uTime * 0.004)).rg * 2.0 - 1.0;
        vec2 b = texture2D(uWaterTex, p * 0.037 + vec2(-uTime * 0.011, uTime * 0.009)).rg * 2.0 - 1.0;
        vec2 c = texture2D(uWaterTex, p * 0.0023 + vec2(uTime * 0.0013, -uTime * 0.0009)).rg * 2.0 - 1.0;
        float strength = 1.0 / (1.0 + dist * 0.0018);
        vec2 g = (a * 0.55 + b * 0.35) * strength + c * 0.35;
        vec3 N = normalize(vec3(g.x, 1.0, g.y));
        float ndv = max(dot(N, V), 0.0);
        float fres = 0.02 + 0.98 * pow(1.0 - ndv, 5.0);
        vec3 R = reflect(-V, N);
        R.y = abs(R.y);
        vec3 refl = skyBase(R);
        float sdot = max(dot(R, uSunDir), 0.0);
        float sunUp = smoothstep(-0.05, 0.05, uSunDir.y);
        vec3 spec = uSunColor * (pow(sdot, 1400.0) * 80.0 + pow(sdot, 160.0) * 2.2 + pow(sdot, 12.0) * 0.12) * sunUp;
        float mdot = max(dot(R, uMoonDir), 0.0);
        spec += vec3(0.6, 0.7, 1.0) * (pow(mdot, 900.0) * 6.0 + pow(mdot, 60.0) * 0.08) * uNight;
        vec3 body = uSkyAmb * vec3(0.05, 0.16, 0.2) + uLightColor * vec3(0.0, 0.035, 0.045) * max(uLightDir.y, 0.0);
        // glider shadow darkens the specular sheen slightly
        float sh = gliderShadow(vWP);
        vec3 col = mix(body, refl, fres) * mix(0.7, 1.0, sh);
        float alpha = clamp(mix(0.42, 1.0, fres) + smoothstep(600.0, 4000.0, dist) * 0.6, 0.0, 1.0);
        col += spec * sh / alpha;
        float f = fogFactor(vWP);
        col = mix(col, fogColor(-V), f);
        alpha = mix(alpha, 1.0, f);
        gl_FragColor = outColor(col, alpha);
      }`,
  });
}

// Generic lit material for the glider and props (vertex colours).
export function litMaterial({ gloss = 40, spec = 0.4, refl = 0.35, side = THREE.FrontSide } = {}) {
  return mat({
    uniforms: { ...G, uGloss: { value: gloss }, uSpec: { value: spec }, uRefl: { value: refl } },
    vertexColors: true,
    side,
    vertexShader: /* glsl */`
      varying vec3 vWP;
      varying vec3 vN;
      varying vec3 vCol;
      void main() {
        vec4 wp = modelMatrix * vec4(position, 1.0);
        vWP = wp.xyz;
        vN = normalize(mat3(modelMatrix) * normal);
        vCol = color;
        gl_Position = projectionMatrix * viewMatrix * wp;
      }`,
    fragmentShader: COMMON + /* glsl */`
      uniform float uGloss;
      uniform float uSpec;
      uniform float uRefl;
      varying vec3 vWP;
      varying vec3 vN;
      varying vec3 vCol;
      void main() {
        vec3 n = normalize(vN);
        if (!gl_FrontFacing) n = -n;
        vec3 V = normalize(uCamPos - vWP);
        vec3 c = litDiffuse(vCol, n, 1.0);
        vec3 H = normalize(uLightDir + V);
        float ndl = max(dot(n, uLightDir), 0.0);
        float sp = pow(max(dot(n, H), 0.0), uGloss) * uSpec * (uGloss + 8.0) / 25.0;
        c += uLightColor * sp * ndl;
        float fres = pow(1.0 - max(dot(n, V), 0.0), 5.0);
        vec3 R = reflect(-V, n);
        c += skyBase(R) * mix(0.04, 1.0, fres) * uRefl;
        c = applyFog(c, vWP);
        gl_FragColor = outColor(c, 1.0);
      }`,
  });
}

// Instanced trees: wind sway, soft translucency, per-instance shadow and tint.
export function treeMaterial() {
  return mat({
    uniforms: { ...G, uFadeStart: { value: 1200 }, uFadeEnd: { value: 1500 } },
    vertexShader: /* glsl */`
      uniform float uTime;
      attribute vec3 aInst; // x: shadow, y: tint, z: seed
      varying vec3 vWP;
      varying vec3 vN;
      varying vec3 vInst;
      varying float vH;
      void main() {
        vec4 lp = instanceMatrix * vec4(position, 1.0);
        vec4 wp = modelMatrix * lp;
        float sway = position.y * position.y * 0.0035;
        wp.x += sin(uTime * 1.3 + aInst.z * 40.0 + wp.z * 0.05) * sway;
        wp.z += cos(uTime * 1.1 + aInst.z * 33.0 + wp.x * 0.05) * sway;
        vWP = wp.xyz;
        vN = normalize(mat3(modelMatrix) * mat3(instanceMatrix) * normal);
        vInst = aInst;
        vH = position.y;
        gl_Position = projectionMatrix * viewMatrix * wp;
      }`,
    fragmentShader: COMMON + /* glsl */`
      uniform float uFadeStart;
      uniform float uFadeEnd;
      varying vec3 vWP;
      varying vec3 vN;
      varying vec3 vInst;
      varying float vH;
      float bayer(vec2 p) {
        vec2 q = mod(floor(p), 4.0);
        float i = q.x + q.y * 4.0;
        return fract(sin(i * 12.9898) * 43758.5453);
      }
      void main() {
        float dist = length(vWP - uCamPos);
        float fade = smoothstep(uFadeEnd, uFadeStart, dist);
        if (fade < bayer(gl_FragCoord.xy)) discard;
        vec3 n = normalize(vN);
        vec3 base = mix(vec3(0.018, 0.05, 0.016), vec3(0.06, 0.085, 0.022), vInst.y);
        float ao = mix(0.45, 1.05, clamp(vH / 9.0, 0.0, 1.0));
        float ndl = max(dot(n, uLightDir), 0.0);
        float wrap = max(dot(n, uLightDir) * 0.6 + 0.4, 0.0);
        vec3 c = base * (uLightColor * mix(ndl, wrap, 0.5) * vInst.x + uSkyAmb * (0.6 + 0.4 * n.y) + uGroundAmb * 0.4) * ao;
        // light glowing through the needles when backlit
        vec3 V = normalize(uCamPos - vWP);
        float back = pow(max(dot(-V, uLightDir), 0.0), 6.0);
        c += uLightColor * vec3(0.06, 0.08, 0.02) * back * vInst.x;
        c = applyFog(c, vWP);
        gl_FragColor = outColor(c, 1.0);
      }`,
  });
}

// Camera-facing cloud puffs (instanced quads).
export function cloudMaterial(puffTex) {
  return mat({
    uniforms: { ...G, uPuff: { value: puffTex } },
    transparent: true,
    depthWrite: false,
    vertexShader: /* glsl */`
      uniform vec3 uCamPos;
      attribute vec4 aPuff;   // xyz centre, w size
      attribute vec4 aShade;  // x: sun facing, y: height in cloud, z: opacity, w: seed
      varying vec2 vUv;
      varying vec4 vShade;
      varying vec3 vWP;
      varying float vNear;
      void main() {
        vec3 right = vec3(viewMatrix[0][0], viewMatrix[1][0], viewMatrix[2][0]);
        vec3 up = vec3(viewMatrix[0][1], viewMatrix[1][1], viewMatrix[2][1]);
        float rot = (aShade.w - 0.5) * 0.9;
        float cs = cos(rot), sn = sin(rot);
        vec2 q = vec2(position.x * cs - position.y * sn, position.x * sn + position.y * cs);
        vec3 wp = aPuff.xyz + (right * q.x + up * q.y * 0.82) * aPuff.w;
        vWP = wp;
        vUv = uv;
        vShade = aShade;
        float d = length(aPuff.xyz - uCamPos);
        vNear = smoothstep(aPuff.w * 0.35, aPuff.w * 1.6, d);
        gl_Position = projectionMatrix * viewMatrix * vec4(wp, 1.0);
      }`,
    fragmentShader: COMMON + /* glsl */`
      uniform sampler2D uPuff;
      varying vec2 vUv;
      varying vec4 vShade;
      varying vec3 vWP;
      varying float vNear;
      void main() {
        vec4 t = texture2D(uPuff, vUv);
        float a = t.a * vShade.z * vNear;
        if (a < 0.004) discard;
        vec3 V = normalize(vWP - uCamPos);
        float facing = clamp(vShade.x * 0.65 + t.r * 0.55 + vShade.y * 0.3 - 0.15, 0.0, 1.0);
        vec3 shadowCol = uSkyAmb * 1.05 + uGroundAmb * 0.6;
        vec3 litCol = uLightColor * 0.95 + uSkyAmb * 0.9;
        vec3 col = mix(shadowCol, litCol, facing);
        // silver lining when looking towards the sun
        float fwd = pow(max(dot(V, uLightDir), 0.0), 7.0);
        col += uLightColor * fwd * (1.0 - t.a) * 2.2;
        col += uGlow * pow(max(dot(V, uSunDir), 0.0), 3.0) * 0.25;
        float f = fogFactor(vWP);
        col = mix(col, fogColor(V), f);
        gl_FragColor = outColor(col, a * (1.0 - f * 0.65));
      }`,
  });
}

// Simple additive glow material (gates, beams, trails, particles share the idea).
export function gateMaterial() {
  return mat({
    uniforms: { ...G, uColor: { value: new THREE.Color(0.25, 1.0, 0.9) }, uIntensity: { value: 1 }, uFlash: { value: 0 } },
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    vertexShader: /* glsl */`
      varying vec3 vWP;
      varying vec3 vN;
      varying vec2 vUv;
      void main() {
        vec4 wp = modelMatrix * vec4(position, 1.0);
        vWP = wp.xyz;
        vN = normalize(mat3(modelMatrix) * normal);
        vUv = uv;
        gl_Position = projectionMatrix * viewMatrix * wp;
      }`,
    fragmentShader: COMMON + /* glsl */`
      uniform vec3 uColor;
      uniform float uIntensity;
      uniform float uFlash;
      varying vec3 vWP;
      varying vec3 vN;
      varying vec2 vUv;
      void main() {
        vec3 V = normalize(uCamPos - vWP);
        float rim = pow(1.0 - abs(dot(normalize(vN), V)), 1.5);
        float stripes = 0.75 + 0.25 * sin(vUv.x * 6.2831 * 18.0 - uTime * 4.0);
        vec3 col = uColor * (0.8 + rim * 1.6) * stripes * uIntensity;
        col += vec3(1.0) * uFlash * 3.0;
        float f = fogFactor(vWP);
        col *= 1.0 - f * 0.85;
        gl_FragColor = outColor(col, 1.0);
      }`,
  });
}

export function gateDiscMaterial() {
  return mat({
    uniforms: { ...G, uColor: { value: new THREE.Color(0.25, 1.0, 0.9) }, uIntensity: { value: 1 }, uFlash: { value: 0 } },
    transparent: true,
    depthWrite: false,
    side: THREE.DoubleSide,
    blending: THREE.AdditiveBlending,
    vertexShader: /* glsl */`
      varying vec3 vWP;
      varying vec2 vUv;
      void main() {
        vec4 wp = modelMatrix * vec4(position, 1.0);
        vWP = wp.xyz;
        vUv = uv;
        gl_Position = projectionMatrix * viewMatrix * wp;
      }`,
    fragmentShader: COMMON + /* glsl */`
      uniform vec3 uColor;
      uniform float uIntensity;
      uniform float uFlash;
      varying vec3 vWP;
      varying vec2 vUv;
      void main() {
        vec2 q = vUv * 2.0 - 1.0;
        float r = length(q);
        float ang = atan(q.y, q.x);
        float swirl = sin(ang * 5.0 + r * 9.0 - uTime * 3.0) * 0.5 + 0.5;
        float a = smoothstep(1.0, 0.75, r) * (0.05 + 0.1 * swirl * r) + smoothstep(0.98, 0.9, r) * smoothstep(0.7, 0.95, r) * 0.25;
        vec3 col = uColor * a * uIntensity + vec3(1.0) * uFlash * smoothstep(1.0, 0.0, r) * 0.8;
        float f = fogFactor(vWP);
        col *= 1.0 - f;
        gl_FragColor = outColor(col, 1.0);
      }`,
  });
}

export function beamMaterial() {
  return mat({
    uniforms: { ...G, uColor: { value: new THREE.Color(0.25, 1.0, 0.9) }, uIntensity: { value: 1 } },
    transparent: true,
    depthWrite: false,
    side: THREE.DoubleSide,
    blending: THREE.AdditiveBlending,
    vertexShader: /* glsl */`
      varying vec3 vWP;
      varying vec2 vUv;
      varying vec3 vN;
      void main() {
        vec4 wp = modelMatrix * vec4(position, 1.0);
        vWP = wp.xyz;
        vUv = uv;
        vN = normalize(mat3(modelMatrix) * normal);
        gl_Position = projectionMatrix * viewMatrix * wp;
      }`,
    fragmentShader: COMMON + /* glsl */`
      uniform vec3 uColor;
      uniform float uIntensity;
      varying vec3 vWP;
      varying vec2 vUv;
      varying vec3 vN;
      void main() {
        vec3 V = normalize(uCamPos - vWP);
        float core = pow(abs(dot(normalize(vN), V)), 2.0);
        float a = core * (1.0 - vUv.y) * (1.0 - vUv.y) * 0.5;
        vec3 col = uColor * a * uIntensity;
        float f = fogFactor(vWP);
        col *= 1.0 - f * 0.7;
        gl_FragColor = outColor(col, 1.0);
      }`,
  });
}
