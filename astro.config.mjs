// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';
import { readFileSync } from 'node:fs';

// Python Academy pages carry their course's content review date (src/data/python/updated.json) as lastmod.
const PY_DATES = JSON.parse(readFileSync(new URL('./src/data/python/updated.json', import.meta.url), 'utf8'));
/** @param {string} url */
const pyLastmod = (url) => PY_DATES[url.match(/\/python\/([a-z]{2}-\d{3})\//)?.[1] ?? 'default'] ?? PY_DATES.default;

export default defineConfig({
  
  site: 'https://www.msdevbuild.com',
  trailingSlash: 'ignore',
  build: { format: 'directory' },
  // The profile page is personal: keep it out of the sitemap.
  // Personal pages stay out; member profiles have their own sitemap (src/pages/sitemap-profiles.xml.ts)
  // that lists only the ones whose owner allows search engines.
  integrations: [sitemap({
    filter: (page) => !page.includes('/profile') && !page.includes('/offline/') && !/\/u\/[^/]+\/$/.test(page),
    serialize: (item) => (item.url.includes('/python/') ? { ...item, lastmod: pyLastmod(item.url) } : item),
  })],
  // Cast: @tailwindcss/vite and astro can resolve different vite versions, whose Plugin types differ.
  vite: { plugins: [/** @type {any} */ (tailwindcss())] },
});
