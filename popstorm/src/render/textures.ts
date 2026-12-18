// Procedural textures: drawn on canvases at startup, so the game needs no
// image files and makes no network requests.
import * as THREE from 'three';
import type { PowerUpId } from '../sim/types';

function canvas(w: number, h: number): [HTMLCanvasElement, CanvasRenderingContext2D] {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  const g = c.getContext('2d')!;
  return [c, g];
}

function tex(c: HTMLCanvasElement, srgb = true): THREE.CanvasTexture {
  const t = new THREE.CanvasTexture(c);
  if (srgb) t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 4;
  t.needsUpdate = true;
  return t;
}

/** Vertical gradient used as the scene background. */
export function makeSkyTexture(stops: [number, string][]): THREE.CanvasTexture {
  const [c, g] = canvas(4, 256);
  const grad = g.createLinearGradient(0, 0, 0, 256);
  for (const [o, col] of stops) grad.addColorStop(o, col);
  g.fillStyle = grad;
  g.fillRect(0, 0, 4, 256);
  const t = tex(c);
  t.anisotropy = 1;
  return t;
}

export const FACE_ROWS = 8;
export const FACE = { happy: 0, grumpy: 1, zippy: 2, worried: 3, golden: 4, gift: 5, target: 6, boss: 7 } as const;

/**
 * Balloon faces, one row per design. Each row wraps once around the balloon
 * (u) from the knot to the top (v). Painted pixels replace the balloon color;
 * transparent pixels show it.
 */
