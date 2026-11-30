// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Static build for CanSpace (Apache). Upload the contents of dist/ to public_html.
export default defineConfig({
  site: 'https://givenmortgages.ca',
  trailingSlash: 'always',
  integrations: [
    sitemap({
      filter: (page) => !page.includes('/404'),
    }),
  ],
});
