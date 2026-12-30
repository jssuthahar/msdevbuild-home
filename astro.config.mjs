// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';
import { readFileSync } from 'node:fs';

// Python pages carry their course's content review date (src/data/python/updated.json) as lastmod.
const PY_DATES = JSON.parse(readFileSync(new URL('./src/data/python/updated.json', import.meta.url), 'utf8'));
/** @param {string} url */
const pyLastmod = (url) => PY_DATES[url.match(/\/python\/([a-z]{2}-\d{3})\//)?.[1] ?? 'default'] ?? PY_DATES.default;
// Mobile System Design pages carry their domain's page.updated date (src/data/system-design/mobile/index.ts),
// read from the source so the date has one home. Each domain block is `slug: '…'` … `updated: '…'`.
const SD_SRC = readFileSync(new URL('./src/data/system-design/mobile/index.ts', import.meta.url), 'utf8');
const SD_DATES = Object.fromEntries(SD_SRC.split(/(?=slug: ')/).slice(1).map((b) => [b.match(/^slug: '([^']+)'/)?.[1], b.match(/updated: '(\d{4}-\d{2}-\d{2})'/)?.[1]]).filter(([, u]) => u));
const SD_LATEST = Object.values(SD_DATES).sort().pop();
/** @param {string} url */
const sdLastmod = (url) => SD_DATES[url.match(/\/system-design\/mobile\/([^/]+)\//)?.[1] ?? ''] ?? SD_LATEST;

export default defineConfig({
  
  site: 'https://www.msdevbuild.com',
  trailingSlash: 'ignore',
  build: { format: 'directory' },
  // The profile page is personal: keep it out of the sitemap.
  // Personal pages stay out; member profiles have their own sitemap (src/pages/sitemap-profiles.xml.ts)
  // that lists only the ones whose owner allows search engines, and the country pages that are indexed.
  integrations: [sitemap({
    filter: (page) => !page.includes('/profile') && !page.includes('/offline/') && !page.includes('/u/in/') && !/\/u\/[^/]+\/(badge\/[^/]+\/)?$/.test(page),
    serialize: (item) => {
      if (item.url.includes('/python/')) return { ...item, lastmod: pyLastmod(item.url) };
      if (item.url.includes('/system-design/mobile/') && SD_LATEST) return { ...item, lastmod: sdLastmod(item.url) };
      return item;
    },
  })],
  // Cast: @tailwindcss/vite and astro can resolve different vite versions, whose Plugin types differ.
  vite: { plugins: [/** @type {any} */ (tailwindcss())] },
});