export function makeFaceAtlas(): THREE.CanvasTexture {
  const W = 512;
  const RH = 256;
  const [c, g] = canvas(W, RH * FACE_ROWS);
  g.clearRect(0, 0, W, RH * FACE_ROWS);
  const PX = 81; // canvas pixels per surface unit (both directions)
  for (let r = 0; r < FACE_ROWS; r++) {
    const top = (FACE_ROWS - 1 - r) * RH; // canvas y of this row's top (v = 1)
    g.save();
    g.beginPath();
    g.rect(0, top, W, RH);
    g.clip();
    // helpers in surface units around the face center (u = 0.5, v = 0.52)
    const X = (dx: number) => W / 2 + dx * PX;
    const Y = (dy: number) => top + RH * (1 - 0.52) - dy * PX;
    const dark = '#1c1830';
    const eye = (dx: number, dy: number, w: number, h: number, look = 0) => {
      g.fillStyle = dark;
      g.beginPath();
      g.ellipse(X(dx), Y(dy), w * PX, h * PX, 0, 0, Math.PI * 2);
      g.fill();
      g.fillStyle = '#ffffff';
      g.beginPath();
      g.ellipse(X(dx + look - w * 0.3), Y(dy + h * 0.38), w * 0.42 * PX, h * 0.3 * PX, 0, 0, Math.PI * 2);
      g.fill();
    };
    const cheek = (dx: number, dy: number) => {
      g.fillStyle = 'rgba(255,150,170,0.55)';
      g.beginPath();
      g.ellipse(X(dx), Y(dy), 0.13 * PX, 0.07 * PX, 0, 0, Math.PI * 2);
      g.fill();
    };
    const smile = (dy: number, w: number, depth: number, open = false) => {
      g.strokeStyle = dark;
      g.lineWidth = 0.065 * PX;
      g.lineCap = 'round';
      g.beginPath();
      g.moveTo(X(-w), Y(dy));
      g.quadraticCurveTo(X(0), Y(dy - depth * 2), X(w), Y(dy));
      if (open) {
        g.closePath();
        g.fillStyle = dark;
        g.fill();
        g.fillStyle = '#ff6b8b';
        g.beginPath();
        g.ellipse(X(0), Y(dy - depth * 0.75), w * 0.45 * PX, depth * 0.45 * PX, 0, 0, Math.PI * 2);
        g.fill();
      }
      g.stroke();
    };
    const brow = (dx: number, dy: number, ang: number) => {
      g.strokeStyle = dark;
      g.lineWidth = 0.06 * PX;
      g.lineCap = 'round';
      g.beginPath();
      g.moveTo(X(dx - 0.11 * Math.cos(ang)), Y(dy - 0.11 * Math.sin(ang)));
      g.lineTo(X(dx + 0.11 * Math.cos(ang)), Y(dy + 0.11 * Math.sin(ang)));
      g.stroke();
    };
    // a soft shine band near the top-left (painted white, partly transparent)
    const shine = () => {
      const grad = g.createRadialGradient(X(-0.45), Y(0.75), 0, X(-0.45), Y(0.75), 0.42 * PX);
      grad.addColorStop(0, 'rgba(255,255,255,0.55)');
      grad.addColorStop(1, 'rgba(255,255,255,0)');
      g.fillStyle = grad;
      g.fillRect(X(-1), Y(1.3), 1.2 * PX, 1.2 * PX);
    };
    switch (r) {
      case FACE.happy:
        shine();
        eye(-0.2, 0.12, 0.085, 0.12);
        eye(0.2, 0.12, 0.085, 0.12);
        cheek(-0.36, -0.06);
        cheek(0.36, -0.06);
        smile(-0.1, 0.14, 0.09, true);
        break;
      case FACE.grumpy:
        shine();
        eye(-0.19, 0.08, 0.075, 0.09);
        eye(0.19, 0.08, 0.075, 0.09);
        brow(-0.2, 0.25, -0.35);
        brow(0.2, 0.25, 0.35);
        g.strokeStyle = dark;
        g.lineWidth = 0.06 * PX;
        g.beginPath();
        g.moveTo(X(-0.1), Y(-0.15));
        g.quadraticCurveTo(X(0), Y(-0.08), X(0.1), Y(-0.15));
        g.stroke();
        break;
      case FACE.zippy:
        shine();
        // excited squint ">  <"
        g.strokeStyle = dark;
        g.lineWidth = 0.065 * PX;
        g.lineCap = 'round';
        g.lineJoin = 'round';
        g.beginPath();
        g.moveTo(X(-0.28), Y(0.2));
        g.lineTo(X(-0.14), Y(0.12));
        g.lineTo(X(-0.28), Y(0.04));
        g.moveTo(X(0.28), Y(0.2));
        g.lineTo(X(0.14), Y(0.12));
        g.lineTo(X(0.28), Y(0.04));
        g.stroke();
        smile(-0.08, 0.13, 0.11, true);
        // speed stripes on the sides
        g.strokeStyle = 'rgba(255,255,255,0.6)';
        g.lineWidth = 0.05 * PX;
        for (let k = 0; k < 3; k++) {
          g.beginPath();
          g.moveTo(X(0.75 + k * 0.12), Y(0.25 - k * 0.2));
          g.lineTo(X(1.3 + k * 0.12), Y(0.25 - k * 0.2));
          g.moveTo(X(-0.75 - k * 0.12), Y(0.25 - k * 0.2));
          g.lineTo(X(-1.3 - k * 0.12), Y(0.25 - k * 0.2));
          g.stroke();
        }
        break;
      case FACE.worried: {
        // polka dots all around
        g.fillStyle = 'rgba(255,255,255,0.8)';
        for (let k = 0; k < 40; k++) {
          const u = (k * 0.6180339) % 1;
          const v = 0.12 + ((k * 0.37) % 0.8);
          const px = u * W;
          const py = top + RH * (1 - v);
          if (Math.abs(px - W / 2) < 0.55 * PX && Math.abs(v - 0.52) < 0.25) continue;
          g.beginPath();
          g.ellipse(px, py, 0.1 * PX, 0.1 * PX, 0, 0, Math.PI * 2);
          g.fill();
        }
        eye(-0.18, 0.12, 0.1, 0.13, 0.02);
        eye(0.18, 0.12, 0.1, 0.13, -0.02);
        brow(-0.2, 0.31, 0.4);
        brow(0.2, 0.31, -0.4);
        // wobbly mouth
        g.strokeStyle = dark;
        g.lineWidth = 0.055 * PX;
        g.beginPath();
        for (let k = 0; k <= 12; k++) {
          const xx = -0.14 + (k / 12) * 0.28;
          const yy = -0.13 + Math.sin(k * 1.6) * 0.025;
          if (k === 0) g.moveTo(X(xx), Y(yy));
          else g.lineTo(X(xx), Y(yy));
        }
        g.stroke();
        break;
      }
      case FACE.golden: {
        shine();
        // smug half-lidded eyes
        for (const s of [-1, 1]) {
          g.fillStyle = dark;
          g.beginPath();
          g.ellipse(X(s * 0.19), Y(0.1), 0.09 * PX, 0.07 * PX, 0, 0, Math.PI);
          g.fill();
          g.strokeStyle = dark;
          g.lineWidth = 0.05 * PX;
          g.beginPath();
          g.moveTo(X(s * 0.19 - 0.11), Y(0.1));
          g.lineTo(X(s * 0.19 + 0.11), Y(0.1));
          g.stroke();
        }
        smile(-0.1, 0.16, 0.06);
        // sparkles
        g.fillStyle = 'rgba(255,255,255,0.95)';
        const star = (px: number, py: number, s: number) => {
          g.beginPath();
          g.moveTo(px, py - s);
          g.quadraticCurveTo(px, py, px + s, py);
          g.quadraticCurveTo(px, py, px, py + s);
          g.quadraticCurveTo(px, py, px - s, py);
          g.quadraticCurveTo(px, py, px, py - s);
          g.fill();
        };
        for (let k = 0; k < 14; k++) {
          const u = (k * 0.381966 + 0.07) % 1;
          const v = 0.15 + ((k * 0.29) % 0.75);
          const px = u * W;
          if (Math.abs(px - W / 2) < 0.5 * PX && Math.abs(v - 0.52) < 0.25) continue;
          star(px, top + RH * (1 - v), (0.06 + (k % 3) * 0.03) * PX);
        }
        break;
      }
      case FACE.gift: {
        // ribbon band all the way around plus a vertical band at the front
        g.fillStyle = 'rgba(255,240,170,0.95)';
        g.fillRect(0, Y(-0.28) - 0.07 * PX, W, 0.14 * PX);
        g.fillRect(X(-0.07), top, 0.14 * PX, RH);
        // little bows of hearts around the back
        g.fillStyle = 'rgba(255,255,255,0.7)';
        for (let k = 0; k < 6; k++) {
          const px = ((k + 0.5) / 6) * W;
          if (Math.abs(px - W / 2) < 0.6 * PX) continue;
          g.beginPath();
          g.ellipse(px, Y(0.3), 0.08 * PX, 0.08 * PX, 0, 0, Math.PI * 2);
          g.fill();
        }
        shine();
        eye(-0.24, 0.14, 0.075, 0.1);
        eye(0.24, 0.14, 0.075, 0.1);
        cheek(-0.38, -0.02);
        cheek(0.38, -0.02);
        break;
      }
      case FACE.target: {
        for (let k = 4; k >= 1; k--) {
          g.fillStyle = k % 2 ? 'rgba(230,60,60,0.95)' : 'rgba(255,255,255,0.95)';
          g.beginPath();
          g.ellipse(X(0), Y(0), k * 0.12 * PX, k * 0.12 * PX, 0, 0, Math.PI * 2);
          g.fill();
        }
        break;
      }
      case FACE.boss: {
        shine();
        // sassy boss face: lashes, angry brows, big grin
        for (const s of [-1, 1]) {
          g.fillStyle = '#ffffff';
          g.beginPath();
          g.ellipse(X(s * 0.26), Y(0.14), 0.15 * PX, 0.17 * PX, 0, 0, Math.PI * 2);
          g.fill();
          g.fillStyle = dark;
          g.beginPath();
          g.ellipse(X(s * 0.24), Y(0.11), 0.085 * PX, 0.11 * PX, 0, 0, Math.PI * 2);
          g.fill();
          g.fillStyle = '#ffffff';
          g.beginPath();
          g.ellipse(X(s * 0.21), Y(0.16), 0.03 * PX, 0.035 * PX, 0, 0, Math.PI * 2);
          g.fill();
          g.strokeStyle = dark;
          g.lineWidth = 0.075 * PX;
          g.lineCap = 'round';
          g.beginPath();
          g.moveTo(X(s * 0.1), Y(0.3));
          g.lineTo(X(s * 0.42), Y(0.4));
          g.stroke();
          g.lineWidth = 0.04 * PX;
          for (let k = 0; k < 3; k++) {
            g.beginPath();
            g.moveTo(X(s * (0.33 + k * 0.05)), Y(0.27 - k * 0.04));
            g.lineTo(X(s * (0.42 + k * 0.07)), Y(0.33 - k * 0.04));
            g.stroke();
          }
        }
        g.fillStyle = dark;
        g.beginPath();
        g.moveTo(X(-0.3), Y(-0.12));
        g.quadraticCurveTo(X(0), Y(-0.45), X(0.3), Y(-0.12));
        g.quadraticCurveTo(X(0), Y(-0.2), X(-0.3), Y(-0.12));
        g.fill();
        g.fillStyle = '#ffffff';
        for (let k = 0; k < 5; k++) {
          g.fillRect(X(-0.2 + k * 0.08), Y(-0.15), 0.06 * PX, 0.06 * PX);
        }
        break;
      }
    }
    g.restore();
  }
  const t = tex(c);
  t.wrapS = THREE.RepeatWrapping;
  return t;
}

