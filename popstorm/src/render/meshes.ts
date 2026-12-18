// Geometry and material builders. Everything is low-poly and built in code.
import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { Rng } from '../core/math';
import { FACE_ROWS } from './textures';

// ---------- helpers ----------
export function colored(geo: THREE.BufferGeometry, color: number): THREE.BufferGeometry {
  const g = geo.index ? geo.toNonIndexed() : geo;
  const n = g.attributes.position.count;
  const c = new THREE.Color(color);
  const arr = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) {
    arr[i * 3] = c.r;
    arr[i * 3 + 1] = c.g;
    arr[i * 3 + 2] = c.b;
  }
  g.setAttribute('color', new THREE.BufferAttribute(arr, 3));
  if (!g.attributes.uv) g.setAttribute('uv', new THREE.BufferAttribute(new Float32Array(n * 2), 2));
  return g;
}

export function merge(list: THREE.BufferGeometry[]): THREE.BufferGeometry {
  const fixed = list.map((g) => {
    const ng = g.index ? g.toNonIndexed() : g;
    if (!ng.attributes.uv) ng.setAttribute('uv', new THREE.BufferAttribute(new Float32Array(ng.attributes.position.count * 2), 2));
    if (!ng.attributes.color) colored(ng, 0xffffff);
    for (const k of Object.keys(ng.attributes)) if (k !== 'position' && k !== 'normal' && k !== 'uv' && k !== 'color') ng.deleteAttribute(k);
    return ng;
  });
  const m = mergeGeometries(fixed, false);
  if (!m) throw new Error('merge failed');
  m.computeBoundingSphere();
  return m;
}

function T(g: THREE.BufferGeometry, x: number, y: number, z: number, rx = 0, ry = 0, rz = 0, sx = 1, sy = sx, sz = sx): THREE.BufferGeometry {
  const m = new THREE.Matrix4().compose(new THREE.Vector3(x, y, z), new THREE.Quaternion().setFromEuler(new THREE.Euler(rx, ry, rz)), new THREE.Vector3(sx, sy, sz));
  g.applyMatrix4(m);
  return g;
}

// ---------- balloons ----------
/** Classic balloon: a lathe from the knot (v = 0) to the top (v = 1). Face at u = 0.5 toward +Z. */
export function balloonGeometry(stretch = 1, radial = 22, rings = 14): THREE.BufferGeometry {
  const pts: THREE.Vector2[] = [];
  for (let j = 0; j <= rings; j++) {
    const t = j / rings;
    const a = t * Math.PI;
    const y = -Math.cos(a) * 1.1 * stretch;
    let r = Math.sin(a) * (0.8 + 0.2 * Math.min(1, t / 0.55));
    if (j === 0) r = 0.05;
    if (j === rings) r = 0.0;
    pts.push(new THREE.Vector2(r, y));
  }
  const lathe = new THREE.LatheGeometry(pts, radial, Math.PI, Math.PI * 2);
  const knot = T(new THREE.CylinderGeometry(0.05, 0.13, 0.2, 8), 0, -1.1 * stretch - 0.08, 0);
  const uv = knot.attributes.uv as THREE.BufferAttribute;
  for (let i = 0; i < uv.count; i++) uv.setXY(i, 0.02, 0.01);
  const g = merge([lathe, knot]);
  g.deleteAttribute('color');
  return g;
}

/** Long twisted "sausage" balloon for Zippers. */
export function zipperGeometry(): THREE.BufferGeometry {
  const pts: THREE.Vector2[] = [];
  const rings = 18;
  for (let j = 0; j <= rings; j++) {
    const t = j / rings;
    const a = t * Math.PI;
    const y = -Math.cos(a) * 1.55;
    let r = Math.pow(Math.sin(a), 0.45) * 0.56;
    if (j === 0) r = 0.05;
    if (j === rings) r = 0;
    pts.push(new THREE.Vector2(r, y));
  }
  const lathe = new THREE.LatheGeometry(pts, 18, Math.PI, Math.PI * 2);
  // twist
  const p = lathe.attributes.position as THREE.BufferAttribute;
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i);
    const y = p.getY(i);
    const z = p.getZ(i);
    const pinch = 1 - 0.18 * Math.max(0, Math.cos(y * 4.2));
    p.setXYZ(i, x * pinch, y, z * pinch);
  }
  lathe.computeVertexNormals();
  const knot = T(new THREE.CylinderGeometry(0.05, 0.12, 0.2, 8), 0, -1.63, 0);
  const uv = knot.attributes.uv as THREE.BufferAttribute;
  for (let i = 0; i < uv.count; i++) uv.setXY(i, 0.02, 0.01);
  const g = merge([lathe, knot]);
  g.deleteAttribute('color');
  return g;
}

