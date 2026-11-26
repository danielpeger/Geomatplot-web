import { defineConfig } from 'vite';
import { fileURLToPath } from 'node:url';

// Static demo for Vercel. The dev page imports the package name `geomatplot`,
// which only the Vite dev server resolves; this build bundles that page into
// `site/demo/demo.html`.
export default defineConfig({
  resolve: {
    alias: {
      geomatplot: fileURLToPath(new URL('./src/index.ts', import.meta.url)),
    },
  },
  build: {
    outDir: 'site',
    emptyOutDir: true,
    rolldownOptions: {
      input: fileURLToPath(new URL('./demo/demo.html', import.meta.url)),
    },
  },
});
