import { copyFileSync, mkdirSync } from 'node:fs';
import { resolve } from 'node:path';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

const SPA_ROUTES = ['history', 'insights', 'calculator', 'about'];

export default defineConfig({
  plugins: [
    react(),
    {
      name: 'copy-spa-route-shells',
      closeBundle() {
        const distDir = resolve(__dirname, 'dist');
        const indexHtml = resolve(distDir, 'index.html');
        for (const route of SPA_ROUTES) {
          const routeDir = resolve(distDir, route);
          mkdirSync(routeDir, { recursive: true });
          copyFileSync(indexHtml, resolve(routeDir, 'index.html'));
        }
        copyFileSync(indexHtml, resolve(distDir, '404.html'));
      },
    },
  ],
  server: {
    port: 5173,
    strictPort: false,
  },
});
