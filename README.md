# malja.dev

Personal blog of Jan Malčák, built with [Astro](https://astro.build). Static output, no UI framework.

```sh
npm install
npm run dev      # http://localhost:4321, drafts included
npm run build    # static site in dist/
npm run check    # type check
```

## Writing an article

Create `src/content/posts/<url-slug>/index.mdx`. The folder name is the URL: `webmcp/` → `malja.dev/webmcp`.

```mdx
---
title: My article
description: Used in lists, search results and social cards.
publishedAt: 2027-01-15
cover: ./cover.png        # optional, next to index.mdx
series: ai                # optional, a key of SERIES in src/site.ts
tags: [ai, mcp]           # lowercase with dashes
draft: true               # only visible in `npm run dev`
---

Markdown as usual.
```

Optional: `subtitle`, `seoTitle`, `updatedAt`.

## Interactive content

Articles are MDX, so components go straight into the text. Keep them in the article's folder:

```mdx
import PresenceDemo from './PresenceDemo.astro';

<Demo title="Try it" caption="What to notice">
  <PresenceDemo needed={3} />
</Demo>
```

`interactive-demo/` is a working draft to copy from. Run `npm run dev` and open `/interactive-demo`.

- `Demo` (frame), `Callout` and `Embed` (link card) work in every article without an import.
- An `.astro` component with a `<script>` is enough for most demos.
- For React, Svelte or Vue run `npx astro add react` (or similar), then use `<Chart client:visible />`. The JavaScript loads only on pages that use it.
- Use the CSS variables in `src/styles/global.css` so demos follow light and dark mode.

## Images

Migrated articles still load their images from Hashnode's CDN. Download them into the repository once:

```sh
npm run images
```

Do this before closing the Hashnode blog. Local images are resized and optimised at build time.

## URLs kept from Hashnode

| URL | Source |
| --- | --- |
| `/<slug>`, `/<slug>.md` | `src/pages/[slug].astro`, `[slug].md.ts` |
| `/<slug>#heading-…` | `src/lib/heading-ids.mjs` |
| `/series/<slug>`, `/tag/<slug>` | `src/site.ts` |
| `/archive`, `/members`, `/rss.xml`, `/sitemap.xml` | `src/pages/` |

The build writes `webmcp.html`, and the host must serve it at `/webmcp`. `htmlHandling` in `cloudflare.config.ts` does that.

## Release

Cloudflare Workers Builds builds and deploys the site on every push to `main`. Other branches get a preview URL. Cloudflare keeps the deploy token, so GitHub needs no secrets.

Settings live in `cloudflare.config.ts`. The name must end in `.ts`: `cf` silently ignores `cloudflare.config.js`. Test it without deploying:

```sh
npm run deploy:check
```

Build settings in the Cloudflare dashboard:

| Setting | Value |
| --- | --- |
| Worker name | `malja-website` |
| Production branch | `main` |
| Build command | `npm run check && npm run build` |
| Deploy command | `npx cf deploy ./dist` |
| Preview command | `npx cf previews deploy ./dist` |

The custom domain is not configured yet, because malja.dev still points to Hashnode. To switch, add `domains: ['malja.dev']` to the Worker in `cloudflare.config.ts` after running `npm run images`.
