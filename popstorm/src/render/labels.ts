// Floating text ("+12", "GOLDEN!") drawn as DOM elements over the canvas.
export type Projector = (x: number, y: number, z: number, out: { x: number; y: number; ok: boolean }) => void;

interface Label {
  el: HTMLDivElement;
  x: number;
  y: number;
  z: number;
  t: number;
  life: number;
  active: boolean;
  big: boolean;
}

export class Labels {
  private pool: Label[] = [];
  private tmp = { x: 0, y: 0, ok: false };

  constructor(private root: HTMLElement, private project: Projector, size = 28) {
    for (let i = 0; i < size; i++) {
      const el = document.createElement('div');
      el.className = 'flabel';
      el.style.display = 'none';
      root.appendChild(el);
      this.pool.push({ el, x: 0, y: 0, z: 0, t: 0, life: 1, active: false, big: false });
    }
  }

  add(text: string, x: number, z: number, color = '#ffffff', big = false, life = 1.0): void {
    let l = this.pool.find((p) => !p.active);
    if (!l) {
      // reuse the oldest
      l = this.pool.reduce((a, b) => (a.t > b.t ? a : b));
    }
    l.active = true;
    l.x = x;
    l.y = 1.2;
    l.z = z;
    l.t = 0;
    l.life = life;
    l.big = big;
    l.el.textContent = text;
    l.el.style.color = color;
    l.el.classList.toggle('big', big);
    l.el.style.display = 'block';
  }

  clear(): void {
    for (const l of this.pool) {
      l.active = false;
      l.el.style.display = 'none';
    }
  }

  update(dt: number): void {
    for (const l of this.pool) {
      if (!l.active) continue;
      l.t += dt;
      if (l.t >= l.life) {
        l.active = false;
        l.el.style.display = 'none';
        continue;
      }
      this.project(l.x, l.y + l.t * 2.2, l.z, this.tmp);
      if (!this.tmp.ok) {
        l.el.style.display = 'none';
        continue;
      }
      const u = l.t / l.life;
      const pop = u < 0.15 ? 0.6 + (u / 0.15) * 0.6 : 1.2 - Math.min(0.2, (u - 0.15) * 0.5);
      const alpha = u > 0.7 ? 1 - (u - 0.7) / 0.3 : 1;
      l.el.style.display = 'block';
      l.el.style.opacity = alpha.toFixed(2);
      l.el.style.transform = `translate(${this.tmp.x.toFixed(1)}px, ${this.tmp.y.toFixed(1)}px) translate(-50%, -50%) scale(${pop.toFixed(2)})`;
    }
  }
}