/** Particle sprites in a 2x2 atlas: soft dot, ring, sparkle, solid card. */
export function makeParticleAtlas(): THREE.CanvasTexture {
  const S = 128;
  const [c, g] = canvas(S * 2, S * 2);
  // soft dot (top-left)
  let grad = g.createRadialGradient(S / 2, S / 2, 0, S / 2, S / 2, S / 2);
  grad.addColorStop(0, 'rgba(255,255,255,1)');
  grad.addColorStop(0.35, 'rgba(255,255,255,0.75)');
  grad.addColorStop(1, 'rgba(255,255,255,0)');
  g.fillStyle = grad;
  g.fillRect(0, 0, S, S);
  // ring (top-right)
  grad = g.createRadialGradient(S * 1.5, S / 2, S * 0.3, S * 1.5, S / 2, S * 0.5);
  grad.addColorStop(0, 'rgba(255,255,255,0)');
  grad.addColorStop(0.55, 'rgba(255,255,255,1)');
  grad.addColorStop(1, 'rgba(255,255,255,0)');
  g.fillStyle = grad;
  g.fillRect(S, 0, S, S);
  // sparkle (bottom-left)
  g.save();
  g.translate(S / 2, S * 1.5);
  grad = g.createRadialGradient(0, 0, 0, 0, 0, S * 0.5);
  grad.addColorStop(0, 'rgba(255,255,255,1)');
  grad.addColorStop(1, 'rgba(255,255,255,0)');
  g.fillStyle = grad;
  g.beginPath();
  const k = S * 0.48;
  const q = S * 0.07;
  g.moveTo(0, -k);
  g.quadraticCurveTo(q, -q, k, 0);
  g.quadraticCurveTo(q, q, 0, k);
  g.quadraticCurveTo(-q, q, -k, 0);
  g.quadraticCurveTo(-q, -q, 0, -k);
  g.fill();
  g.restore();
  // solid rounded card (bottom-right)
  g.fillStyle = '#ffffff';
  g.beginPath();
  g.roundRect(S + 8, S + 8, S - 16, S - 16, 14);
  g.fill();
  const t = tex(c, false);
  t.anisotropy = 1;
  return t;
}

