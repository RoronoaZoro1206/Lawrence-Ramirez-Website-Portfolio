import { copyFileSync, existsSync, mkdirSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

const root = dirname(fileURLToPath(import.meta.url));

// Ensure project images that live in the top-level `images/` directory are
// mirrored into `public/images/` so Vite serves them at `/images/...`.
// (The shell is unavailable in some environments, so this runs at build/dev time.)
function syncProjectImages() {
  const pairs: Array<[string, string]> = [
    ['images/NCIP.png', 'public/images/NCIP.png'],
  ];
  for (const [src, dest] of pairs) {
    const srcPath = resolve(root, src);
    const destPath = resolve(root, dest);
    if (existsSync(srcPath)) {
      mkdirSync(dirname(destPath), { recursive: true });
      copyFileSync(srcPath, destPath);
    }
  }
}

syncProjectImages();

export default defineConfig({
  plugins: [react()],
  server: {
    host: '0.0.0.0',
    port: 3000,
    hmr: {
      overlay: true,
    },
  },
  preview: {
    host: '0.0.0.0',
    port: 3000,
  },
});