// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://www.msdevbuild.com',
  trailingSlash: 'ignore',
  build: { format: 'directory' },
  // The profile page is personal: keep it out of the sitemap.
  integrations: [sitemap({ filter: (page) => !page.includes('/profile') })],
  // Cast: @tailwindcss/vite and astro can resolve different vite versions, whose Plugin types differ.
  vite: { plugins: [/** @type {any} */ (tailwindcss())] },
});
