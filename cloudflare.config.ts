import { defineConfig } from 'cf/config';

// Static site only: `cf deploy ./dist` uploads the Astro build, no Worker code runs.
export default defineConfig({
  worker: {
    // Must match the Worker name in the Cloudflare dashboard.
    name: 'website-malja-dev',
    compatibilityDate: '2026-12-01',
    // Serve the site on malja.dev only, but keep preview URLs for branches.
    // previewUrls would otherwise follow workersDev.
    workersDev: false,
    previewUrls: true,
    assets: {
      // Serves webmcp.html at /webmcp and redirects /webmcp/ and /webmcp.html to it.
      htmlHandling: 'drop-trailing-slash',
      notFoundHandling: '404-page',
    },
  },
});
