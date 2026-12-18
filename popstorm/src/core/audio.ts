// Procedural audio: every sound effect and all music are synthesized with the
// Web Audio API, so the game ships with zero audio files.

type Wave = OscillatorType;

interface SongNote {
  s: number; // step within the bar (0-15)
  n: number; // midi note
  l: number; // length in steps
}

interface Song {
  bpm: number;
  chords: number[][]; // per bar: chord tones (midi)
  bass: number[]; // steps where the bass plays (root), negative = fifth
  lead: SongNote[][]; // per bar
  arp: 'none' | 'eighths' | 'sixteenths';
  drums: { kick: number[]; snare: number[]; hat: number[]; openHat?: number[] };
  leadWave: Wave;
  leadGain: number;
  arpGain: number;
  bassGain: number;
  swing?: number;
}

function bars(...b: [number, number, number][][]): SongNote[][] {
  return b.map((bar) => bar.map(([s, n, l]) => ({ s, n, l })));
}

const C = [60, 64, 67];
const G = [55, 59, 62];
const Am = [57, 60, 64];
const F = [53, 57, 60];
const Dm = [50, 53, 57];
const Bb = [46, 50, 53];
const E = [52, 56, 59];

const SONGS: Record<string, Song> = {
  meadow: {
    bpm: 126,
    chords: [C, G, Am, F, C, G, F, G],
    bass: [0, 3, -6, 8, 11, -14],
    lead: bars(
      [[0, 76, 2], [2, 79, 2], [4, 84, 4], [8, 83, 2], [10, 79, 2], [12, 76, 4]],
      [[0, 74, 2], [2, 79, 2], [4, 83, 4], [8, 81, 2], [10, 79, 2], [12, 74, 4]],
      [[0, 72, 2], [2, 76, 2], [4, 81, 4], [8, 79, 2], [10, 76, 2], [12, 72, 4]],
      [[0, 77, 2], [2, 81, 2], [4, 84, 2], [6, 81, 2], [8, 79, 6]],
      [[0, 76, 2], [2, 79, 2], [4, 84, 2], [6, 88, 4], [10, 86, 2], [12, 84, 2], [14, 79, 2]],
      [[0, 83, 2], [2, 86, 2], [4, 91, 4], [8, 89, 2], [10, 86, 2], [12, 83, 4]],
      [[0, 81, 2], [2, 84, 2], [4, 89, 4], [8, 88, 2], [10, 84, 2], [12, 81, 4]],
      [[0, 79, 4], [4, 83, 4], [8, 86, 4], [12, 91, 4]],
    ),
    arp: 'eighths',
    drums: { kick: [0, 8, 10], snare: [4, 12], hat: [0, 2, 4, 6, 8, 10, 12, 14], openHat: [14] },
    leadWave: 'square',
    leadGain: 0.07,
    arpGain: 0.05,
    bassGain: 0.16,
  },
  menu: {
    bpm: 96,
    chords: [F, Dm, Bb, C, F, Dm, Bb, C],
    bass: [0, 8, -12],
    lead: bars(
      [[0, 77, 6], [8, 81, 4], [12, 84, 4]],
      [[0, 81, 8], [8, 77, 8]],
      [[0, 74, 6], [8, 77, 4], [12, 81, 4]],
      [[0, 79, 12]],
      [[0, 84, 6], [8, 81, 4], [12, 77, 4]],
      [[0, 81, 8], [8, 86, 8]],
      [[0, 82, 6], [8, 81, 4], [12, 77, 4]],
      [[0, 76, 8], [8, 79, 8]],
    ),
    arp: 'sixteenths',
    drums: { kick: [0], snare: [], hat: [4, 12] },
    leadWave: 'triangle',
    leadGain: 0.06,
    arpGain: 0.035,
    bassGain: 0.13,
  },
  boss: {
    bpm: 142,
    chords: [Am, F, G, E, Am, F, G, E],
    bass: [0, 2, 4, 6, 8, 10, 12, 14],
    lead: bars(
      [[0, 81, 2], [2, 84, 2], [4, 88, 2], [6, 84, 2], [8, 81, 2], [10, 76, 2], [12, 81, 2], [14, 83, 2]],
      [[0, 84, 4], [4, 81, 2], [6, 77, 2], [8, 81, 4], [12, 84, 4]],
      [[0, 83, 2], [2, 86, 2], [4, 91, 2], [6, 86, 2], [8, 83, 2], [10, 79, 2], [12, 83, 2], [14, 86, 2]],
      [[0, 80, 4], [4, 83, 4], [8, 88, 8]],
      [[0, 81, 2], [2, 84, 2], [4, 88, 2], [6, 93, 2], [8, 91, 2], [10, 88, 2], [12, 84, 2], [14, 88, 2]],
      [[0, 89, 4], [4, 88, 2], [6, 84, 2], [8, 81, 4], [12, 77, 4]],
      [[0, 79, 2], [2, 83, 2], [4, 86, 2], [6, 91, 2], [8, 89, 2], [10, 86, 2], [12, 83, 2], [14, 79, 2]],
      [[0, 80, 4], [4, 76, 4], [8, 80, 4], [12, 83, 4]],
    ),
    arp: 'none',
    drums: { kick: [0, 4, 8, 12], snare: [4, 12], hat: [2, 6, 10, 14], openHat: [14] },
    leadWave: 'sawtooth',
    leadGain: 0.045,
    arpGain: 0,
    bassGain: 0.17,
  },
  bonus: {
    bpm: 152,
    chords: [C, F, G, C, Am, F, G, G].map((c) => c.map((n) => n + 2)),
    bass: [0, 4, 8, 12, -6, -14],
    lead: bars(
      [[0, 86, 2], [2, 88, 2], [4, 90, 2], [6, 93, 6], [12, 90, 4]],
      [[0, 91, 4], [4, 90, 2], [6, 88, 2], [8, 86, 8]],
      [[0, 88, 2], [2, 90, 2], [4, 93, 4], [8, 95, 4], [12, 93, 4]],
      [[0, 90, 8], [8, 86, 8]],
      [[0, 83, 2], [2, 86, 2], [4, 90, 2], [6, 95, 6], [12, 93, 4]],
      [[0, 91, 4], [4, 90, 4], [8, 88, 4], [12, 86, 4]],
      [[0, 88, 4], [4, 90, 4], [8, 93, 4], [12, 97, 4]],
      [[0, 98, 8], [8, 93, 8]],
    ),
    arp: 'sixteenths',
    drums: { kick: [0, 4, 8, 12], snare: [4, 12], hat: [0, 2, 4, 6, 8, 10, 12, 14] },
    leadWave: 'square',
    leadGain: 0.06,
    arpGain: 0.04,
    bassGain: 0.15,
  },
};

