// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';
import { globSync, readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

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

// Every other course (AI, Security, AI System Design) names its address and page.updated date in its own
// index.ts, so a new course gets its dates here by itself. When its content changes, change `updated` there.
const ROOT = fileURLToPath(new URL('.', import.meta.url));
/** @type {[string, string][]} address → date */
const COURSE_DATES = globSync('src/data/{ai,security,system-design}/**/index.ts', { cwd: ROOT }).flatMap((f) => {
  const src = readFileSync(ROOT + f, 'utf8');
  const base = src.match(/\bbase(?::| =) '(\/[^']+\/)'/)?.[1];
  const date = src.match(/\bupdated: '(\d{4}-\d{2}-\d{2})'/)?.[1];
  if (!base) return []; // hubs, and mobile (above)
  if (!date) throw new Error(`[sitemap] ${f}: the course at ${base} needs page.updated: 'YYYY-MM-DD'.`);
  return [/** @type {[string, string]} */ ([base, date])];
});
const HUBS = ['/ai/', '/security/', '/system-design/ai/'];
const LEGAL = ['/privacy/', '/data-protection/'];
/** The page's real content date, or undefined: no date is better than a made-up one. @param {string} url */
const courseLastmod = (url) => {
  const path = new URL(url).pathname.replace(/\/?$/, '/');
  if (LEGAL.includes(path)) return readFileSync(`${ROOT}src/pages${path.slice(0, -1)}.astro`, 'utf8').match(/\bupdated="(\d{4}-\d{2}-\d{2})"/)?.[1];
  // A hub lists its courses: it is as new as the newest one.
  if (HUBS.includes(path)) return COURSE_DATES.filter(([b]) => b.startsWith(path)).map(([, d]) => d).sort().pop();
  return COURSE_DATES.find(([b]) => path.startsWith(b))?.[1];
};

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
      const lastmod = courseLastmod(item.url);
      return lastmod ? { ...item, lastmod } : item;
    },
  })],
  // Cast: @tailwindcss/vite and astro can resolve different vite versions, whose Plugin types differ.
  vite: { plugins: [/** @type {any} */ (tailwindcss())] },
});
