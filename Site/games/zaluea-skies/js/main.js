// Zaluea Skies: game bootstrap, state machine and main loop.
import * as THREE from '../lib/three.module.min.js';
import { G, makeNoiseTexture, makeWaterTexture, makePuffTexture } from './shaders.js';
import { Sky, TIME_PRESETS } from './sky.js';
import { Terrain } from './terrain.js';
import { Water } from './water.js';
import { Clouds } from './clouds.js';
import { Trees } from './trees.js';
import { Glider } from './glider.js';
import { CameraDirector, CAM_MODES } from './camera.js';
import { Gates } from './gates.js';
import { Effects } from './effects.js';
import { Post } from './post.js';
import { Sound } from './audio.js';
import { Input } from './input.js';
import * as W from './world.js';
import { clamp, lerp, smoothstep } from './noise.js';

const $ = (id) => document.getElementById(id);
const STORE = 'zaluea-skies-v1';
const params = new URLSearchParams(location.search);

const QUALITY = {
  low: { dpr: 1, scale: 0.85, samples: 2, levels: 4, shafts: false, lodK: 1.25, minSize: 256, viewDist: 12500, treeRadius: 850, treeDensity: 0.55, cloudRadius: 5600, cloudDensity: 0.7 },
  medium: { dpr: 1.5, scale: 0.85, samples: 4, levels: 5, shafts: true, lodK: 1.45, minSize: 128, viewDist: 14000, treeRadius: 1250, treeDensity: 0.8, cloudRadius: 6600, cloudDensity: 0.85 },
  high: { dpr: 2, scale: 1, samples: 4, levels: 5, shafts: true, lodK: 1.75, minSize: 128, viewDist: 15000, treeRadius: 1700, treeDensity: 1, cloudRadius: 7600, cloudDensity: 1 },
};

const DEFAULTS = { quality: 'auto', controls: 'touch', invert: false, time: 'golden', camera: 'chase', music: 'on', sfx: 'on', vario: 'on' };

const OPTS = [
  { key: 'quality', label: 'Graphics', values: [['auto', 'Auto'], ['low', 'Low'], ['medium', 'Medium'], ['high', 'High']] },
  { key: 'controls', label: 'Steering', values: [['touch', 'Drag'], ['tilt', 'Tilt the phone']] },
  { key: 'invert', label: 'Pitch', values: [[false, 'Drag up to climb'], [true, 'Drag up to dive']] },
  { key: 'time', label: 'Time of day', values: [['golden', 'Golden hour'], ['sunset', 'Sunset'], ['night', 'Night'], ['morning', 'Morning'], ['noon', 'Midday'], ['cycle', 'Day cycle']] },
  { key: 'camera', label: 'Camera', values: [['chase', 'Chase'], ['far', 'Wide'], ['cockpit', 'Tail'], ['cinematic', 'Cinematic']] },
  { key: 'music', label: 'Music', values: [['on', 'On'], ['off', 'Off']] },
  { key: 'sfx', label: 'Sound effects', values: [['on', 'On'], ['off', 'Off']] },
  { key: 'vario', label: 'Variometer beeps', values: [['on', 'On'], ['off', 'Off']] },
];

const CAM_NAMES = { chase: 'Chase camera', far: 'Wide camera', cockpit: 'Tail camera', cinematic: 'Cinematic camera' };

function loadStore() {
  try { return JSON.parse(localStorage.getItem(STORE) || '{}') || {}; } catch (e) { return {}; }
}
function saveStore(o) {
  try { localStorage.setItem(STORE, JSON.stringify(o)); } catch (e) { /* storage unavailable */ }
}
const nextFrame = () => new Promise((r) => requestAnimationFrame(() => r()));
const wait = (ms) => new Promise((r) => setTimeout(r, ms));
const vibrate = (p) => { try { navigator.vibrate && navigator.vibrate(p); } catch (e) { /* not supported */ } };

function autoQuality(renderer) {
  const coarse = matchMedia('(pointer: coarse)').matches || /Android|iPhone|iPad|Mobile/i.test(navigator.userAgent);
  if (!coarse) return 'high';
  let gpu = '';
  try {
    const gl = renderer.getContext();
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    gpu = String(gl.getParameter(ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER) || '');
  } catch (e) { /* unknown GPU */ }
  if (/Adreno[^0-9]*[2-5]\d\d\b|Mali-(T|4|G3|G5)|PowerVR|SGX|VideoCore/i.test(gpu)) return 'low';
  if ((navigator.deviceMemory || 4) <= 2) return 'low';
  return 'medium';
}

function setLoad(f, text) {
  $('lbar').style.width = Math.round(clamp(f, 0.03, 1) * 100) + '%';
  if (text) $('lstat').textContent = text;
}

