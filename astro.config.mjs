// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Static Astro site deployed on Vercel. Canonical URL: https://givenmortgages.ca.
export default defineConfig({
  site: 'https://givenmortgages.ca',
  trailingSlash: 'always',
  integrations: [
    sitemap({
      filter: (page) => !page.includes('/404') && !page.includes('/social-dashboard'),
    }),
  ],
});
