import { copyFileSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';

const distDir = resolve('dist');
const indexHtmlPath = resolve(distDir, 'index.html');
const baseHtml = readFileSync(indexHtmlPath, 'utf8');

const ROUTE_META = {
  history: {
    title: '9-Year Fuel Price Archive | Fuel Intelligence Malaysia',
    description:
      'Explore every weekly Ministry of Finance fuel price release since 2017, inspect subsidy breaks vs. crude shocks, compare periods, and export CSV tables.',
  },
  insights: {
    title: 'Oil Market & Policy Briefings | Fuel Intelligence Malaysia',
    description:
      'Verified World Bank, IEA, and Ministry of Finance briefings decoding why Malaysian fuel prices move across global oil shocks and domestic subsidy reforms.',
  },
  calculator: {
    title: 'BUDI95 & Fuel Cost Calculator | Fuel Intelligence Malaysia',
    description:
      'Calculate weekly, monthly, and annual Malaysian fuel spend across all 8 official tiers with the 300 L BUDI95 monthly quota and market shock stress tests.',
  },
  about: {
    title: 'APM Pricing Mechanism & OpenDOSM Data | Fuel Intelligence',
    description:
      'How Malaysia computes weekly fuel ceilings under the Automatic Pricing Mechanism (APM) using Singapore MOPS benchmarks and live OpenDOSM records.',
  },
};

function injectRouteMeta(html, { title, description }) {
  return html
    .replace(/<title>[\s\S]*?<\/title>/, `<title>${title}</title>`)
    .replace(
      /<meta\s+name="description"\s+content="[\s\S]*?"\s*\/>/,
      `<meta name="description" content="${description}" />`,
    )
    .replace(
      /<meta\s+property="og:title"\s+content="[\s\S]*?"\s*\/>/,
      `<meta property="og:title" content="${title}" />`,
    )
    .replace(
      /<meta\s+property="og:description"\s+content="[\s\S]*?"\s*\/>/,
      `<meta property="og:description" content="${description}" />`,
    )
    .replace(
      /<meta\s+name="twitter:title"\s+content="[\s\S]*?"\s*\/>/,
      `<meta name="twitter:title" content="${title}" />`,
    )
    .replace(
      /<meta\s+name="twitter:description"\s+content="[\s\S]*?"\s*\/>/,
      `<meta name="twitter:description" content="${description}" />`,
    );
}

for (const [route, meta] of Object.entries(ROUTE_META)) {
  const dir = resolve(distDir, route);
  mkdirSync(dir, { recursive: true });
  writeFileSync(resolve(dir, 'index.html'), injectRouteMeta(baseHtml, meta), 'utf8');
}

copyFileSync(indexHtmlPath, resolve(distDir, '404.html'));