async function start(hotData) {
  const stored = loadStore();
  const S = { ...DEFAULTS, ...((hotData && hotData.settings) || {}), ...(stored.settings || {}) };
  let best = Math.max(stored.best || 0, (hotData && hotData.best) || 0);
  let tutorialDone = !!stored.tutorialDone;
  const persist = () => saveStore({ settings: S, best, tutorialDone });
  if (window.claude && window.claude.hot && window.claude.hot.snapshot) {
    window.claude.hot.snapshot(() => ({ settings: S, best }));
  }

  // ------------------------------------------------------------ renderer
  setLoad(0.04, 'Starting the 3D view…');
  await nextFrame();
  const canvas = $('c');
  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({ canvas, antialias: false, alpha: false, depth: true, stencil: false, powerPreference: 'high-performance' });
  } catch (e) {
    $('loading').classList.add('hide');
    $('err').classList.remove('hide');
    return;
  }
  renderer.autoClear = false;
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  const hdr = renderer.extensions.has('EXT_color_buffer_float') || renderer.extensions.has('EXT_color_buffer_half_float');
  G.uOutScale.value = hdr ? 1 : 0.25;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(62, innerWidth / innerHeight, 0.5, 32000);
  scene.add(camera);

  setLoad(0.08, 'Painting textures…');
  await nextFrame();
  G.uNoiseTex.value = makeNoiseTexture();
  G.uWaterTex.value = makeWaterTexture();
  const puff = makePuffTexture();

  const sky = new Sky(scene);
  const terrain = new Terrain(scene, QUALITY.high);
  const water = new Water(scene);
  const clouds = new Clouds(scene, puff);
  const trees = new Trees(scene);
  const glider = new Glider(scene);
  const gates = new Gates(scene);
  const fx = new Effects(scene);
  const director = new CameraDirector(camera);
  const post = new Post(renderer, { hdr });
  const sound = new Sound();
  const input = new Input($('surface'), $('stick'), $('knob'));

  // ------------------------------------------------------------ quality / sizing
  let Q = QUALITY.high;
  let qName = 'high';
  let renderScale = 1;
  const dynamicRes = !params.has('nodyn');
  function sizeTargets() {
    const w = innerWidth, h = innerHeight;
    const dpr = Math.min(devicePixelRatio || 1, Q.dpr);
    renderer.setPixelRatio(dpr);
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    post.setSize(w * dpr * renderScale, h * dpr * renderScale);
    fx.setViewport(h * dpr * renderScale, camera.fov);
  }
  function applyQuality() {
    qName = params.get('quality') || (S.quality === 'auto' ? autoQuality(renderer) : S.quality);
    if (!QUALITY[qName]) qName = 'medium';
    Q = QUALITY[qName];
    terrain.setQuality(Q);
    trees.setQuality(Q);
    clouds.setQuality(Q);
    post.configure({ samples: Q.samples, levels: Q.levels, shafts: Q.shafts });
    renderScale = Q.scale;
    sizeTargets();
  }
  applyQuality();
  addEventListener('resize', () => sizeTargets());
  if (window.visualViewport) visualViewport.addEventListener('resize', () => sizeTargets());

  // ------------------------------------------------------------ time of day
  let hour = TIME_PRESETS[S.time] || TIME_PRESETS.golden;
  function hourTarget() { return S.time === 'cycle' ? null : TIME_PRESETS[S.time]; }
  sky.update(hour);

  // ------------------------------------------------------------ spawn & warm-up
  let spawnSeed = (Date.now() & 0xffff) + 17;
  function spawnPoint() {
    spawnSeed += 7919;
    return W.findSpawn(spawnSeed, sky.sunAzimuth(hour) + (Math.random() - 0.5) * 1.2);
  }
  function placeGlider(sp) {
    glider.reset(new THREE.Vector3(sp.x, sp.alt, sp.z), sp.heading, 40);
    glider.group.visible = true;
    fx.resetTrails();
  }
  placeGlider(spawnPoint());

  async function warm(label0, label1, from, to) {
    let built = 0;
    for (const pending of terrain.warmup(glider.pos)) {
      built++;
      setLoad(lerp(from, to * 0.7 + from * 0.3, Math.min(built / 14, 1)), label0);
      await nextFrame();
      if (!pending) break;
    }
    let k = 0;
    for (const pending of trees.warmup(glider.pos)) {
      k++;
      if (k % 4 === 0) {
        setLoad(lerp(to * 0.7 + from * 0.3, to, Math.min(k / 60, 1)), label1);
        await nextFrame();
      }
      if (!pending) break;
    }
    clouds.update(glider.pos, 1);
  }
  await warm('Raising islands…', 'Growing forests…', 0.12, 0.8);

  setLoad(0.86, 'Lighting the sky…');
  director.setMode('cinematic');
  director.update(0.016, glider);
  await nextFrame();
  try {
    if (renderer.compileAsync) await Promise.race([renderer.compileAsync(scene, camera), wait(4000)]);
    else renderer.compile(scene, camera);
  } catch (e) { /* compile lazily */ }
  setLoad(1, 'Ready');

  // ------------------------------------------------------------ UI helpers
  const ui = {
    hud: $('hud'), title: $('title'), score: $('score'), combo: $('combo'), spd: $('iSpd'), alt: $('iAlt'), altL: $('iAltL'),
    vs: $('iVs'), warn: $('warn'), toasts: $('toasts'), arrow: $('arrow'), arrowD: $('arrowD'), hint: $('hint'),
    tTh: $('tThermal'), tThV: $('tThermalV'), tRidge: $('tRidge'), tLow: $('tLow'), tLowV: $('tLowV'),
  };
  function toast(html, cls = '') {
    const d = document.createElement('div');
    d.className = 'toast ' + cls;
    d.innerHTML = html;
    ui.toasts.appendChild(d);
    while (ui.toasts.children.length > 3) ui.toasts.removeChild(ui.toasts.firstChild);
    setTimeout(() => d.remove(), 2200);
  }
  function showBest() {
    $('best').textContent = best > 0 ? `Best flight ${best.toLocaleString()} points` : 'Drag to steer · rise in thermals · thread the wind gates';
  }
  function setPanel(id, on) { $(id).classList.toggle('hide', !on); }

  // settings panel
  function renderOpts() {
    $('opts').innerHTML = OPTS.map((o) => `<div class="opt"><span>${o.label}</span><div class="seg" data-key="${o.key}">${o.values
      .map(([v, l], i) => `<button data-i="${i}" aria-pressed="${S[o.key] === v}">${l}</button>`).join('')}</div></div>`).join('');
  }
  $('opts').addEventListener('click', async (e) => {
    const b = e.target.closest('button');
    if (!b) return;
    const key = b.parentElement.dataset.key;
    const o = OPTS.find((x) => x.key === key);
    const v = o.values[+b.dataset.i][0];
    S[key] = v;
    $('tiltMsg').textContent = '';
    if (key === 'controls' && v === 'tilt') {
      const ok = await input.enableTilt();
      if (!ok) {
        S.controls = 'touch';
        $('tiltMsg').textContent = 'Tilt steering is not available on this device or page, so drag steering stays on.';
      }
    }
    applySettings(key);
    renderOpts();
    persist();
  });
  function applySettings(changed) {
    input.mode = S.controls;
    input.invert = !!S.invert;
    sound.musicVol = S.music === 'on' ? 0.7 : 0;
    sound.sfxVol = S.sfx === 'on' ? 0.9 : 0;
    sound.varioOn = S.vario === 'on';
    sound.applyVolumes();
    if (changed === 'quality') applyQuality();
    if (changed === 'camera' && state === 'play') director.setMode(S.camera);
    if (changed === 'controls' && S.controls === 'tilt') input.calibrate();
  }
  applySettings();
  let settingsFrom = null;
  function openSettings(from) {
    settingsFrom = from;
    renderOpts();
    $('tiltMsg').textContent = '';
    setPanel('settings', true);
  }
  $('bSet1').onclick = () => { sound.init(); openSettings('title'); };
  $('bSet2').onclick = () => { setPanel('pause', false); openSettings('pause'); };
  $('bDone').onclick = () => {
    setPanel('settings', false);
    if (settingsFrom === 'pause') setPanel('pause', true);
  };
  const fsBtn = $('bFs1');
  if (!document.fullscreenEnabled) fsBtn.classList.add('hide');
  fsBtn.onclick = () => {
    sound.init();
    try {
      if (document.fullscreenElement) document.exitFullscreen();
      else document.documentElement.requestFullscreen().catch(() => {});
    } catch (e) { /* refused */ }
  };

  // ------------------------------------------------------------ game state
  let state = 'title';
  let mode = 'gates';
  let timeScale = 1;
  let run = null;
  let crashT = 0;
  let fade = 1, fadeTarget = 0;
  let flash = 0;
  let hintQueue = [];
  let hintT = 0;
  const thInfo = { thermal: null, dist: 1e9 };
  const thList = [];
  let thTimer = 0;
  let hudTimer = 0;
  let vsSmooth = 0;
  let apT = 0;
  let sunVis = 0;
  const sunUV = new THREE.Vector2();
  const tmp = new THREE.Vector3(), tmp2 = new THREE.Vector3();
  const whiteCol = new THREE.Color();

  function newRun() {
    return { score: 0, combo: 0, bestCombo: 0, gates: 0, perfect: 0, dist: 0, time: 0, maxSpeed: 0, lowAcc: 0, lowTime: 0, thermGain: 0, distAcc: 0 };
  }

  function toTitle() {
    state = 'title';
    gates.stop();
    input.enabled = false;
    input.release();
    document.body.classList.add('cine');
    ui.hud.classList.remove('show');
    setTimeout(() => { if (state === 'title') ui.hud.classList.add('hide'); }, 600);
    ui.title.classList.remove('hide');
    requestAnimationFrame(() => ui.title.classList.add('show'));
    director.setMode('cinematic');
    glider.group.visible = true;
    timeScale = 1;
    showBest();
  }

  function startRun(kind) {
    mode = kind;
    sound.init();
    applySettings();
    run = newRun();
    state = 'play';
    timeScale = 1;
    ui.title.classList.remove('show');
    ui.title.classList.add('hide');
    document.body.classList.remove('cine');
    ui.hud.classList.remove('hide');
    requestAnimationFrame(() => ui.hud.classList.add('show'));
    director.setMode(S.camera);
    input.enabled = true;
    input.release();
    // iOS forgets the motion permission between visits; ask again from this tap
    if (S.controls === 'tilt') {
      if (input.tilt.seen) input.calibrate();
      else input.enableTilt();
    }
    const ground = W.obstacleAt(glider.pos.x, glider.pos.z);
    const pos = glider.pos.clone();
    if (pos.y < ground + 200) pos.y = ground + 200;
    glider.reset(pos, glider.psi, Math.max(glider.V, 38));
    glider.group.visible = true;
    if (kind === 'gates') gates.start(glider); else gates.stop();
    fx.resetTrails();
    ui.score.textContent = '0';
    ui.combo.classList.remove('on');
    hintQueue = [];
    if (!tutorialDone) {
      hintQueue.push({ t: 6, text: 'Drag anywhere to steer: up to climb, down to dive', untilInput: true });
      if (kind === 'gates') hintQueue.push({ t: 4.5, text: 'Fly through the glowing wind gates for speed and points' });
      hintQueue.push({ t: 4.5, text: 'Climbing costs speed. Dive to gain it back' });
      hintQueue.push({ t: 5, text: 'Air rises under the clouds: circle there to climb' });
    } else if (kind === 'free') {
      hintQueue.push({ t: 4, text: 'Free flight: no gates, no score, just the sky' });
    }
    hintT = 0;
    showHint();
  }

  function showHint() {
    const h = hintQueue[0];
    if (h) { ui.hint.textContent = h.text; ui.hint.classList.add('on'); }
    else ui.hint.classList.remove('on');
  }

  input.onAnyInput = () => {
    if (hintQueue[0] && hintQueue[0].untilInput && hintT > 1.2) hintT = hintQueue[0].t;
  };

  function pause(on) {
    if (on && state === 'play') {
      state = 'paused';
      input.release();
      setPanel('pause', true);
      sound.suspend();
    } else if (!on && state === 'paused') {
      state = 'play';
      setPanel('pause', false);
      sound.resume();
    }
  }

  async function respawn(then) {
    state = 'transition';
    fadeTarget = 1;
    await wait(450);
    placeGlider(spawnPoint());
    for (const p of terrain.warmup(glider.pos)) { await nextFrame(); if (!p) break; }
    let k = 0;
    for (const p of trees.warmup(glider.pos)) { if (++k % 3 === 0) await nextFrame(); if (!p) break; }
    clouds.update(glider.pos, 1);
    then();
    fadeTarget = 0;
  }

  function crash(point, onWater) {
    sound.crash(onWater);
    vibrate([40, 30, 90]);
    fx.emit(onWater ? 'splash' : 'dust', point, glider.vel, onWater ? 90 : 60);
    fx.emit('debris', point, glider.vel, 24);
    flash = 0.6;
    if (mode === 'free') {
      toast(onWater ? '<em>Splash.</em> Back in the air' : '<em>Ouch.</em> Back in the air', 'bad');
      input.release();
      respawn(() => startRun('free'));
      return;
    }
    state = 'crashed';
    crashT = 0;
    timeScale = 0.28;
    director.crash(point);
    glider.group.visible = false;
    input.enabled = false;
    input.release();
    ui.hint.classList.remove('on');
    ui.warn.classList.remove('on');
  }

  function showResults() {
    state = 'results';
    flushLow();
    const score = Math.round(run.score);
    const isBest = score > best;
    if (isBest) best = score;
    tutorialDone = true;
    persist();
    document.body.classList.add('cine');
    ui.hud.classList.remove('show');
    $('rTitle').textContent = run.gates >= 10 ? 'Beautiful flight' : 'Flight over';
    $('rScore').textContent = score.toLocaleString();
    $('rNote').textContent = isBest && score > 0 ? 'New best flight' : best > 0 ? `Best ${best.toLocaleString()}` : '';
    const mins = Math.floor(run.time / 60), secs = Math.floor(run.time % 60);
    const stats = [
      [run.gates, 'wind gates'], [run.bestCombo > 1 ? '×' + run.bestCombo : '–', 'best combo'], [(run.dist / 1000).toFixed(1) + ' km', 'distance'],
      [Math.round(run.maxSpeed * 3.6) + ' km/h', 'top speed'], [Math.round(run.thermGain) + ' m', 'climbed in lift'], [`${mins}:${String(secs).padStart(2, '0')}`, 'time aloft'],
    ];
    $('rStats').innerHTML = stats.map(([v, l]) => `<div><b>${v}</b><span>${l}</span></div>`).join('');
    setPanel('results', true);
  }

  function flushLow() {
    if (run && run.lowAcc >= 1) {
      const n = Math.round(run.lowAcc);
      run.score += n;
      toast(`<em>+${n}</em> Low pass`, 'gold');
    }
    if (run) run.lowAcc = 0;
  }

  // buttons
  $('bFly').onclick = () => startRun('gates');
  $('bFree').onclick = () => startRun('free');
  $('bPause').onclick = () => pause(true);
  $('bResume').onclick = () => pause(false);
  $('bMenu').onclick = () => { setPanel('pause', false); sound.resume(); toTitle(); };
  $('bMenu2').onclick = () => { setPanel('results', false); respawn(() => toTitle()); };
  $('bAgain').onclick = () => { setPanel('results', false); sound.init(); respawn(() => startRun(mode)); };
  $('bCam').onclick = () => {
    const i = (CAM_MODES.indexOf(S.camera) + 1) % CAM_MODES.length;
    S.camera = CAM_MODES[i];
    director.setMode(S.camera);
    toast(CAM_NAMES[S.camera]);
    persist();
  };
  addEventListener('keydown', (e) => {
    const k = e.key.toLowerCase();
    if (k === 'escape' || k === 'p') { if (state === 'play') pause(true); else if (state === 'paused') pause(false); }
    if (k === 'c' && state === 'play') $('bCam').onclick();
    if (k === 'm') { sound.setMuted(!sound.muted); toast(sound.muted ? 'Sound off' : 'Sound on'); }
    if ((k === 'enter' || k === ' ') && state === 'title' && !document.querySelector('.panel:not(.hide)')) startRun('gates');
  });
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) { pause(true); sound.suspend(); } else if (state !== 'paused') sound.resume();
  });

  // ------------------------------------------------------------ per-frame helpers
  function autopilot(dt) {
    apT += dt;
    const g = glider;
    let ahead = 0;
    for (const d of [80, 200, 400, 700]) {
      ahead = Math.max(ahead, W.obstacleAt(g.pos.x + g.forward.x * d, g.pos.z + g.forward.z * d));
    }
    const hl = W.obstacleAt(g.pos.x + (g.forward.x - g.right.x) * 300, g.pos.z + (g.forward.z - g.right.z) * 300);
    const hr = W.obstacleAt(g.pos.x + (g.forward.x + g.right.x) * 300, g.pos.z + (g.forward.z + g.right.z) * 300);
    const desired = Math.max(ahead + 110, 170);
    const err = desired - g.pos.y;
    // pitch flies the airspeed like a real pilot; a little magic lift holds the height
    const gDes = -0.055 + clamp((g.V - 40) * 0.02, -0.25, 0.25);
    const pitch = clamp((gDes - g.gamma) * 2.5, -0.6, 0.6);
    let roll = Math.sin(apT * 0.09) * 0.32 + Math.sin(apT * 0.041 + 1.3) * 0.22;
    if (ahead > g.pos.y - 80) roll += hl > hr ? 0.55 : -0.55;
    const lift = 1.9 + clamp(err * 0.04, -3, 6);
    return { roll: clamp(roll, -0.6, 0.6), pitch, lift };
  }

  // A gentle pull towards the next gate when the player is already lined up with it.
  function gateAssist(dt) {
    const ng = gates.next();
    if (!ng) return;
    tmp.copy(ng.pos).sub(glider.pos);
    const d = tmp.length();
    if (d < 10 || d > 170) return;
    tmp.divideScalar(d);
    const align = tmp.dot(glider.forward);
    if (align < 0.9) return;
    // only rescue near misses: a well-aimed pass is left alone, so dead-centre stays a skill
    const miss = d * Math.sqrt(Math.max(0, 1 - align * align));
    const k = smoothstep(0.9, 0.975, align) * (1 - smoothstep(110, 170, d)) * smoothstep(6.5, 9.5, miss);
    let e = Math.atan2(tmp.x, -tmp.z) - glider.psi;
    e = Math.atan2(Math.sin(e), Math.cos(e));
    glider.psi += clamp(e, -0.3, 0.3) * k * dt * 1.1;
    const eg = Math.asin(clamp(tmp.y, -1, 1)) - glider.gamma;
    glider.gamma += clamp(eg, -0.25, 0.25) * k * dt * 1.1;
  }

  function sunVisibility() {
    const sd = G.uSunDir.value;
    if (sd.y < -0.03) return 0;
    const p = camera.position;
    for (const d of [30, 80, 180, 360, 650, 1100, 1800, 2800, 4200, 6000, 8500]) {
      const x = p.x + sd.x * d, y = p.y + sd.y * d, z = p.z + sd.z * d;
      if (W.obstacleAt(x, z) > y) return 0;
    }
    let vis = 1;
    for (const cl of clouds.clusters) {
      tmp.set(p.x - cl.x, p.y - cl.y, p.z - cl.z);
      const b = tmp.dot(sd);
      const r = cl.radius * 0.8;
      const c = tmp.lengthSq() - r * r;
      if (b < 0 && b * b - c > 0) vis *= 0.3;
    }
    return vis;
  }

  function collide() {
    const pts = [glider.belly, glider.nose, glider.tail, glider.tipL, glider.tipR];
    for (const p of pts) {
      const h = W.heightAt(p.x, p.z);
      const ob = h > 0 ? W.obstacleAt(p.x, p.z) : 0;
      if (p.y < ob + 0.05) {
        tmp2.set(p.x, Math.max(ob, 0), p.z);
        return { point: tmp2.clone(), water: h <= 0.3 };
      }
    }
    return null;
  }

  function updateShadow() {
    const L = G.uLightDir.value;
    const g = glider;
    const gy = W.groundAt(g.pos.x, g.pos.z);
    const t = (g.pos.y - gy) / Math.max(L.y, 0.12);
    const cx = g.pos.x - L.x * t, cz = g.pos.z - L.z * t;
    const agl = g.pos.y - gy;
    const lightK = clamp((G.uLightColor.value.r + G.uLightColor.value.g) * 0.5, 0, 1);
    const s = clamp(1 - agl / 110, 0, 1) * clamp(L.y * 5, 0, 1) * 0.72 * lightK * (g.group.visible ? 1 : 0);
    G.uShadowPos.value.set(cx, gy, cz, s);
    const rx = g.right.x, rz = g.right.z;
    const rl = Math.max(rx * rx + rz * rz, 0.08);
    const fx2 = g.forward.x, fz2 = g.forward.z;
    const fl = Math.hypot(fx2, fz2) || 1;
    G.uShadowAxes.value.set(rx / rl, rz / rl, fx2 / fl, fz2 / fl);
  }

  function hideArrow() { ui.arrow.style.opacity = '0'; }
  function updateArrow() {
    const g = gates.next();
    if (!g || state !== 'play') { hideArrow(); return; }
    tmp.copy(g.pos).project(camera);
    let x = tmp.x, y = tmp.y;
    const behind = tmp.z > 1;
    if (behind) { x = -x; y = -y; }
    const dist = Math.round(glider.pos.distanceTo(g.pos));
    const W2 = innerWidth, H2 = innerHeight;
    const on = !behind && Math.abs(x) < 0.94 && Math.abs(y) < 0.9;
    let sx, sy, rot = 0;
    if (on) {
      sx = (x * 0.5 + 0.5) * W2;
      sy = (0.5 - y * 0.5) * H2 - 34;
      rot = 180;
      ui.arrow.style.opacity = dist < 140 ? '0' : '0.85';
    } else {
      const a = Math.atan2(y, x);
      sx = (Math.cos(a) * 0.86 * 0.5 + 0.5) * W2;
      sy = (0.5 - Math.sin(a) * 0.78 * 0.5) * H2;
      rot = Math.atan2(Math.cos(a), Math.sin(a)) * 180 / Math.PI;
      ui.arrow.style.opacity = '1';
    }
    ui.arrow.style.transform = `translate(${sx}px, ${sy}px)`;
    ui.arrow.firstElementChild.style.transform = `rotate(${rot}deg)`;
    ui.arrowD.textContent = dist + ' m';
  }

  function updateHud(dt) {
    const g = glider;
    const ground = W.obstacleAt(g.pos.x, g.pos.z);
    const agl = g.pos.y - ground;
    ui.score.textContent = mode === 'free' ? 'Free flight' : Math.round(run.score).toLocaleString();
    ui.score.style.fontSize = mode === 'free' ? '22px' : '';
    const c = run.combo;
    ui.combo.textContent = `×${c} combo`;
    ui.combo.classList.toggle('on', c >= 2 && mode === 'gates');
    ui.spd.textContent = Math.round(g.speedKmh);
    if (agl < 80) {
      ui.alt.textContent = Math.max(0, Math.round(agl));
      ui.altL.textContent = 'above ground';
      ui.alt.style.color = agl < 25 ? 'var(--warn)' : '';
    } else {
      ui.alt.textContent = Math.round(g.pos.y);
      ui.altL.textContent = 'altitude m';
      ui.alt.style.color = '';
    }
    const vs = vsSmooth;
    ui.vs.textContent = (vs >= 0 ? '+' : '') + vs.toFixed(1);
    ui.vs.className = vs > 0.4 ? 'up' : vs < -3.5 ? 'dn' : '';
    let w = '';
    if (g.stalled) w = 'Stall: lower the nose';
    else if (agl < 22 && g.vs < -7) w = 'Pull up';
    ui.warn.textContent = w || ui.warn.textContent;
    ui.warn.classList.toggle('on', !!w);
  }

  // ------------------------------------------------------------ main loop
  let last = performance.now();
  let ftAcc = 0, ftN = 0, lastAdjust = performance.now();
  let fpsWarm = 0;
  let slowCount = 0;
  toTitle();
  $('loading').style.opacity = '0';
  setTimeout(() => $('loading').classList.add('hide'), 800);

  const debug = params.has('debug');
  if (debug) renderer.info.autoReset = false;
  function frame(now) {
    requestAnimationFrame(frame);
    if (debug) renderer.info.reset();
    const raw = Math.min((now - last) / 1000, 0.25);
    last = now;
    const dt = Math.min(raw, 1 / 15);

    // dynamic resolution
    if (dynamicRes && state !== 'paused') {
      fpsWarm += raw;
      if (fpsWarm > 2) {
        ftAcc += raw; ftN++;
        if (now - lastAdjust > 1800 && ftN > 24) {
          const avg = ftAcc / ftN;
          const maxS = Q.scale;
          let ns = renderScale;
          if (avg > 1 / 44) ns = Math.max(0.55, renderScale - 0.08);
          else if (avg < 1 / 56) ns = Math.min(maxS, renderScale + 0.04);
          if (Math.abs(ns - renderScale) > 0.001) { renderScale = ns; sizeTargets(); }
          // still slow at the lowest resolution: step the automatic preset down once
          slowCount = renderScale <= 0.56 && avg > 1 / 40 ? slowCount + 1 : 0;
          if (slowCount >= 3 && S.quality === 'auto' && !params.get('quality') && qName !== 'low') {
            const lower = qName === 'high' ? 'medium' : 'low';
            qName = lower;
            Q = QUALITY[lower];
            terrain.setQuality(Q); trees.setQuality(Q); clouds.setQuality(Q);
            post.configure({ samples: Q.samples, levels: Q.levels, shafts: Q.shafts });
            renderScale = Q.scale * 0.85;
            sizeTargets();
            slowCount = 0;
          }
          ftAcc = 0; ftN = 0; lastAdjust = now;
        }
      }
    }

    if (state === 'paused') return;

    const sim = dt * timeScale;
    G.uTime.value += sim;

    // time of day
    const ht = hourTarget();
    if (ht === null) hour = (hour + sim / 50) % 24;
    else {
      let d = ht - hour;
      if (d > 12) d -= 24;
      if (d < -12) d += 24;
      hour = (hour + d * Math.min(1, dt * 1.5) + 24) % 24;
    }
    sky.update(hour);
    if (sky.lightChanged) {
      sky.lightChanged = false;
      terrain.lightMoved();
      trees.lightMoved();
    }

    // ---------------------------------------------------- simulation
    let lift = 0, thermal = 0, ridge = 0;
    if (state === 'title') {
      const ap = autopilot(sim);
      if (sim > 0) glider.update(sim, ap, ap.lift, true);
      const ob = W.obstacleAt(glider.pos.x, glider.pos.z);
      if (glider.pos.y < ob + 25) glider.pos.y = ob + 25;
    } else if (state === 'play') {
      input.update(dt);
      thermal = W.thermalLift(glider.pos.x, glider.pos.y, glider.pos.z, thInfo);
      ridge = W.ridgeLift(glider.pos.x, glider.pos.y, glider.pos.z);
      lift = thermal + ridge;
      // turbulence, stronger at thermal edges and high speed
      const tt = G.uTime.value;
      const turb = 0.025 + clamp(Math.abs(thermal) * 0.025, 0, 0.12) + clamp((glider.V - 65) * 0.006, 0, 0.12);
      glider.turbB = (Math.sin(tt * 2.3) + Math.sin(tt * 3.7 + 1.1) * 0.6) * turb;
      glider.turbP = (Math.sin(tt * 1.9 + 2.0) + Math.sin(tt * 4.1) * 0.5) * turb * 0.4;
      if (mode === 'gates') gateAssist(sim);
      if (sim > 0) glider.update(sim, input, lift, true);
      run.time += sim;
      const hs = Math.hypot(glider.vel.x, glider.vel.z) * sim;
      run.dist += hs;
      if (mode === 'gates') {
        run.distAcc += hs * 0.1;
        if (run.distAcc >= 1) { const n = Math.floor(run.distAcc); run.score += n; run.distAcc -= n; }
      }
      run.maxSpeed = Math.max(run.maxSpeed, glider.V);
      if (thermal > 0.5 && glider.vs > 0) {
        run.thermGain += glider.vs * sim;
        if (mode === 'gates') run.score += glider.vs * sim * 0.6;
      }

      // proximity
      const ground = W.obstacleAt(glider.pos.x, glider.pos.z);
      const agl = glider.pos.y - ground;
      if (mode === 'gates' && agl < 30 && glider.V > 28) {
        run.lowAcc += Math.pow(1 - agl / 30, 1.5) * (glider.V / 40) * 70 * sim;
        run.lowTime = 0.8;
      } else if (run.lowTime > 0) {
        run.lowTime -= sim;
        if (run.lowTime <= 0) flushLow();
      }
      // spray when skimming water
      if (W.heightAt(glider.pos.x, glider.pos.z) < 0 && glider.pos.y < 8 && glider.V > 18) {
        tmp.set(glider.pos.x, 0.2, glider.pos.z);
        fx.emit('spray', tmp, glider.vel, Math.ceil((8 - glider.pos.y) * 0.6));
      }

      // gates
      const events = [];
      gates.update(sim, glider, events);
      for (const ev of events) {
        if (ev.type === 'gate') {
          run.combo++;
          run.gates++;
          run.bestCombo = Math.max(run.bestCombo, run.combo);
          let pts = 50 + 50 * Math.min(run.combo, 20);
          if (ev.perfect) { pts += 100; run.perfect++; }
          run.score += pts;
          glider.boost += (ev.perfect ? 10 : 7) * clamp((90 - glider.V) / 22, 0.15, 1);
          toast(`<em>+${pts}</em> Wind gate${ev.perfect ? ' · dead centre' : ''}`);
          sound.chime(run.combo, ev.perfect);
          fx.emit('spark', ev.pos, glider.vel, 60);
          vibrate(14);
          flash = Math.max(flash, 0.22);
        } else if (ev.type === 'miss') {
          if (run.combo > 1) toast('<em>Combo lost</em>', 'bad');
          run.combo = 0;
          sound.miss();
        } else if (ev.type === 'newcourse') {
          toast('New course ahead');
        }
      }

      const hit = collide();
      if (hit) crash(hit.point, hit.water);

      // tutorial hints
      if (hintQueue.length) {
        hintT += dt;
        if (hintT > hintQueue[0].t) {
          hintQueue.shift();
          hintT = 0;
          showHint();
          if (!hintQueue.length && !tutorialDone) { tutorialDone = true; persist(); }
        }
      }
    } else if (state === 'crashed') {
      crashT += dt;
      if (crashT > 1.1) timeScale = lerp(timeScale, 1, Math.min(1, dt * 2));
      if (crashT > 2.4) showResults();
    }

    // vertical speed for the HUD
    vsSmooth = lerp(vsSmooth, glider.vs, Math.min(1, dt * 3));

    // ---------------------------------------------------- camera
    const shakeBase = state === 'play' ? clamp((glider.V - 62) / 40, 0, 0.6) + (glider.stalled ? 0.5 : 0) + clamp(Math.abs(thermal) * 0.04, 0, 0.2) : 0;
    director.shake = matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : shakeBase;
    director.update(dt, glider);
    G.uCamPos.value.copy(camera.position);
    fx.setViewport(innerHeight * Math.min(devicePixelRatio || 1, Q.dpr) * renderScale, camera.fov);

    // ---------------------------------------------------- world streaming
    const budget = state === 'transition' ? 10 : 5;
    terrain.update(camera.position, budget);
    trees.update(camera.position, state === 'transition' ? 8 : 3);
    clouds.update(camera.position, dt);
    water.update(camera.position);
    thTimer -= dt;
    if (thTimer <= 0) {
      thTimer = 0.5;
      W.thermalsNear(glider.pos.x, glider.pos.z, 1, thList);
      fx.setThermals(thList, glider.pos);
    }
    fx.update(sim, glider, camera.position, { trails: glider.group.visible, streaks: director.mode === 'chase' || director.mode === 'far' || director.mode === 'cockpit' });
    updateShadow();

    // ---------------------------------------------------- HUD
    if (state === 'play') {
      hudTimer -= dt;
      if (hudTimer <= 0) {
        hudTimer = 0.1;
        updateHud(dt);
        const th = thermal > 0.6 && glider.vs > -0.5;
        ui.tTh.classList.toggle('on', th);
        if (th) ui.tThV.textContent = '+' + thermal.toFixed(1);
        ui.tRidge.classList.toggle('on', ridge > 0.8 && !th);
        ui.tLow.classList.toggle('on', run.lowAcc > 2);
        ui.tLowV.textContent = '+' + Math.round(run.lowAcc);
      }
      updateArrow();
    } else {
      hideArrow();
    }

    // ---------------------------------------------------- audio
    sound.update(dt, {
      speed: glider.V,
      active: state === 'play' || state === 'crashed',
      climb: state === 'play' ? vsSmooth : 0,
      shake: director.shake,
      turn: glider.turnRate,
    });

    // ---------------------------------------------------- render
    fade = lerp(fade, fadeTarget, Math.min(1, dt * 5));
    flash = Math.max(0, flash - dt * 1.6);
    const sd = G.uSunDir.value;
    tmp.copy(camera.position).addScaledVector(sd, 10000).project(camera);
    const inFront = tmp.z < 1;
    sunUV.set(tmp.x * 0.5 + 0.5, tmp.y * 0.5 + 0.5);
    const edge = inFront ? clamp(1.25 - Math.max(Math.abs(tmp.x), Math.abs(tmp.y)), 0, 1) : 0;
    const vis = edge > 0 ? sunVisibility() : 0;
    sunVis = lerp(sunVis, vis * edge, Math.min(1, dt * 6));
    const lowSun = clamp(1 - sd.y * 2.2, 0, 1) * smoothstep(-0.04, 0.02, sd.y);
    whiteCol.copy(G.uHorizon.value).multiplyScalar(1.4).addScalar(0.05);
    whiteCol.r = Math.min(whiteCol.r, 1); whiteCol.g = Math.min(whiteCol.g, 1); whiteCol.b = Math.min(whiteCol.b, 1);
    post.render(scene, camera, {
      threshold: 1.25,
      bloom: 0.1,
      exposure: sky.exposure * (1 + flash * 0.5),
      sunColor: G.uSunColor.value,
      shafts: 0.36 * lowSun * edge,
      sunUV,
      sunVis: sunVis * smoothstep(-0.02, 0.03, sd.y),
      flare: 0.55,
      time: G.uTime.value,
      vignette: state === 'title' ? 0.5 : 0.4,
      grain: 0.02,
      ca: 0.012,
      fade,
      whiteout: clamp(clouds.inside * 1.3, 0, 0.9),
      whiteColor: whiteCol,
      sat: lerp(1.08, 0.62, G.uNight.value),
    });
  }
  requestAnimationFrame(frame);

  // hooks for automated visual checks (?debug)
  if (params.has('debug')) {
    window.__zs = {
      glider, director, gates, sky, terrain, trees, clouds, renderer, startRun, W, input,
      get run() { return run; },
      get state() { return state; },
      setTime: (name) => { S.time = name; if (TIME_PRESETS[name]) hour = TIME_PRESETS[name]; },
      pose: (x, y, z, heading, speed = 40) => { glider.reset({ x, y, z }, heading, speed); fx.resetTrails(); },
      set timeScale(v) { timeScale = v; },
      get timeScale() { return timeScale; },
    };
  }
}

const hot = window.claude && window.claude.hot;
if (hot && hot.ready) hot.ready((d) => start(d || {}));
else start((hot && hot.data) || {}).catch((e) => console.error(e));
