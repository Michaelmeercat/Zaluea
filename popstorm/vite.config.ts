import { defineConfig } from 'vite';

// Builds straight into the Zaluea site so the existing static server serves it.
export default defineConfig({
  base: './',
  build: {
    outDir: '../Site/games/popstorm',
    emptyOutDir: true,
    target: 'es2020',
    assetsInlineLimit: 4096,
    chunkSizeWarningLimit: 1500,
  },
  server: { host: true },
});