export const PU_COLORS: Record<PowerUpId, string> = {
  frenzy: '#ffb020',
  bubble: '#4fd7ff',
  heart: '#ff4f7a',
  popbomb: '#6b5cff',
  giant: '#ff7a3d',
  slowmo: '#9d7bff',
  golden: '#ffd23f',
};

export const PU_NAMES: Record<PowerUpId, string> = {
  frenzy: 'Frenzy!',
  bubble: 'Bubble Shield',
  heart: 'Extra Heart',
  popbomb: 'Pop Bomb!',
  giant: 'Giant Quills',
  slowmo: 'Slow-Mo',
  golden: 'Golden Hour',
};

/** Draw a power-up icon centered at (cx, cy) with size s. Shared with the HUD. */
export function drawPowerupIcon(g: CanvasRenderingContext2D, kind: PowerUpId, cx: number, cy: number, s: number): void {
  g.save();
  g.translate(cx, cy);
  g.scale(s / 100, s / 100);
  g.lineJoin = 'round';
  g.lineCap = 'round';
  const outline = (fill: string) => {
    g.fillStyle = fill;
    g.fill();
    g.lineWidth = 7;
    g.strokeStyle = 'rgba(40,20,60,0.85)';
    g.stroke();
  };
  switch (kind) {
    case 'frenzy':
      g.beginPath();
      g.moveTo(8, -46);
      g.lineTo(-26, 6);
      g.lineTo(-2, 6);
      g.lineTo(-10, 46);
      g.lineTo(28, -10);
      g.lineTo(4, -10);
      g.closePath();
      outline('#ffd23f');
      break;
    case 'bubble':
      g.beginPath();
      g.arc(0, 0, 38, 0, Math.PI * 2);
      outline('rgba(120,230,255,0.9)');
      g.beginPath();
      g.arc(-12, -12, 12, 0, Math.PI * 2);
      g.fillStyle = '#ffffff';
      g.fill();
      break;
    case 'heart':
      g.beginPath();
      g.moveTo(0, 38);
      g.bezierCurveTo(-60, -6, -30, -52, 0, -22);
      g.bezierCurveTo(30, -52, 60, -6, 0, 38);
      outline('#ff4f7a');
      g.beginPath();
      g.ellipse(-16, -18, 8, 5, -0.6, 0, Math.PI * 2);
      g.fillStyle = 'rgba(255,255,255,0.8)';
      g.fill();
      break;
    case 'popbomb':
      g.beginPath();
      g.arc(-4, 8, 32, 0, Math.PI * 2);
      outline('#3b2f6b');
      g.beginPath();
      g.moveTo(14, -18);
      g.quadraticCurveTo(26, -38, 40, -30);
      g.lineWidth = 7;
      g.strokeStyle = '#7a5b3a';
      g.stroke();
      g.beginPath();
      g.arc(42, -32, 9, 0, Math.PI * 2);
      g.fillStyle = '#ffcf3f';
      g.fill();
      g.beginPath();
      g.arc(-16, -4, 8, 0, Math.PI * 2);
      g.fillStyle = 'rgba(255,255,255,0.6)';
      g.fill();
      break;
    case 'giant':
      g.beginPath();
      g.moveTo(0, -48);
      g.lineTo(18, -10);
      g.lineTo(8, -10);
      g.lineTo(8, 44);
      g.lineTo(-8, 44);
      g.lineTo(-8, -10);
      g.lineTo(-18, -10);
      g.closePath();
      outline('#ffb36b');
      break;
    case 'slowmo':
      g.beginPath();
      g.moveTo(-28, -40);
      g.lineTo(28, -40);
      g.lineTo(4, 0);
      g.lineTo(28, 40);
      g.lineTo(-28, 40);
      g.lineTo(-4, 0);
      g.closePath();
      outline('#c8b6ff');
      g.beginPath();
      g.moveTo(-14, 30);
      g.lineTo(14, 30);
      g.lineTo(0, 14);
      g.closePath();
      g.fillStyle = '#ffd23f';
      g.fill();
      break;
    case 'golden':
      g.beginPath();
      g.arc(0, 0, 38, 0, Math.PI * 2);
      outline('#ffd23f');
      g.beginPath();
      for (let i = 0; i < 10; i++) {
        const a = (i / 10) * Math.PI * 2 - Math.PI / 2;
        const r = i % 2 ? 10 : 24;
        if (i === 0) g.moveTo(Math.cos(a) * r, Math.sin(a) * r);
        else g.lineTo(Math.cos(a) * r, Math.sin(a) * r);
      }
      g.closePath();
      g.fillStyle = '#fff3b0';
      g.fill();
      break;
  }
  g.restore();
}