/** A unit string along +Z (scaled to length per instance). */
export function stringGeometry(): THREE.BufferGeometry {
  const g = new THREE.BoxGeometry(0.035, 0.035, 1, 1, 1, 1);
  g.translate(0, 0, 0.5);
  return g;
}

export interface BalloonMatOpts {
  instanced: boolean;
  transparent?: boolean;
  opacity?: number;
  face?: boolean;
  rim?: number;
}

/** Glossy latex: Phong plus a fresnel rim, with painted faces from the atlas. */
export function balloonMaterial(atlas: THREE.Texture | null, o: BalloonMatOpts): THREE.MeshPhongMaterial {
  const m = new THREE.MeshPhongMaterial({
    color: 0xffffff,
    specular: 0x666666,
    shininess: 70,
    map: o.face !== false ? atlas : null,
    transparent: !!o.transparent,
    opacity: o.opacity ?? 1,
    depthWrite: !o.transparent,
  });
  const rim = o.rim ?? 0.55;
  const uniforms = { uFace: { value: 0 } };
  (m as any).userData.uniforms = uniforms;
  m.onBeforeCompile = (sh) => {
    sh.uniforms.uFace = uniforms.uFace;
    if (o.instanced) sh.vertexShader = 'attribute float aFace;\n' + sh.vertexShader;
    else sh.vertexShader = 'uniform float uFace;\n' + sh.vertexShader;
    sh.vertexShader = sh.vertexShader.replace(
      '#include <uv_vertex>',
      `#include <uv_vertex>
#ifdef USE_MAP
      vMapUv.y = (vMapUv.y + ${o.instanced ? 'aFace' : 'uFace'}) / ${FACE_ROWS.toFixed(1)};
#endif`,
    );
    sh.fragmentShader = sh.fragmentShader.replace('#include <map_fragment>', '');
    sh.fragmentShader = sh.fragmentShader.replace(
      '#include <color_fragment>',
      `#include <color_fragment>
#ifdef USE_MAP
      vec4 faceTex = texture2D( map, vMapUv );
      diffuseColor.rgb = mix( diffuseColor.rgb, faceTex.rgb, faceTex.a );
#endif`,
    );
    sh.fragmentShader = sh.fragmentShader.replace(
      '#include <opaque_fragment>',
      `float rimF = 1.0 - max( dot( normalize( vViewPosition ), normal ), 0.0 );
      outgoingLight += vec3( 1.0 ) * pow( rimF, 3.0 ) * ${rim.toFixed(2)};
#include <opaque_fragment>`,
    );
  };
  m.customProgramCacheKey = () => `balloon-${o.instanced}-${o.face !== false}-${rim}`;
  return m;
}

// ---------- characters ----------
export function duckGeometry(): THREE.BufferGeometry {
  const yellow = 0xffd93b;
  const parts = [
    colored(T(new THREE.SphereGeometry(1, 18, 14), 0, 0, 0, 0, 0, 0, 1.05, 0.82, 1.15), yellow),
    colored(T(new THREE.SphereGeometry(0.62, 16, 12), 0, 0.78, 0.45), yellow),
    colored(T(new THREE.SphereGeometry(0.3, 12, 8), 0, 0.68, 1.02, 0, 0, 0, 1.1, 0.45, 0.9), 0xff8a1f),
    colored(T(new THREE.SphereGeometry(0.12, 8, 6), -0.26, 0.95, 0.92), 0x1c1830),
    colored(T(new THREE.SphereGeometry(0.12, 8, 6), 0.26, 0.95, 0.92), 0x1c1830),
    colored(T(new THREE.SphereGeometry(0.045, 6, 4), -0.23, 1.0, 1.02), 0xffffff),
    colored(T(new THREE.SphereGeometry(0.045, 6, 4), 0.29, 1.0, 1.02), 0xffffff),
    colored(T(new THREE.ConeGeometry(0.32, 0.55, 10), 0, 0.35, -1.05, -2.2, 0, 0), yellow),
    colored(T(new THREE.SphereGeometry(0.42, 12, 8), -0.9, 0.12, -0.05, 0, 0, 0, 0.35, 0.6, 0.85), 0xffc61f),
    colored(T(new THREE.SphereGeometry(0.42, 12, 8), 0.9, 0.12, -0.05, 0, 0, 0, 0.35, 0.6, 0.85), 0xffc61f),
    colored(T(new THREE.CylinderGeometry(0.04, 0.12, 0.2, 8), 0, -0.88, 0), yellow),
  ];
  return merge(parts);
}

