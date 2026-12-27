import { copyFileSync, mkdirSync } from 'node:fs';
import { resolve } from 'node:path';

const distDir = resolve('dist');
const indexHtml = resolve(distDir, 'index.html');

for (const route of ['history', 'insights', 'calculator', 'about']) {
  const dir = resolve(distDir, route);
  mkdirSync(dir, { recursive: true });
  copyFileSync(indexHtml, resolve(dir, 'index.html'));
}

copyFileSync(indexHtml, resolve(distDir, '404.html'));
