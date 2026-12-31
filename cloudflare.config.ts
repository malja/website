import { defineConfig } from 'cf/config';

// Static site only: `cf deploy ./dist` uploads the Astro build, no Worker code runs.
export default defineConfig({
  worker: {
    // Must match the Worker name in the Cloudflare dashboard.
    name: 'website-malja-dev',
    compatibilityDate: '2026-12-01',
    // Only malja.dev serves the site. cf turns both of these on when they are left out.
    workersDev: false,
    previewUrls: false,
    assets: {
      // Serves webmcp.html at /webmcp and redirects /webmcp/ and /webmcp.html to it.
      htmlHandling: 'drop-trailing-slash',
      notFoundHandling: '404-page',
    },
  },
});