export type SongName = keyof typeof SONGS | 'none';

function mtof(n: number): number {
  return 440 * Math.pow(2, (n - 69) / 12);
}

export class AudioEngine {
  ctx: AudioContext | null = null;
  private master!: GainNode;
  private sfx!: GainNode;
  private music!: GainNode;
  private noise!: AudioBuffer;
  private lastPop = 0;
  private pendingPops = 0;
  private lastShoot = 0;
  private lastTick = 0;
  private musicVol = 0.55;
  private sfxVol = 0.85;
  private song: Song | null = null;
  private songName: SongName = 'none';
  private step = 0;
  private bar = 0;
  private nextTime = 0;
  private timer: number | null = null;
  private suspendedByGame = false;

  get ready(): boolean {
    return !!this.ctx && this.ctx.state === 'running';
  }

  /** Must be called from a user gesture (tap/click/key). */
  unlock(): void {
    try {
      if (!this.ctx) {
        const AC: typeof AudioContext = (window as any).AudioContext || (window as any).webkitAudioContext;
        if (!AC) return;
        this.ctx = new AC({ latencyHint: 'interactive' });
        const comp = this.ctx.createDynamicsCompressor();
        comp.threshold.value = -14;
        comp.knee.value = 12;
        comp.ratio.value = 5;
        comp.attack.value = 0.003;
        comp.release.value = 0.2;
        this.master = this.ctx.createGain();
        this.master.gain.value = 0.9;
        this.sfx = this.ctx.createGain();
        this.music = this.ctx.createGain();
        this.sfx.connect(this.master);
        this.music.connect(this.master);
        this.master.connect(comp);
        comp.connect(this.ctx.destination);
        this.applyVolumes();
        const len = Math.floor(this.ctx.sampleRate * 1.0);
        this.noise = this.ctx.createBuffer(1, len, this.ctx.sampleRate);
        const d = this.noise.getChannelData(0);
        for (let i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;
      }
      if (this.ctx.state !== 'running') void this.ctx.resume();
    } catch {
      this.ctx = null;
    }
  }

  setVolumes(music: number, sfx: number): void {
    this.musicVol = music;
    this.sfxVol = sfx;
    this.applyVolumes();
  }

  private applyVolumes(): void {
    if (!this.ctx) return;
    this.music.gain.value = this.musicVol * this.musicVol * 0.9;
    this.sfx.gain.value = this.sfxVol * this.sfxVol;
  }

  suspend(): void {
    if (this.ctx && this.ctx.state === 'running') {
      this.suspendedByGame = true;
      void this.ctx.suspend();
    }
  }

  resume(): void {
    if (this.ctx && this.suspendedByGame) {
      this.suspendedByGame = false;
      void this.ctx.resume();
    }
  }

  // ---------------------------------------------------------------- helpers
  private now(): number {
    return this.ctx ? this.ctx.currentTime : 0;
  }

  private env(g: GainNode, t: number, peak: number, attack: number, decay: number): void {
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(Math.max(peak, 0.0002), t + attack);
    g.gain.exponentialRampToValueAtTime(0.0001, t + attack + decay);
  }

  private osc(type: Wave, f0: number, f1: number, t: number, dur: number, peak: number, dest: AudioNode, attack = 0.002): void {
    const ctx = this.ctx!;
    const o = ctx.createOscillator();
    const g = ctx.createGain();
    o.type = type;
    o.frequency.setValueAtTime(f0, t);
    if (f1 !== f0) o.frequency.exponentialRampToValueAtTime(Math.max(f1, 20), t + dur);
    this.env(g, t, peak, attack, dur);
    o.connect(g);
    g.connect(dest);
    o.start(t);
    o.stop(t + attack + dur + 0.02);
  }

  private noiseBurst(t: number, dur: number, peak: number, filter: BiquadFilterType, freq: number, q: number, dest: AudioNode, freqEnd?: number): void {
    const ctx = this.ctx!;
    const src = ctx.createBufferSource();
    src.buffer = this.noise;
    const f = ctx.createBiquadFilter();
    f.type = filter;
    f.frequency.setValueAtTime(freq, t);
    if (freqEnd) f.frequency.exponentialRampToValueAtTime(freqEnd, t + dur);
    f.Q.value = q;
    const g = ctx.createGain();
    this.env(g, t, peak, 0.002, dur);
    src.connect(f);
    f.connect(g);
    g.connect(dest);
    const offset = Math.random() * 0.5;
    src.start(t, offset, dur + 0.05);
  }

  // ---------------------------------------------------------------- sfx
  /** A balloon pop. size ~0.6..3, pitch rises with combo. */
  pop(size = 1, pitch = 1, heavy = false): void {
    if (!this.ready) return;
    const t = this.now();
    if (t - this.lastPop < 0.022) {
      this.pendingPops++;
      return;
    }
    const extra = Math.min(this.pendingPops, 6);
    this.pendingPops = 0;
    this.lastPop = t;
    const s = Math.max(0.5, size);
    const p = pitch * (0.92 + Math.random() * 0.16);
    const loud = Math.min(1.3, 0.75 + extra * 0.08);
    this.noiseBurst(t, 0.045 + 0.03 * s, 0.7 * loud, 'bandpass', (2600 * p) / Math.sqrt(s), 0.8, this.sfx);
    this.osc('triangle', (1500 * p) / Math.sqrt(s), (380 * p) / s, t, 0.035, 0.28 * loud, this.sfx);
    if (s > 0.9 || heavy) {
      this.osc('sine', 210 / s, 55, t, 0.1 + 0.04 * s, 0.55 * Math.min(1.4, s * 0.8), this.sfx);
    }
    if (heavy) this.noiseBurst(t, 0.25, 0.5, 'lowpass', 900, 0.7, this.sfx, 200);
  }

  shoot(): void {
    if (!this.ready) return;
    const t = this.now();
    if (t - this.lastShoot < 0.07) return;
    this.lastShoot = t;
    this.noiseBurst(t, 0.018, 0.06, 'highpass', 3500, 0.7, this.sfx);
    this.osc('sine', 1900, 900, t, 0.03, 0.025, this.sfx);
  }

  rail(): void {
    if (!this.ready) return;
    const t = this.now();
    this.osc('sawtooth', 2400, 180, t, 0.22, 0.12, this.sfx);
    this.noiseBurst(t, 0.2, 0.25, 'bandpass', 4000, 1.5, this.sfx, 600);
  }

  tick(): void {
    if (!this.ready) return;
    const t = this.now();
    if (t - this.lastTick < 0.05) return;
    this.lastTick = t;
    this.osc('sine', 2400 + Math.random() * 600, 2600, t, 0.025, 0.035, this.sfx);
  }

  hit(): void {
    if (!this.ready) return;
    const t = this.now();
    this.osc('square', 420, 90, t, 0.22, 0.2, this.sfx);
    this.noiseBurst(t, 0.18, 0.5, 'lowpass', 1400, 0.8, this.sfx, 200);
  }

  shieldPop(): void {
    if (!this.ready) return;
    const t = this.now();
    this.osc('sine', 900, 1800, t, 0.12, 0.22, this.sfx);
    this.noiseBurst(t, 0.12, 0.3, 'highpass', 2500, 0.8, this.sfx);
  }

  dash(): void {
    if (!this.ready) return;
    const t = this.now();
    this.noiseBurst(t, 0.2, 0.35, 'bandpass', 500, 1.2, this.sfx, 2600);
  }

  special(): void {
    if (!this.ready) return;
    const t = this.now();
    this.osc('sawtooth', 220, 880, t, 0.35, 0.15, this.sfx);
    [72, 76, 79, 84, 88].forEach((n, i) => this.osc('triangle', mtof(n), mtof(n), t + i * 0.05, 0.18, 0.12, this.sfx));
    this.noiseBurst(t, 0.4, 0.3, 'bandpass', 800, 1, this.sfx, 4000);
  }

  powerup(): void {
    if (!this.ready) return;
    const t = this.now();
    [67, 72, 76, 79, 84].forEach((n, i) => this.osc('square', mtof(n), mtof(n), t + i * 0.055, 0.12, 0.07, this.sfx));
  }

  explosion(size = 1): void {
    if (!this.ready) return;
    const t = this.now();
    this.noiseBurst(t, 0.25 + 0.15 * size, 0.6, 'lowpass', 1600, 0.7, this.sfx, 120);
    this.osc('sine', 140, 40, t, 0.25 + 0.1 * size, 0.6, this.sfx);
  }

  golden(): void {
    if (!this.ready) return;
    const t = this.now();
    [84, 88, 91, 96, 100].forEach((n, i) => this.osc('triangle', mtof(n), mtof(n), t + i * 0.06, 0.3, 0.1, this.sfx));
    [96, 100, 103].forEach((n, i) => this.osc('sine', mtof(n), mtof(n), t + 0.35 + i * 0.03, 0.6, 0.06, this.sfx));
  }

  click(): void {
    if (!this.ready) return;
    const t = this.now();
    this.osc('sine', 880, 660, t, 0.05, 0.08, this.sfx);
  }

  buy(): void {
    if (!this.ready) return;
    const t = this.now();
    [76, 79, 84, 88].forEach((n, i) => this.osc('triangle', mtof(n), mtof(n), t + i * 0.06, 0.2, 0.12, this.sfx));
    this.noiseBurst(t + 0.2, 0.3, 0.12, 'highpass', 6000, 0.5, this.sfx);
  }

  deny(): void {
    if (!this.ready) return;
    const t = this.now();
    this.osc('square', 200, 150, t, 0.12, 0.06, this.sfx);
    this.osc('square', 150, 110, t + 0.12, 0.14, 0.06, this.sfx);
  }

  star(i: number): void {
    if (!this.ready) return;
    const t = this.now();
    const base = [79, 84, 88][i] ?? 88;
    this.osc('triangle', mtof(base), mtof(base), t, 0.35, 0.16, this.sfx);
    this.osc('sine', mtof(base + 12), mtof(base + 12), t + 0.02, 0.4, 0.06, this.sfx);
  }

  warn(): void {
    if (!this.ready) return;
    const t = this.now();
    for (let i = 0; i < 3; i++) this.osc('square', 520, 520, t + i * 0.22, 0.12, 0.05, this.sfx);
  }

  victory(): void {
    if (!this.ready) return;
    const t = this.now();
    const seq = [72, 76, 79, 84, 79, 84, 88];
    seq.forEach((n, i) => this.osc('square', mtof(n), mtof(n), t + i * 0.09, i === seq.length - 1 ? 0.6 : 0.12, 0.07, this.sfx));
    [60, 64, 67].forEach((n) => this.osc('triangle', mtof(n), mtof(n), t + 0.63, 0.7, 0.08, this.sfx));
  }

  fail(): void {
    if (!this.ready) return;
    const t = this.now();
    [67, 64, 60, 55].forEach((n, i) => this.osc('triangle', mtof(n), mtof(n) * 0.98, t + i * 0.16, 0.3, 0.12, this.sfx));
  }

  bossLayer(): void {
    if (!this.ready) return;
    const t = this.now();
    this.osc('sine', 120, 30, t, 0.7, 0.9, this.sfx);
    this.noiseBurst(t, 0.6, 0.9, 'lowpass', 2500, 0.6, this.sfx, 100);
    this.noiseBurst(t, 0.08, 0.6, 'bandpass', 2400, 0.8, this.sfx);
  }

  quack(): void {
    if (!this.ready) return;
    const t = this.now();
    const ctx = this.ctx!;
    const o = ctx.createOscillator();
    o.type = 'sawtooth';
    o.frequency.setValueAtTime(520, t);
    o.frequency.exponentialRampToValueAtTime(300, t + 0.18);
    const f = ctx.createBiquadFilter();
    f.type = 'bandpass';
    f.frequency.value = 1100;
    f.Q.value = 3;
    const g = ctx.createGain();
    this.env(g, t, 0.25, 0.01, 0.2);
    o.connect(f);
    f.connect(g);
    g.connect(this.sfx);
    o.start(t);
    o.stop(t + 0.25);
  }

  // ---------------------------------------------------------------- music
  playSong(name: SongName): void {
    if (name === this.songName) return;
    this.songName = name;
    if (name === 'none') {
      this.song = null;
      return;
    }
    this.song = SONGS[name];
    this.step = 0;
    this.bar = 0;
    if (this.ctx) this.nextTime = this.ctx.currentTime + 0.08;
    if (this.timer === null) this.timer = window.setInterval(() => this.schedule(), 30);
  }

  private schedule(): void {
    if (!this.ctx || !this.song || this.ctx.state !== 'running') return;
    const song = this.song;
    const stepDur = 60 / song.bpm / 4;
    if (this.nextTime < this.ctx.currentTime - 0.2) this.nextTime = this.ctx.currentTime + 0.05;
    while (this.nextTime < this.ctx.currentTime + 0.12) {
      this.playStep(song, this.bar, this.step, this.nextTime, stepDur);
      this.step++;
      if (this.step >= 16) {
        this.step = 0;
        this.bar = (this.bar + 1) % song.chords.length;
      }
      this.nextTime += stepDur;
    }
  }

  private note(t: number, midi: number, dur: number, wave: Wave, gain: number, cutoff = 0): void {
    const ctx = this.ctx!;
    const o = ctx.createOscillator();
    o.type = wave;
    o.frequency.value = mtof(midi);
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(gain, t + 0.008);
    g.gain.setValueAtTime(gain, t + Math.max(0.01, dur - 0.04));
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur + 0.05);
    if (cutoff > 0) {
      const f = ctx.createBiquadFilter();
      f.type = 'lowpass';
      f.frequency.value = cutoff;
      o.connect(f);
      f.connect(g);
    } else {
      o.connect(g);
    }
    g.connect(this.music);
    o.start(t);
    o.stop(t + dur + 0.08);
  }