export function crownGeometry(): THREE.BufferGeometry {
  const gold = 0xffcf3a;
  const parts = [colored(new THREE.CylinderGeometry(0.62, 0.55, 0.32, 14, 1, true), gold)];
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2;
    parts.push(colored(T(new THREE.ConeGeometry(0.13, 0.4, 6), Math.sin(a) * 0.6, 0.32, Math.cos(a) * 0.6), gold));
    parts.push(colored(T(new THREE.SphereGeometry(0.07, 6, 4), Math.sin(a) * 0.6, 0.55, Math.cos(a) * 0.6), i % 2 ? 0xff4d6d : 0x4cc9f0));
  }
  return merge(parts);
}

/** Balloon-animal dog for Balloon Pups (white, tinted per instance). */
export function pupGeometry(): THREE.BufferGeometry {
  const w = 0xffffff;
  const cap = (r: number, l: number) => new THREE.CapsuleGeometry(r, l, 4, 10);
  const parts = [
    colored(T(cap(0.34, 0.9), 0, 0, 0, Math.PI / 2, 0, 0), w), // body along z
    colored(T(cap(0.3, 0.35), 0, 0.45, 0.62, 0.5, 0, 0), w), // neck
    colored(T(new THREE.SphereGeometry(0.4, 14, 10), 0, 0.78, 0.82), w), // head
    colored(T(cap(0.17, 0.3), 0, 0.68, 1.22, Math.PI / 2, 0, 0), w), // snout
    colored(T(new THREE.SphereGeometry(0.09, 8, 6), 0, 0.72, 1.48), 0x1c1830), // nose
    colored(T(cap(0.15, 0.5), -0.33, 1.02, 0.7, 0.3, 0, 0.6), w), // ears
    colored(T(cap(0.15, 0.5), 0.33, 1.02, 0.7, 0.3, 0, -0.6), w),
    colored(T(new THREE.SphereGeometry(0.075, 8, 6), -0.17, 0.9, 1.15), 0x1c1830), // eyes
    colored(T(new THREE.SphereGeometry(0.075, 8, 6), 0.17, 0.9, 1.15), 0x1c1830),
    colored(T(cap(0.14, 0.5), -0.25, -0.45, 0.45), w), // legs
    colored(T(cap(0.14, 0.5), 0.25, -0.45, 0.45), w),
    colored(T(cap(0.14, 0.5), -0.25, -0.45, -0.45), w),
    colored(T(cap(0.14, 0.5), 0.25, -0.45, -0.45), w),
    colored(T(cap(0.12, 0.45), 0, 0.35, -0.85, -0.8, 0, 0), w), // tail
  ];
  return merge(parts);
}

export function sheepGeometry(): THREE.BufferGeometry {
  const rng = new Rng(7);
  const parts: THREE.BufferGeometry[] = [];
  for (let i = 0; i < 9; i++) {
    const a = (i / 9) * Math.PI * 2;
    parts.push(colored(T(new THREE.IcosahedronGeometry(0.42 + rng.range(0, 0.1), 1), Math.cos(a) * 0.38, 0.1 + rng.range(-0.08, 0.12), Math.sin(a) * 0.5), 0xfbfbf5));
  }
  parts.push(colored(T(new THREE.IcosahedronGeometry(0.55, 1), 0, 0.3, 0), 0xffffff));
  parts.push(colored(T(new THREE.SphereGeometry(0.3, 12, 10), 0, 0.25, 0.82, 0, 0, 0, 0.85, 1, 1.1), 0x2b2433));
  parts.push(colored(T(new THREE.SphereGeometry(0.06, 6, 4), -0.13, 0.36, 1.08), 0xffffff));
  parts.push(colored(T(new THREE.SphereGeometry(0.06, 6, 4), 0.13, 0.36, 1.08), 0xffffff));
  parts.push(colored(T(new THREE.SphereGeometry(0.13, 8, 6), -0.3, 0.42, 0.72, 0, 0, 0, 1.4, 0.6, 0.8), 0x2b2433));
  parts.push(colored(T(new THREE.SphereGeometry(0.13, 8, 6), 0.3, 0.42, 0.72, 0, 0, 0, 1.4, 0.6, 0.8), 0x2b2433));
  for (const [x, z] of [
    [-0.28, 0.32],
    [0.28, 0.32],
    [-0.28, -0.32],
    [0.28, -0.32],
  ]) {
    parts.push(colored(T(new THREE.CylinderGeometry(0.07, 0.07, 0.5, 6), x, -0.42, z), 0x2b2433));
  }
  return merge(parts);
}