/** One texture per power-up for the floating pickups. */
export function makePowerupTextures(): Record<PowerUpId, THREE.CanvasTexture> {
  const out = {} as Record<PowerUpId, THREE.CanvasTexture>;
  const kinds: PowerUpId[] = ['frenzy', 'bubble', 'heart', 'popbomb', 'giant', 'slowmo', 'golden'];
  for (const k of kinds) {
    const [c, g] = canvas(128, 128);
    drawPowerupIcon(g, k, 64, 64, 104);
    out[k] = tex(c);
  }
  return out;
}

/** Three-step ramp for toon shading. */
export function makeToonRamp(): THREE.DataTexture {
  const data = new Uint8Array([90, 90, 90, 255, 170, 170, 170, 255, 235, 235, 235, 255, 255, 255, 255, 255]);
  const t = new THREE.DataTexture(data, 4, 1, THREE.RGBAFormat);
  t.minFilter = THREE.NearestFilter;
  t.magFilter = THREE.NearestFilter;
  t.generateMipmaps = false;
  t.needsUpdate = true;
  return t;
}

/** Soft round shadow for blob shadows and glows. */
export function makeGlowTexture(): THREE.CanvasTexture {
  const [c, g] = canvas(128, 128);
  const grad = g.createRadialGradient(64, 64, 0, 64, 64, 64);
  grad.addColorStop(0, 'rgba(255,255,255,1)');
  grad.addColorStop(0.5, 'rgba(255,255,255,0.45)');
  grad.addColorStop(1, 'rgba(255,255,255,0)');
  g.fillStyle = grad;
  g.fillRect(0, 0, 128, 128);
  return tex(c, false);
}
