// Boot: fonts, the save, then the game. Fonts ship with the game (no network).
import './ui/styles.css';
import fredoka400 from '@fontsource/fredoka/files/fredoka-latin-400-normal.woff2?url';
import fredoka600 from '@fontsource/fredoka/files/fredoka-latin-600-normal.woff2?url';
import fredoka700 from '@fontsource/fredoka/files/fredoka-latin-700-normal.woff2?url';
import lilita from '@fontsource/lilita-one/files/lilita-one-latin-400-normal.woff2?url';
import { store } from './core/save';
import { Game } from './game';

async function loadFonts(): Promise<void> {
  const list: [string, string, string][] = [
    ['Fredoka', fredoka400, '400'],
    ['Fredoka', fredoka600, '600'],
    ['Fredoka', fredoka700, '700'],
    ['Lilita One', lilita, '400'],
  ];
  await Promise.all(
    list.map(async ([family, url, weight]) => {
      try {
        const f = new FontFace(family, `url(${url})`, { weight, display: 'swap' });
        await f.load();
        document.fonts.add(f);
      } catch {
        /* fall back to system fonts */
      }
    }),
  );
}

function showError(msg: string): void {
  const box = document.getElementById('boot');
  if (!box) return;
  box.classList.add('err');
  box.innerHTML = '';
  const h = document.createElement('b');
  h.textContent = 'Oops! The game hit a snag.';
  const p = document.createElement('p');
  p.textContent = msg;
  const again = document.createElement('button');
  again.className = 'btn yellow';
  again.textContent = 'Reload';
  again.addEventListener('click', () => location.reload());
  box.append(h, p, again);
  box.style.display = '';
}

function hasWebGL(): boolean {
  try {
    const c = document.createElement('canvas');
    return !!(c.getContext('webgl2') || c.getContext('webgl'));
  } catch {
    return false;
  }
}

let started = false;
function start(initial: unknown): void {
  if (started) return;
  started = true;
  try {
    store.load(initial);
    const app = document.getElementById('app') as HTMLElement;
    const game = new Game(app);
    game.run();
    (window as any).__popstorm = game;
    document.getElementById('boot')?.remove();
    void store.attachCloud();
  } catch (e) {
    console.error(e);
    showError(e instanceof Error ? e.message : String(e));
  }
}

async function boot(): Promise<void> {
  window.addEventListener('error', (e) => {
    if (!started) showError(e.message || 'Unknown error');
  });
  if (!hasWebGL()) {
    showError('This game needs WebGL (3D graphics), which this browser has turned off. Try another browser or device.');
    return;
  }
  // don't wait forever for fonts on a slow connection
  await Promise.race([loadFonts(), new Promise((r) => setTimeout(r, 2000))]);
  const hot = (window as any).claude?.hot;
  if (hot?.ready) hot.ready((data: unknown) => start(data));
  else start(hot?.data ?? {});
}

void boot();
