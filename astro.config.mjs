// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://www.msdevbuild.com',
  trailingSlash: 'ignore',
  build: { format: 'directory' },
  // The profile page is personal: keep it out of the sitemap.
  // Personal pages stay out; member profiles have their own sitemap (src/pages/sitemap-profiles.xml.ts)
  // that lists only the ones whose owner allows search engines.
  integrations: [sitemap({ filter: (page) => !page.includes('/profile') && !/\/u\/[^/]+\/$/.test(page) })],
  // Cast: @tailwindcss/vite and astro can resolve different vite versions, whose Plugin types differ.
  vite: { plugins: [/** @type {any} */ (tailwindcss())] },
});
