// Procedural audio: wind, variometer, chimes, impacts and a generative ambient score.
// Everything is synthesised with Web Audio; there are no sound files.

const SCALE = [62, 64, 66, 69, 71, 74, 76, 78, 81, 83, 86];
const CHORDS = [
  [50, 57, 61, 64, 66],
  [47, 54, 57, 62, 64],
  [43, 50, 54, 59, 61],
  [45, 52, 57, 59, 64],
];
const mtof = (m) => 440 * Math.pow(2, (m - 69) / 12);

export class Sound {
  constructor() {
    this.ctx = null;
    this.ready = false;
    this.musicVol = 0.7;
    this.sfxVol = 0.9;
    this.varioOn = true;
    this.muted = false;
    this.chord = 0;
    this.nextChord = 0;
    this.nextNote = 0;
    this.varioPhase = 0;
  }

  init() {
    if (this.ctx) {
      if (this.ctx.state === 'suspended') this.ctx.resume().catch(() => {});
      return;
    }
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    try {
      this.ctx = new AC({ latencyHint: 'interactive' });
    } catch (e) {
      return;
    }
    const c = this.ctx;
    this.master = c.createGain();
    this.master.gain.value = 0.9;
    const comp = c.createDynamicsCompressor();
    comp.threshold.value = -16;
    comp.ratio.value = 3;
    this.master.connect(comp).connect(c.destination);

    this.musicBus = c.createGain();
    this.sfxBus = c.createGain();
    this.musicBus.connect(this.master);
    this.sfxBus.connect(this.master);

    // reverb
    this.reverb = c.createConvolver();
    this.reverb.buffer = this.impulse(3.8, 2.6);
    this.revSend = c.createGain();
    this.revSend.gain.value = 0.9;
    this.revSend.connect(this.reverb).connect(this.master);

    // noise source shared by wind
    const len = c.sampleRate * 2;
    const nb = c.createBuffer(1, len, c.sampleRate);
    const d = nb.getChannelData(0);
    let b0 = 0, b1 = 0, b2 = 0;
    for (let i = 0; i < len; i++) {
      const w = Math.random() * 2 - 1;
      b0 = 0.99765 * b0 + w * 0.099;
      b1 = 0.963 * b1 + w * 0.2965;
      b2 = 0.57 * b2 + w * 1.0527;
      d[i] = (b0 + b1 + b2 + w * 0.1848) * 0.18;
    }
    this.noiseBuf = nb;
    const mk = (type, f, q) => { const b = c.createBiquadFilter(); b.type = type; b.frequency.value = f; b.Q.value = q; return b; };
    this.windSrc = c.createBufferSource();
    this.windSrc.buffer = nb;
    this.windSrc.loop = true;
    this.windBand = mk('bandpass', 600, 0.6);
    this.windLow = mk('lowpass', 260, 0.5);
    this.windGain = c.createGain();
    this.windGain.gain.value = 0;
    this.rumbleGain = c.createGain();
    this.rumbleGain.gain.value = 0;
    this.windPan = c.createStereoPanner ? c.createStereoPanner() : c.createGain();
    this.windSrc.connect(this.windBand).connect(this.windGain).connect(this.windPan).connect(this.sfxBus);
    this.windSrc.connect(this.windLow).connect(this.rumbleGain).connect(this.sfxBus);
    this.windSrc.start();

    // variometer tone
    this.vOsc = c.createOscillator();
    this.vOsc.type = 'triangle';
    this.vOsc.frequency.value = 600;
    this.vGain = c.createGain();
    this.vGain.gain.value = 0;
    this.vOsc.connect(this.vGain).connect(this.sfxBus);
    this.vOsc.start();

    this.applyVolumes();
    this.ready = true;
    this.nextChord = c.currentTime + 0.2;
    this.nextNote = c.currentTime + 3;
  }