export function barnGeometry(): THREE.BufferGeometry {
  const red = 0xd8433f;
  const parts = [
    colored(T(new THREE.BoxGeometry(2.4, 1.6, 2.0), 0, 0, 0), red),
    colored(T(new THREE.CylinderGeometry(1.55, 1.55, 2.1, 3, 1), 0, 1.1, 0, Math.PI / 2, 0, Math.PI / 2, 1, 1, 0.55), 0x7a2b2b),
    colored(T(new THREE.BoxGeometry(0.9, 1.1, 0.06), 0, -0.25, 1.02), 0xf7efe6),
    colored(T(new THREE.BoxGeometry(0.8, 0.08, 0.08), 0, -0.25, 1.06, 0, 0, 0.9), 0xf7efe6),
    colored(T(new THREE.BoxGeometry(0.8, 0.08, 0.08), 0, -0.25, 1.06, 0, 0, -0.9), 0xf7efe6),
    colored(T(new THREE.BoxGeometry(0.5, 0.4, 0.06), 0, 0.85, 1.02), 0xf7efe6),
    colored(T(new THREE.BoxGeometry(0.35, 0.28, 0.08), 0, 0.85, 1.04), 0xffd23f),
  ];
  return merge(parts);
}

export function parachuteGeometry(): THREE.BufferGeometry {
  const parts: THREE.BufferGeometry[] = [];
  const n = 8;
  for (let i = 0; i < n; i++) {
    const g = new THREE.SphereGeometry(1, 4, 6, (i / n) * Math.PI * 2, (Math.PI * 2) / n, 0, Math.PI / 2);
    parts.push(colored(g, i % 2 ? 0xffffff : 0xff4d6d));
  }
  for (let i = 0; i < 4; i++) {
    const a = (i / 4) * Math.PI * 2 + 0.4;
    const top = new THREE.Vector3(Math.cos(a) * 0.95, 0.05, Math.sin(a) * 0.95);
    const bot = new THREE.Vector3(0, -1.3, 0);
    const len = top.distanceTo(bot);
    const line = new THREE.CylinderGeometry(0.02, 0.02, len, 3);
    line.translate(0, -len / 2, 0);
    const q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, -1, 0), bot.clone().sub(top).normalize());
    line.applyQuaternion(q);
    line.translate(top.x, top.y, top.z);
    parts.push(colored(line, 0x444444));
  }
  return merge(parts);
}

export function giftBoxGeometry(): THREE.BufferGeometry {
  const parts = [
    colored(new THREE.BoxGeometry(0.7, 0.6, 0.7), 0x5ad1ff),
    colored(new THREE.BoxGeometry(0.74, 0.64, 0.16), 0xffe066),
    colored(new THREE.BoxGeometry(0.16, 0.64, 0.74), 0xffe066),
    colored(T(new THREE.TorusGeometry(0.13, 0.05, 6, 10), -0.12, 0.38, 0, 0, 0, 0.5), 0xffe066),
    colored(T(new THREE.TorusGeometry(0.13, 0.05, 6, 10), 0.12, 0.38, 0, 0, 0, -0.5), 0xffe066),
  ];
  return merge(parts);
}

// ---------- projectiles ----------
/** Quill pointing toward -Z. */
export function quillGeometry(): THREE.BufferGeometry {
  const parts = [
    colored(T(new THREE.ConeGeometry(0.075, 0.32, 6), 0, 0, -0.46, -Math.PI / 2, 0, 0), 0x3a2418),
    colored(T(new THREE.CylinderGeometry(0.06, 0.05, 0.6, 6), 0, 0, 0, Math.PI / 2, 0, 0), 0xfff1d6),
    colored(T(new THREE.ConeGeometry(0.11, 0.2, 4), 0, 0, 0.36, -Math.PI / 2, 0, 0), 0xffffff),
  ];
  return merge(parts);
}

export function missileGeometry(): THREE.BufferGeometry {
  const parts = [
    colored(T(new THREE.CapsuleGeometry(0.13, 0.5, 3, 8), 0, 0, 0, Math.PI / 2, 0, 0), 0xff7a3d),
    colored(T(new THREE.ConeGeometry(0.13, 0.22, 8), 0, 0, -0.42, -Math.PI / 2, 0, 0), 0xffffff),
    colored(T(new THREE.BoxGeometry(0.5, 0.04, 0.16), 0, 0, 0.26), 0xffd23f),
    colored(T(new THREE.BoxGeometry(0.04, 0.5, 0.16), 0, 0, 0.26), 0xffd23f),
  ];
  return merge(parts);
}

