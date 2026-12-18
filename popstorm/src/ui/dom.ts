// Tiny DOM helpers and the inline SVG icon set (no image files needed).
import { audio } from '../core/audio';

export function el<K extends keyof HTMLElementTagNameMap>(tag: K, cls = '', html = ''): HTMLElementTagNameMap[K] {
  const e = document.createElement(tag);
  if (cls) e.className = cls;
  if (html) e.innerHTML = html;
  return e;
}

export function txt<K extends keyof HTMLElementTagNameMap>(tag: K, cls: string, text: string): HTMLElementTagNameMap[K] {
  const e = document.createElement(tag);
  if (cls) e.className = cls;
  e.textContent = text;
  return e;
}

/** A button that plays a click and ignores ghost double-taps. */
export function button(label: string, cls: string, onClick: (e: MouseEvent) => void, iconName?: IconName): HTMLButtonElement {
  const b = el('button', 'btn ' + cls);
  b.type = 'button';
  if (iconName) b.appendChild(svgIcon(iconName));
  if (label) b.appendChild(txt('span', 'lbl', label));
  let last = 0;
  b.addEventListener('click', (e) => {
    const now = performance.now();
    if (now - last < 250) return;
    last = now;
    audio.unlock();
    audio.click();
    onClick(e);
  });
  return b;
}

export type IconName =
  | 'heart'
  | 'pause'
  | 'play'
  | 'gear'
  | 'back'
  | 'star'
  | 'confetti'
  | 'pin'
  | 'lock'
  | 'wrench'
  | 'full'
  | 'dash'
  | 'burst'
  | 'check'
  | 'close'
  | 'retry'
  | 'map'
  | 'copy'
  | 'trophy';

