import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { affiliateLinks } from 'shared';

export default defineConfig({
  site: 'https://berrytime.com',
  trailingSlash: 'always',
  // Markdown images get a responsive srcset; components set their own widths.
  image: { layout: 'constrained', responsiveStyles: false },
  integrations: [sitemap(), affiliateLinks({ site: 'berrytime' })],
});
