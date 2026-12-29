import { satteri } from '@astrojs/markdown-satteri';
import mdx from '@astrojs/mdx';
import { defineConfig } from 'astro/config';
import { hashnodeHeadingIds } from './src/lib/heading-ids.mjs';

export default defineConfig({
  site: 'https://malja.dev',
  // Article URLs have no trailing slash (/webmcp), same as on the old site.
  trailingSlash: 'never',
  build: { format: 'file' },
  integrations: [mdx()],
  markdown: {
    processor: satteri({
      hastPlugins: [hashnodeHeadingIds],
      // Keep quotes and dots exactly as written in the source.
      features: { smartPunctuation: false },
    }),
    shikiConfig: {
      themes: { light: 'github-light', dark: 'github-dark' },
      defaultColor: false,
    },
  },
});