const PATHS: Record<IconName, string> = {
  heart: '<path d="M12 21s-7.5-4.6-9.6-9.3C.9 8.2 2.9 4.5 6.4 4.1c2.1-.2 3.9.9 5.6 3 1.7-2.1 3.5-3.2 5.6-3 3.5.4 5.5 4.1 4 7.6C19.5 16.4 12 21 12 21z"/>',
  pause: '<rect x="5" y="4" width="5" height="16" rx="1.6"/><rect x="14" y="4" width="5" height="16" rx="1.6"/>',
  play: '<path d="M7 4.2v15.6c0 .8.9 1.3 1.6.9l12.2-7.8c.6-.4.6-1.3 0-1.7L8.6 3.3C7.9 2.9 7 3.4 7 4.2z"/>',
  gear: '<path d="M10.3 2h3.4l.5 2.6c.7.2 1.3.5 1.9.9l2.4-1.2 2.4 2.4-1.2 2.4c.4.6.7 1.2.9 1.9l2.6.5v3.4l-2.6.5c-.2.7-.5 1.3-.9 1.9l1.2 2.4-2.4 2.4-2.4-1.2c-.6.4-1.2.7-1.9.9l-.5 2.6h-3.4l-.5-2.6c-.7-.2-1.3-.5-1.9-.9l-2.4 1.2-2.4-2.4 1.2-2.4c-.4-.6-.7-1.2-.9-1.9L2 13.7v-3.4l2.6-.5c.2-.7.5-1.3.9-1.9L4.3 5.5l2.4-2.4 2.4 1.2c.6-.4 1.2-.7 1.9-.9L10.3 2zM12 8.5a3.5 3.5 0 100 7 3.5 3.5 0 000-7z"/>',
  back: '<path d="M14.6 4.4a1.6 1.6 0 010 2.3L9.3 12l5.3 5.3a1.6 1.6 0 11-2.3 2.3l-6.4-6.4a1.6 1.6 0 010-2.3l6.4-6.5a1.6 1.6 0 012.3 0z"/>',
  star: '<path d="M12 2.5l2.9 6 6.6.8-4.9 4.5 1.3 6.5L12 17.1l-5.9 3.2 1.3-6.5-4.9-4.5 6.6-.8z"/>',
  confetti: '<rect x="3" y="5" width="6" height="4" rx="1" transform="rotate(-20 6 7)"/><rect x="14" y="3" width="6" height="4" rx="1" transform="rotate(25 17 5)"/><rect x="9" y="11" width="6" height="4" rx="1" transform="rotate(10 12 13)"/><rect x="3" y="16" width="6" height="4" rx="1" transform="rotate(30 6 18)"/><rect x="15" y="16" width="6" height="4" rx="1" transform="rotate(-25 18 18)"/>',
  pin: '<circle cx="12" cy="8" r="5.5"/><path d="M10.6 12.5h2.8L12 22z"/>',
  lock: '<path d="M7 10V7.5a5 5 0 0110 0V10h1a2 2 0 012 2v8a2 2 0 01-2 2H6a2 2 0 01-2-2v-8a2 2 0 012-2h1zm3 0h4V7.5a2 2 0 00-4 0V10z"/>',
  wrench: '<path d="M21.2 6.3l-3.3 3.3-3-.5-.5-3 3.3-3.3a6 6 0 00-7.6 7.4L2.6 17.7a2.2 2.2 0 003.1 3.1l7.5-7.5a6 6 0 007.4-7.6z"/>',
  full: '<path d="M3 9V4a1 1 0 011-1h5v3H6v3H3zm12-6h5a1 1 0 011 1v5h-3V6h-3V3zM3 15h3v3h3v3H4a1 1 0 01-1-1v-5zm15 0h3v5a1 1 0 01-1 1h-5v-3h3v-3z"/>',
  dash: '<path d="M2 8.5h11.5a2.5 2.5 0 10-2.4-3.2l-2.6-.7A5.2 5.2 0 1113.5 11H2V8.5zm0 4.5h16.5a3.5 3.5 0 11-3.4 4.4l2.6-.7a.8.8 0 10.8-1H2V13z"/>',
  burst: '<path d="M12 1.5l2 6.2 5.6-3.4-3.4 5.6 6.3 2.1-6.3 2 3.4 5.7-5.6-3.4-2 6.2-2-6.2-5.7 3.4 3.4-5.7-6.2-2 6.2-2.1-3.4-5.6 5.7 3.4z"/>',
  check: '<path d="M9.2 18.6L3.4 12.8l2.3-2.3 3.5 3.5 9.1-9.1 2.3 2.3z"/>',
  close: '<path d="M5.6 3.4L12 9.8l6.4-6.4 2.2 2.2-6.4 6.4 6.4 6.4-2.2 2.2-6.4-6.4-6.4 6.4-2.2-2.2 6.4-6.4-6.4-6.4z"/>',
  retry: '<path d="M12 4a8 8 0 017.7 5.9l-2.9.8A5 5 0 1012 17a5 5 0 003.6-1.5l-2.1-2.1H20V20l-2.3-2.3A8 8 0 1112 4z"/>',
  map: '<path d="M3 5.5l5.5-2 7 2.5 5.5-2v15l-5.5 2-7-2.5-5.5 2zM9.5 6v12.3l5 1.8V7.8z"/>',
  copy: '<path d="M8 3h10a2 2 0 012 2v12h-3V6H8V3zM4 8h10a2 2 0 012 2v10a2 2 0 01-2 2H4a2 2 0 01-2-2V10a2 2 0 012-2z"/>',
  trophy: '<path d="M6 2h12v2h3.5v3a4.5 4.5 0 01-4.6 4.5A6 6 0 0113.5 15v3H17v3H7v-3h3.5v-3a6 6 0 01-3.4-3.5A4.5 4.5 0 012.5 7V4H6V2zm0 4.2H4.6V7c0 1 .6 1.9 1.6 2.2A8 8 0 016 6.2zm12 0c0 1-.1 2-.2 3a2.3 2.3 0 001.6-2.2v-.8H18z"/>',
};

export function iconSvg(name: IconName, cls = 'ico'): string {
  return `<svg class="${cls}" viewBox="0 0 24 24" aria-hidden="true" fill="currentColor">${PATHS[name]}</svg>`;
}

export function svgIcon(name: IconName, cls = 'ico'): SVGElement {
  const t = document.createElement('template');
  t.innerHTML = iconSvg(name, cls);
  return t.content.firstChild as SVGElement;
}

export function fmt(n: number): string {
  return Math.floor(n).toLocaleString('en-US');
}

export function clearChildren(e: HTMLElement): void {
  while (e.firstChild) e.removeChild(e.firstChild);
}
