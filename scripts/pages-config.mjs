import { readFileSync, writeFileSync } from 'node:fs';

// Shirone reads literal site settings before Astro builds the browser bundle.
const url = new URL(process.env.PAGES_URL);
const base = url.pathname.replace(/\/?$/, '/');
const file = 'shirones/config/siteConfig.ts';
const config = readFileSync(file, 'utf8');
const pattern = /^\tsite: "[^"]+",\r?\n\tbase: "[^"]+",/m;
if (!pattern.test(config)) throw new Error('Missing Shirone site/base configuration');
writeFileSync(file, config.replace(pattern, () =>
  `\tsite: ${JSON.stringify(url.origin + '/')},\n\tbase: ${JSON.stringify(base)},`));