  private playStep(song: Song, bar: number, step: number, t: number, stepDur: number): void {
    const chord = song.chords[bar];
    // bass
    for (const b of song.bass) {
      if (Math.abs(b) === step) {
        const root = chord[0] - 12 - (chord[0] > 52 ? 12 : 0);
        const n = b < 0 ? root + 7 : root;
        this.note(t, n, stepDur * 1.6, 'triangle', song.bassGain, 0);
      }
    }
    // arpeggio
    if (song.arp !== 'none') {
      const every = song.arp === 'eighths' ? 2 : 1;
      if (step % every === 0) {
        const tones = [chord[0], chord[1], chord[2], chord[0] + 12];
        const order = [0, 1, 2, 3, 2, 1, 0, 1];
        const n = tones[order[(step / every) % order.length]] + 12;
        this.note(t, n, stepDur * every * 0.9, 'sine', song.arpGain, 0);
      }
    }
    // lead
    const leadBar = song.lead[bar % song.lead.length];
    for (const ln of leadBar) {
      if (ln.s === step) this.note(t, ln.n, ln.l * stepDur * 0.92, song.leadWave, song.leadGain, song.leadWave === 'square' || song.leadWave === 'sawtooth' ? 2600 : 0);
    }
    // drums
    const d = song.drums;
    if (d.kick.includes(step)) this.osc('sine', 150, 42, t, 0.14, 0.55, this.music);
    if (d.snare.includes(step)) {
      this.noiseBurst(t, 0.11, 0.22, 'bandpass', 1900, 0.9, this.music);
      this.osc('triangle', 190, 140, t, 0.06, 0.12, this.music);
    }
    if (d.hat.includes(step)) this.noiseBurst(t, d.openHat?.includes(step) ? 0.12 : 0.03, step % 4 === 0 ? 0.08 : 0.05, 'highpass', 7500, 0.7, this.music);
  }
}

export const audio = new AudioEngine();