// ---------- hero ----------
export interface HeroModel {
  root: THREE.Group;
  body: THREE.Group; // tilts and aims
  blaster: THREE.Group;
  flames: THREE.Mesh[];
  bubble: THREE.Mesh;
  pods: { left: THREE.Group; right: THREE.Group };
  backpack: THREE.Group;
  outlineMat: THREE.MeshBasicMaterial;
  toonMat: THREE.MeshToonMaterial;
}

export function buildHero(ramp: THREE.Texture, glow: THREE.Texture): HeroModel {
  const toon = new THREE.MeshToonMaterial({ color: 0xffffff, vertexColors: true, gradientMap: ramp });
  const outlineMat = new THREE.MeshBasicMaterial({ color: 0x241626, side: THREE.BackSide });
  const root = new THREE.Group();
  const body = new THREE.Group();
  root.add(body);
  const brown = 0x9a6440;
  const cream = 0xf2d2a9;
  // body + face (facing -Z)
  const bodyGeo = merge([
    colored(T(new THREE.SphereGeometry(0.72, 20, 16), 0, 0, 0, 0, 0, 0, 1, 0.92, 1.08), brown),
    colored(T(new THREE.SphereGeometry(0.5, 16, 12), 0, 0.05, -0.42, 0, 0, 0, 1, 0.95, 0.8), cream),
    colored(T(new THREE.SphereGeometry(0.11, 10, 8), 0, 0.06, -0.86), 0x2a1a22),
    colored(T(new THREE.SphereGeometry(0.09, 8, 6), -0.2, 0.25, -0.74), 0x1c1830),
    colored(T(new THREE.SphereGeometry(0.09, 8, 6), 0.2, 0.25, -0.74), 0x1c1830),
    colored(T(new THREE.SphereGeometry(0.035, 6, 4), -0.17, 0.29, -0.82), 0xffffff),
    colored(T(new THREE.SphereGeometry(0.035, 6, 4), 0.23, 0.29, -0.82), 0xffffff),
    colored(T(new THREE.SphereGeometry(0.16, 10, 8), -0.42, 0.5, -0.2), brown),
    colored(T(new THREE.SphereGeometry(0.16, 10, 8), 0.42, 0.5, -0.2), brown),
    colored(T(new THREE.SphereGeometry(0.09, 8, 6), -0.42, 0.52, -0.3), 0xffb3b3),
    colored(T(new THREE.SphereGeometry(0.09, 8, 6), 0.42, 0.52, -0.3), 0xffb3b3),
    // feet
    colored(T(new THREE.SphereGeometry(0.2, 10, 8), -0.3, -0.62, -0.18, 0, 0, 0, 1, 0.6, 1.3), 0x6e452c),
    colored(T(new THREE.SphereGeometry(0.2, 10, 8), 0.3, -0.62, -0.18, 0, 0, 0, 1, 0.6, 1.3), 0x6e452c),
  ]);
  // quills on the back
  const rng = new Rng(3);
  const quillParts: THREE.BufferGeometry[] = [];
  const up = new THREE.Vector3(0, 1, 0);
  for (let i = 0; i < 46; i++) {
    // directions spread over the back hemisphere (+Z and up)
    const u = rng.next();
    const v = rng.next();
    const theta = u * Math.PI * 1.15 - Math.PI * 0.575; // around
    const phi = 0.15 + v * 1.25; // from the top
    const dir = new THREE.Vector3(Math.sin(theta) * Math.sin(phi), Math.cos(phi), Math.cos(theta) * Math.sin(phi) + 0.35).normalize();
    if (dir.z < -0.1) continue;
    const len = 0.55 + rng.next() * 0.3;
    const q = new THREE.Quaternion().setFromUnitVectors(up, dir);
    const base = dir.clone().multiplyScalar(0.55);
    const shaft = new THREE.ConeGeometry(0.075, len, 5);
    shaft.translate(0, len / 2, 0);
    const tip = new THREE.ConeGeometry(0.04, len * 0.35, 5);
    tip.translate(0, len * 0.86, 0);
    const shaftC = colored(shaft, 0xfbe7c6);
    const tipC = colored(tip, 0x3a2418);
    for (const g of [shaftC, tipC]) {
      g.applyQuaternion(q);
      g.translate(base.x, base.y, base.z);
      quillParts.push(g);
    }
  }
  const quillGeo = merge(quillParts);
  const bodyMesh = new THREE.Mesh(bodyGeo, toon);
  const quillMesh = new THREE.Mesh(quillGeo, toon);
  const outline1 = new THREE.Mesh(bodyGeo, outlineMat);
  outline1.scale.setScalar(1.07);
  const outline2 = new THREE.Mesh(quillGeo, outlineMat);
  outline2.scale.setScalar(1.05);
  body.add(bodyMesh, quillMesh, outline1, outline2);

  // jetpack
  const pack = merge([
    colored(T(new THREE.CapsuleGeometry(0.16, 0.45, 4, 10), -0.24, -0.05, 0.62), 0xff5a5f),
    colored(T(new THREE.CapsuleGeometry(0.16, 0.45, 4, 10), 0.24, -0.05, 0.62), 0xff5a5f),
    colored(T(new THREE.BoxGeometry(0.5, 0.28, 0.12), 0, 0.05, 0.55), 0xf7efe6),
    colored(T(new THREE.CylinderGeometry(0.13, 0.17, 0.14, 10), -0.24, -0.42, 0.62), 0x4d4d5c),
    colored(T(new THREE.CylinderGeometry(0.13, 0.17, 0.14, 10), 0.24, -0.42, 0.62), 0x4d4d5c),
  ]);
  const packMesh = new THREE.Mesh(pack, toon);
  const packOutline = new THREE.Mesh(pack, outlineMat);
  packOutline.scale.setScalar(1.06);
  body.add(packMesh, packOutline);
  const flameMat = new THREE.MeshBasicMaterial({ color: 0xffb347, transparent: true, opacity: 0.9, blending: THREE.AdditiveBlending, depthWrite: false });
  const flames: THREE.Mesh[] = [];
  for (const x of [-0.24, 0.24]) {
    const f = new THREE.Mesh(T(new THREE.ConeGeometry(0.13, 0.6, 8), 0, -0.3, 0, Math.PI, 0, 0), flameMat);
    f.position.set(x, -0.5, 0.62);
    body.add(f);
    flames.push(f);
  }

  // blaster held in front
  const blaster = new THREE.Group();
  const bl = merge([
    colored(T(new THREE.CylinderGeometry(0.11, 0.13, 0.75, 10), 0, 0, -0.3, Math.PI / 2, 0, 0), 0x5b8cff),
    colored(T(new THREE.CylinderGeometry(0.15, 0.15, 0.12, 10), 0, 0, -0.68, Math.PI / 2, 0, 0), 0xffd23f),
    colored(T(new THREE.BoxGeometry(0.16, 0.24, 0.22), 0, -0.14, 0.02), 0x3d5bd6),
    colored(T(new THREE.SphereGeometry(0.13, 8, 6), -0.16, -0.05, 0.05), cream),
    colored(T(new THREE.SphereGeometry(0.13, 8, 6), 0.16, -0.05, 0.05), cream),
  ]);
  const blMesh = new THREE.Mesh(bl, toon);
  const blOutline = new THREE.Mesh(bl, outlineMat);
  blOutline.scale.setScalar(1.08);
  blaster.add(blMesh, blOutline);
  blaster.position.set(0, -0.1, -0.55);
  root.add(blaster);

  // wing pods (hidden until equipped)
  const podGeo = (color: number, tip: number) =>
    merge([
      colored(T(new THREE.CapsuleGeometry(0.17, 0.5, 4, 10), 0, 0, 0, Math.PI / 2, 0, 0), color),
      colored(T(new THREE.CylinderGeometry(0.06, 0.08, 0.35, 8), 0, 0, -0.5, Math.PI / 2, 0, 0), tip),
      colored(T(new THREE.BoxGeometry(0.5, 0.05, 0.25), 0, 0, 0.12), 0xffffff),
    ]);
  const makePod = () => {
    const g = new THREE.Group();
    const needle = new THREE.Mesh(podGeo(0x4cc9f0, 0x26334d), toon);
    needle.name = 'needle';
    const frost = new THREE.Mesh(podGeo(0xdff6ff, 0x7fdcff), toon);
    frost.name = 'frost';
    const o1 = new THREE.Mesh(needle.geometry, outlineMat);
    o1.scale.setScalar(1.08);
    o1.name = 'needle-o';
    const o2 = new THREE.Mesh(frost.geometry, outlineMat);
    o2.scale.setScalar(1.08);
    o2.name = 'frost-o';
    g.add(needle, frost, o1, o2);
    g.visible = false;
    return g;
  };
  const left = makePod();
  left.position.set(-0.95, 0, 0.15);
  const right = makePod();
  right.position.set(0.95, 0, 0.15);
  root.add(left, right);

  // missile backpack
  const backpack = new THREE.Group();
  const bp = merge([
    colored(T(new THREE.BoxGeometry(0.9, 0.36, 0.42), 0, 0.42, 0.55), 0x5a6b7d),
    colored(T(new THREE.ConeGeometry(0.09, 0.2, 8), -0.28, 0.66, 0.55), 0xff7a3d),
    colored(T(new THREE.ConeGeometry(0.09, 0.2, 8), 0, 0.66, 0.55), 0xff7a3d),
    colored(T(new THREE.ConeGeometry(0.09, 0.2, 8), 0.28, 0.66, 0.55), 0xff7a3d),
  ]);
  backpack.add(new THREE.Mesh(bp, toon));
  const bpo = new THREE.Mesh(bp, outlineMat);
  bpo.scale.setScalar(1.06);
  backpack.add(bpo);
  backpack.visible = false;
  body.add(backpack);

  // bubble shield
  const bubble = new THREE.Mesh(
    new THREE.SphereGeometry(1.25, 24, 16),
    new THREE.MeshPhongMaterial({ color: 0x8fe9ff, transparent: true, opacity: 0.25, shininess: 120, specular: 0xffffff, depthWrite: false }),
  );
  bubble.visible = false;
  root.add(bubble);

  // soft glow under the hero
  const glowMesh = new THREE.Mesh(
    new THREE.PlaneGeometry(2.6, 2.6),
    new THREE.MeshBasicMaterial({ map: glow, color: 0xfff1c4, transparent: true, opacity: 0.35, depthWrite: false, blending: THREE.AdditiveBlending }),
  );
  glowMesh.rotation.x = -Math.PI / 2;
  glowMesh.position.y = -0.7;
  root.add(glowMesh);

  return { root, body, blaster, flames, bubble, pods: { left, right }, backpack, outlineMat, toonMat: toon };
}

