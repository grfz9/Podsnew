import { defineConfig } from 'vitest/config';
import react from '@vitejs/plugin-react';
import { surahSharePage } from './src/lib/sharePages';

export default defineConfig({
  // Chemins relatifs : l'app fonctionne aussi depuis un sous-dossier (GitHub Pages, etc.)
  base: './',
  plugins: [
    react(),
    {
      name: 'podsal-pages-sourates',
      apply: 'build',
      generateBundle() {
        for (let n = 1; n <= 114; n++) this.emitFile({ type: 'asset', fileName: `sourate/${n}/index.html`, source: surahSharePage(n) });
      },
    },
  ],
  test: {
    environment: 'jsdom',
  },
});