  impulse(seconds, decay) {
    const c = this.ctx;
    const len = Math.floor(c.sampleRate * seconds);
    const buf = c.createBuffer(2, len, c.sampleRate);
    for (let ch = 0; ch < 2; ch++) {
      const d = buf.getChannelData(ch);
      for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, decay);
    }
    return buf;
  }

  applyVolumes() {
    if (!this.ctx) return;
    const t = this.ctx.currentTime;
    this.musicBus.gain.setTargetAtTime(this.muted ? 0 : this.musicVol * 0.5, t, 0.3);
    this.sfxBus.gain.setTargetAtTime(this.muted ? 0 : this.sfxVol, t, 0.1);
  }

  setMuted(m) { this.muted = m; this.applyVolumes(); }

  suspend() { if (this.ctx && this.ctx.state === 'running') this.ctx.suspend().catch(() => {}); }
  resume() { if (this.ctx && this.ctx.state === 'suspended') this.ctx.resume().catch(() => {}); }

  pad(chord, t0, dur) {
    const c = this.ctx;
    const out = c.createGain();
    out.gain.setValueAtTime(0, t0);
    out.gain.linearRampToValueAtTime(0.05, t0 + dur * 0.35);
    out.gain.linearRampToValueAtTime(0.05, t0 + dur * 0.7);
    out.gain.linearRampToValueAtTime(0, t0 + dur + 2.5);
    const lp = c.createBiquadFilter();
    lp.type = 'lowpass';
    lp.frequency.setValueAtTime(500, t0);
    lp.frequency.linearRampToValueAtTime(1300, t0 + dur * 0.5);
    lp.frequency.linearRampToValueAtTime(600, t0 + dur + 2);
    lp.Q.value = 0.4;
    out.connect(lp);
    lp.connect(this.musicBus);
    const send = c.createGain();
    send.gain.value = 0.55;
    lp.connect(send).connect(this.revSend);
    for (const m of chord) {
      for (const det of [-7, 6]) {
        const o = c.createOscillator();
        o.type = m < 52 ? 'triangle' : 'sawtooth';
        o.frequency.value = mtof(m);
        o.detune.value = det;
        const g = c.createGain();
        g.gain.value = m < 52 ? 0.9 : 0.32;
        o.connect(g).connect(out);
        o.start(t0);
        o.stop(t0 + dur + 3);
      }
    }
  }

  bell(midi, t0, vol = 0.08, bus) {
    const c = this.ctx;
    const f = mtof(midi);
    const g = c.createGain();
    g.gain.setValueAtTime(0, t0);
    g.gain.linearRampToValueAtTime(vol, t0 + 0.012);
    g.gain.exponentialRampToValueAtTime(0.0008, t0 + 2.8);
    const o1 = c.createOscillator();
    o1.type = 'sine';
    o1.frequency.value = f;
    const o2 = c.createOscillator();
    o2.type = 'sine';
    o2.frequency.value = f * 2.76;
    const g2 = c.createGain();
    g2.gain.value = 0.18;
    o1.connect(g);
    o2.connect(g2).connect(g);
    g.connect(bus || this.musicBus);
    const send = c.createGain();
    send.gain.value = 0.8;
    g.connect(send).connect(this.revSend);
    o1.start(t0); o2.start(t0);
    o1.stop(t0 + 3); o2.stop(t0 + 3);
  }

  chime(combo, perfect) {
    if (!this.ready) return;
    const t = this.ctx.currentTime;
    const i = Math.min(combo - 1, SCALE.length - 3);
    this.bell(SCALE[i] + 12, t, 0.12, this.sfxBus);
    this.bell(SCALE[i + 2] + 12, t + 0.07, 0.07, this.sfxBus);
    if (perfect) this.bell(SCALE[i + 2] + 24, t + 0.14, 0.05, this.sfxBus);
    this.whoosh(0.35);
  }

  miss() {
    if (!this.ready) return;
    const t = this.ctx.currentTime;
    const o = this.ctx.createOscillator();
    o.type = 'sine';
    o.frequency.setValueAtTime(330, t);
    o.frequency.exponentialRampToValueAtTime(180, t + 0.35);
    const g = this.ctx.createGain();
    g.gain.setValueAtTime(0.06, t);
    g.gain.exponentialRampToValueAtTime(0.001, t + 0.4);
    o.connect(g).connect(this.sfxBus);
    o.start(t);
    o.stop(t + 0.45);
  }

  noiseBurst(dur, f0, f1, vol, type = 'lowpass') {
    if (!this.ready) return;
    const c = this.ctx, t = c.currentTime;
    const s = c.createBufferSource();
    s.buffer = this.noiseBuf;
    const f = c.createBiquadFilter();
    f.type = type;
    f.frequency.setValueAtTime(f0, t);
    f.frequency.exponentialRampToValueAtTime(Math.max(f1, 20), t + dur);
    const g = c.createGain();
    g.gain.setValueAtTime(vol, t);
    g.gain.exponentialRampToValueAtTime(0.001, t + dur);
    s.connect(f).connect(g).connect(this.sfxBus);
    s.start(t, Math.random());
    s.stop(t + dur + 0.05);
  }

  whoosh(vol) { this.noiseBurst(0.6, 2400, 300, vol, 'bandpass'); }

  crash(water) {
    if (!this.ready) return;
    if (water) {
      this.noiseBurst(1.8, 3000, 200, 0.9);
      this.noiseBurst(0.9, 800, 120, 0.6, 'bandpass');
    } else {
      this.noiseBurst(1.4, 1800, 60, 1.0);
      const c = this.ctx, t = c.currentTime;
      const o = c.createOscillator();
      o.frequency.setValueAtTime(90, t);
      o.frequency.exponentialRampToValueAtTime(30, t + 0.6);
      const g = c.createGain();
      g.gain.setValueAtTime(0.5, t);
      g.gain.exponentialRampToValueAtTime(0.001, t + 0.7);
      o.connect(g).connect(this.sfxBus);
      o.start(t); o.stop(t + 0.75);
    }
  }

  update(dt, s) {
    if (!this.ready) return;
    const c = this.ctx, t = c.currentTime;
    // wind
    const v = s.speed;
    const k = Math.min(Math.max((v - 8) / 80, 0), 1.2);
    this.windGain.gain.setTargetAtTime(s.active ? 0.05 + k * k * 0.5 : 0.03, t, 0.15);
    this.windBand.frequency.setTargetAtTime(300 + k * 1300 + s.shake * 400, t, 0.2);
    this.rumbleGain.gain.setTargetAtTime(s.active ? k * 0.35 + s.shake * 0.6 : 0, t, 0.15);
    if (this.windPan.pan) this.windPan.pan.setTargetAtTime(Math.max(-0.6, Math.min(0.6, s.turn * 0.8)), t, 0.2);

    // variometer beeps while climbing
    const climb = s.climb;
    if (this.varioOn && s.active && climb > 0.25) {
      const rate = 1.6 + climb * 1.1;
      this.varioPhase += dt * rate;
      const on = (this.varioPhase % 1) < 0.5;
      this.vOsc.frequency.setTargetAtTime(520 + climb * 90, t, 0.03);
      this.vGain.gain.setTargetAtTime(on ? 0.028 : 0, t, 0.01);
    } else {
      this.vGain.gain.setTargetAtTime(0, t, 0.03);
    }

    // music
    if (this.musicVol > 0 && !this.muted) {
      if (t > this.nextChord - 0.5) {
        const dur = 9.5;
        this.pad(CHORDS[this.chord % CHORDS.length], this.nextChord, dur);
        this.chord++;
        this.nextChord += dur;
      }
      if (t > this.nextNote) {
        const ch = CHORDS[(this.chord + CHORDS.length - 1) % CHORDS.length];
        const pool = SCALE.filter((m) => ch.some((n) => (m - n) % 12 === 0) || Math.random() < 0.3);
        const m = pool[Math.floor(Math.random() * pool.length)];
        this.bell(m, t + 0.05, 0.035 + Math.random() * 0.03);
        if (Math.random() < 0.35) this.bell(m + (Math.random() < 0.5 ? 7 : 12), t + 0.4, 0.025);
        this.nextNote = t + 1.6 + Math.random() * 3.2;
      }
    } else {
      this.nextChord = t + 0.5;
      this.nextNote = t + 2;
    }
  }
}
