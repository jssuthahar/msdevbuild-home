// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';
import { readFileSync } from 'node:fs';

// Python Academy pages carry the content review date (PY_UPDATED in src/data/python/courses.ts) as lastmod.
const PY_UPDATED = readFileSync(new URL('./src/data/python/courses.ts', import.meta.url), 'utf8').match(/PY_UPDATED = '([\d-]+)'/)?.[1];

export default defineConfig({
  
  site: 'https://www.msdevbuild.com',
  trailingSlash: 'ignore',
  build: { format: 'directory' },
  // The profile page is personal: keep it out of the sitemap.
  // Personal pages stay out; member profiles have their own sitemap (src/pages/sitemap-profiles.xml.ts)
  // that lists only the ones whose owner allows search engines.
  integrations: [sitemap({
    filter: (page) => !page.includes('/profile') && !page.includes('/offline/') && !/\/u\/[^/]+\/$/.test(page),
    serialize: (item) => (PY_UPDATED && item.url.includes('/python/') ? { ...item, lastmod: PY_UPDATED } : item),
  })],
  // Cast: @tailwindcss/vite and astro can resolve different vite versions, whose Plugin types differ.
  vite: { plugins: [/** @type {any} */ (tailwindcss())] },
});
