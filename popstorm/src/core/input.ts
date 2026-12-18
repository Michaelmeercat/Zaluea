// Input: touch-first. Drag anywhere to fly (relative movement, so your finger
// never covers the hero); buttons for Dash / Special. Keyboard, mouse and
// gamepads also work.

export type Device = 'touch' | 'mouse' | 'keyboard' | 'gamepad';

export class Input {
  dragDX = 0;
  dragDY = 0;
  dragging = false;
  private dragId: number | null = null;
  private lastX = 0;
  private lastY = 0;
  private keys = new Set<string>();
  mouseX = 0;
  mouseY = 0;
  mouseAim = false;
  private dashQ = false;
  private specialQ = false;
  private pauseQ = false;
  lastDevice: Device = 'touch';
  gpX = 0;
  gpY = 0;
  gpAimX = 0;
  gpAimY = 0;
  private gpPrev: boolean[] = [];
  enabled = false;
  onAnyInput: (() => void) | null = null;

  attach(layer: HTMLElement): void {
    layer.addEventListener('pointerdown', (e) => {
      this.onAnyInput?.();
      if (e.pointerType === 'mouse') {
        this.lastDevice = 'mouse';
        if (e.button !== 0) {
          if (e.button === 2) this.specialQ = true;
          return;
        }
      } else {
        this.lastDevice = 'touch';
        this.mouseAim = false;
      }
      if (this.dragId !== null) return;
      this.dragId = e.pointerId;
      this.lastX = e.clientX;
      this.lastY = e.clientY;
      this.dragging = true;
      try {
        layer.setPointerCapture(e.pointerId);
      } catch {
        /* ignore */
      }
      e.preventDefault();
    });
    layer.addEventListener('pointermove', (e) => {
      if (e.pointerId === this.dragId) {
        if (this.enabled) {
          this.dragDX += e.clientX - this.lastX;
          this.dragDY += e.clientY - this.lastY;
        }
        this.lastX = e.clientX;
        this.lastY = e.clientY;
        e.preventDefault();
      } else if (e.pointerType === 'mouse') {
        this.mouseX = e.clientX;
        this.mouseY = e.clientY;
        this.mouseAim = true;
        this.lastDevice = 'mouse';
      }
    });
    const end = (e: PointerEvent) => {
      if (e.pointerId === this.dragId) {
        this.dragId = null;
        this.dragging = false;
        if (e.pointerType === 'mouse') {
          this.mouseX = e.clientX;
          this.mouseY = e.clientY;
        }
      }
    };
    layer.addEventListener('pointerup', end);
    layer.addEventListener('pointercancel', end);
    layer.addEventListener('lostpointercapture', end);
    layer.addEventListener('contextmenu', (e) => e.preventDefault());

    window.addEventListener('keydown', (e) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
      this.onAnyInput?.();
      this.lastDevice = 'keyboard';
      if (!e.repeat) {
        if (e.code === 'Space' || e.code === 'ShiftLeft' || e.code === 'ShiftRight' || e.code === 'KeyK') this.dashQ = true;
        if (e.code === 'KeyE' || e.code === 'KeyJ' || e.code === 'Enter') this.specialQ = true;
        if (e.code === 'Escape' || e.code === 'KeyP') this.pauseQ = true;
      }
      this.keys.add(e.code);
      if (this.enabled && ['Space', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(e.code)) e.preventDefault();
    });
    window.addEventListener('keyup', (e) => this.keys.delete(e.code));
    window.addEventListener('blur', () => {
      this.keys.clear();
      this.dragId = null;
      this.dragging = false;
    });
  }

  /** Returns and clears the accumulated drag distance in CSS pixels. */
  consumeDrag(): [number, number] {
    const d: [number, number] = [this.dragDX, this.dragDY];
    this.dragDX = 0;
    this.dragDY = 0;
    return d;
  }

  clear(): void {
    this.dragDX = 0;
    this.dragDY = 0;
    this.dashQ = false;
    this.specialQ = false;
    this.pauseQ = false;
  }

  /** Keyboard + gamepad movement axis, x right / y down, length <= 1. */
  axis(): [number, number] {
    let x = 0;
    let y = 0;
    if (this.keys.has('KeyA') || this.keys.has('ArrowLeft')) x -= 1;
    if (this.keys.has('KeyD') || this.keys.has('ArrowRight')) x += 1;
    if (this.keys.has('KeyW') || this.keys.has('ArrowUp')) y -= 1;
    if (this.keys.has('KeyS') || this.keys.has('ArrowDown')) y += 1;
    x += this.gpX;
    y += this.gpY;
    const len = Math.hypot(x, y);
    if (len > 1) {
      x /= len;
      y /= len;
    }
    return [x, y];
  }

  pressDash(): void {
    this.dashQ = true;
  }
  pressSpecial(): void {
    this.specialQ = true;
  }
  pressPause(): void {
    this.pauseQ = true;
  }
  takeDash(): boolean {
    const v = this.dashQ;
    this.dashQ = false;
    return v;
  }
  takeSpecial(): boolean {
    const v = this.specialQ;
    this.specialQ = false;
    return v;
  }
  takePause(): boolean {
    const v = this.pauseQ;
    this.pauseQ = false;
    return v;
  }

  pollGamepad(): void {
    const pads = navigator.getGamepads ? navigator.getGamepads() : [];
    let pad: Gamepad | null = null;
    for (const p of pads) if (p && p.connected) {
      pad = p;
      break;
    }
    if (!pad) {
      this.gpX = this.gpY = 0;
      return;
    }
    const dz = (v: number) => (Math.abs(v) < 0.18 ? 0 : v);
    this.gpX = dz(pad.axes[0] ?? 0);
    this.gpY = dz(pad.axes[1] ?? 0);
    this.gpAimX = dz(pad.axes[2] ?? 0);
    this.gpAimY = dz(pad.axes[3] ?? 0);
    const btn = (i: number) => !!pad!.buttons[i]?.pressed;
    const edge = (i: number) => btn(i) && !this.gpPrev[i];
    if (this.gpX || this.gpY || pad.buttons.some((b) => b.pressed)) {
      this.lastDevice = 'gamepad';
      this.mouseAim = false;
    }
    if (edge(0) || edge(5)) this.dashQ = true;
    if (edge(3) || edge(1) || edge(7) || edge(6) || edge(4)) this.specialQ = true;
    if (edge(9)) this.pauseQ = true;
    this.gpPrev = pad.buttons.map((b) => b.pressed);
  }
}

export const input = new Input();

export const isTouchDevice = (): boolean =>
  typeof window !== 'undefined' && (window.matchMedia?.('(pointer: coarse)').matches || 'ontouchstart' in window);

export function vibrate(ms: number | number[], enabled: boolean): void {
  if (!enabled) return;
  // browsers refuse (and log an error) until the player has touched the page
  const ua = (navigator as Navigator & { userActivation?: { hasBeenActive: boolean } }).userActivation;
  if (ua && !ua.hasBeenActive) return;
  try {
    navigator.vibrate?.(ms);
  } catch {
    /* unsupported */
  }
}
