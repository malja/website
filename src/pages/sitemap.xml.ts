import type { APIRoute } from 'astro';
import { getPosts } from '@/lib/posts';
import { SERIES } from '@/site';

export const GET: APIRoute = async ({ site }) => {
  const posts = await getPosts();
  const urls = [
    { path: '' },
    ...posts.map(({ id, data }) => ({
      path: `/${id}`,
      lastmod: data.updatedAt ?? data.publishedAt,
    })),
    ...Object.keys(SERIES).map((slug) => ({ path: `/series/${slug}` })),
    { path: '/archive' },
  ] as { path: string; lastmod?: Date }[];

  const body = urls
    .map(
      ({ path, lastmod }) =>
        `  <url><loc>${site!.origin}${path}</loc>${lastmod ? `<lastmod>${lastmod.toISOString()}</lastmod>` : ''}</url>`,
    )
    .join('\n');
  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${body}\n</urlset>\n`,
    { headers: { 'Content-Type': 'application/xml' } },
  );
};