// ---------- scenery ----------
export function cloudGeometry(seed: number): THREE.BufferGeometry {
  const rng = new Rng(seed);
  const parts: THREE.BufferGeometry[] = [];
  const n = 5 + rng.int(0, 3);
  for (let i = 0; i < n; i++) {
    const r = rng.range(0.7, 1.3);
    parts.push(colored(T(new THREE.IcosahedronGeometry(r, 1), rng.range(-1.6, 1.6), rng.range(-0.2, 0.5), rng.range(-0.8, 0.8), 0, 0, 0, 1, 0.75, 1), 0xffffff));
  }
  return merge(parts);
}

export interface IslandModel {
  group: THREE.Group;
  blades: THREE.Object3D[];
  radius: number;
}

/** A floating island: jagged rock underneath, grassy top, and props. */
export function buildIsland(seed: number, mat: THREE.Material, palette: IslandPalette): IslandModel {
  const rng = new Rng(seed);
  const parts: THREE.BufferGeometry[] = [];
  const R = rng.range(4.5, 8);
  // rock: an upside-down cone with noise
  const rock = new THREE.ConeGeometry(R, R * rng.range(1.2, 1.8), 10, 4);
  rock.rotateX(Math.PI);
  rock.translate(0, -R * 0.75, 0);
  const p = rock.attributes.position as THREE.BufferAttribute;
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i);
    const y = p.getY(i);
    const z = p.getZ(i);
    const k = 1 + Math.sin(x * 1.7 + seed) * 0.12 + Math.cos(z * 1.3 + y) * 0.1;
    p.setXYZ(i, x * k, y, z * k);
  }
  rock.computeVertexNormals();
  parts.push(colored(rock, palette.rock));
  parts.push(colored(T(new THREE.CylinderGeometry(R * 1.02, R * 0.96, 0.7, 12), 0, -0.25, 0), palette.dirt));
  parts.push(colored(T(new THREE.SphereGeometry(R, 14, 6, 0, Math.PI * 2, 0, 0.45), 0, -R * Math.cos(0.45) + 0.15, 0), palette.grass));
  const top = 0.15 + R * (1 - Math.cos(0.45)) * 0.6;
  // props
  const blades: THREE.Object3D[] = [];
  const group = new THREE.Group();
  const nTrees = rng.int(2, 6);
  for (let i = 0; i < nTrees; i++) {
    const a = rng.range(0, Math.PI * 2);
    const d = rng.range(0.3, 0.8) * R;
    const x = Math.cos(a) * d;
    const z = Math.sin(a) * d;
    const h = rng.range(1.2, 2.2);
    parts.push(colored(T(new THREE.CylinderGeometry(0.15, 0.22, h, 6), x, top + h / 2, z), 0x7a5232));
    if (rng.chance(0.5)) {
      parts.push(colored(T(new THREE.ConeGeometry(0.9, 2.0, 7), x, top + h + 0.7, z), palette.tree));
      parts.push(colored(T(new THREE.ConeGeometry(0.7, 1.5, 7), x, top + h + 1.5, z), palette.tree2));
    } else {
      parts.push(colored(T(new THREE.IcosahedronGeometry(0.95, 1), x, top + h + 0.5, z), palette.tree2));
      if (palette.fruit && rng.chance(0.7)) {
        for (let k = 0; k < 4; k++) {
          const fa = rng.range(0, Math.PI * 2);
          parts.push(colored(T(new THREE.SphereGeometry(0.14, 6, 4), x + Math.cos(fa) * 0.8, top + h + 0.4 + rng.range(-0.3, 0.4), z + Math.sin(fa) * 0.8), palette.fruit));
        }
      }
    }
  }
  const kind = rng.int(0, 3);
  if (kind === 0 || kind === 3) {
    // windmill
    const x = rng.range(-0.3, 0.3) * R;
    const z = rng.range(-0.3, 0.3) * R;
    parts.push(colored(T(new THREE.CylinderGeometry(0.55, 0.85, 3.2, 8), x, top + 1.6, z), 0xf3eadb));
    parts.push(colored(T(new THREE.ConeGeometry(0.75, 1.0, 8), x, top + 3.7, z), 0xb5483f));
    const bladeGeo = merge([
      colored(new THREE.BoxGeometry(0.35, 2.6, 0.06), 0xfdf6e3),
      colored(new THREE.BoxGeometry(2.6, 0.35, 0.06), 0xfdf6e3),
      colored(T(new THREE.CylinderGeometry(0.16, 0.16, 0.2, 8), 0, 0, 0, Math.PI / 2, 0, 0), 0x6b4b3a),
    ]);
    const bladesMesh = new THREE.Mesh(bladeGeo, mat);
    bladesMesh.position.set(x, top + 3.0, z + 0.72);
    group.add(bladesMesh);
    blades.push(bladesMesh);
  }
  if (kind === 1 || kind === 3) {
    // a little house
    const x = rng.range(-0.4, 0.4) * R;
    const z = rng.range(-0.4, 0.4) * R;
    parts.push(colored(T(new THREE.BoxGeometry(1.6, 1.1, 1.3), x, top + 0.55, z), 0xfff3e0));
    parts.push(colored(T(new THREE.CylinderGeometry(1.1, 1.1, 1.5, 3), x, top + 1.45, z, Math.PI / 2, 0, Math.PI / 2, 1, 1, 0.55), palette.roof));
    parts.push(colored(T(new THREE.BoxGeometry(0.35, 0.6, 0.05), x, top + 0.3, z + 0.66), 0x7a5232));
  }
  if (kind === 2) {
    // sheep in a field with a fence
    const sheep = sheepGeometry();
    for (let k = 0; k < 3; k++) {
      const a = rng.range(0, Math.PI * 2);
      const d = rng.range(0.2, 0.6) * R;
      const sg = sheep.clone();
      T(sg, Math.cos(a) * d, top + 0.45, Math.sin(a) * d, 0, rng.range(0, 6), 0, 0.8);
      parts.push(sg);
    }
    for (let k = 0; k < 8; k++) {
      const a = (k / 8) * Math.PI * 2;
      parts.push(colored(T(new THREE.BoxGeometry(0.12, 0.6, 0.12), Math.cos(a) * R * 0.85, top + 0.2, Math.sin(a) * R * 0.85), 0xc89b6d));
    }
  }
  // flowers
  for (let k = 0; k < 10; k++) {
    const a = rng.range(0, Math.PI * 2);
    const d = rng.range(0.2, 0.9) * R;
    parts.push(colored(T(new THREE.SphereGeometry(0.12, 5, 3), Math.cos(a) * d, top + 0.05, Math.sin(a) * d), rng.pick(palette.flowers)));
  }
  const mesh = new THREE.Mesh(merge(parts), mat);
  group.add(mesh);
  return { group, blades, radius: R };
}

export interface IslandPalette {
  rock: number;
  dirt: number;
  grass: number;
  tree: number;
  tree2: number;
  roof: number;
  fruit?: number;
  flowers: number[];
}
