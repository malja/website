import { glob } from 'astro/loaders';
import { defineCollection } from 'astro:content';
import { z } from 'astro/zod';
import { SERIES } from './site';

const posts = defineCollection({
  // One folder per article: src/content/posts/<url-slug>/index.mdx
  loader: glob({
    base: './src/content/posts',
    pattern: '*/index.{md,mdx}',
    generateId: ({ entry }) => entry.split('/')[0],
  }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      subtitle: z.string().optional(),
      /** Overrides the browser/search title. */
      seoTitle: z.string().optional(),
      description: z.string(),
      publishedAt: z.coerce.date(),
      updatedAt: z.coerce.date().optional(),
      /** ./cover.png next to the article, or a full URL. */
      cover: z.union([z.url(), image()]).optional(),
      series: z.enum(Object.keys(SERIES) as [string, ...string[]]).optional(),
      /** Lowercase, dash-separated: they become /tag/<tag>. */
      tags: z.array(z.string().regex(/^[a-z0-9-]+$/)).default([]),
      /** Drafts show up in `npm run dev` only. */
      draft: z.boolean().default(false),
    }),
});

export const collections = { posts };
