import type { APIRoute, GetStaticPaths } from 'astro';
import { getPosts, type Post } from '@/lib/posts';

// Raw source of every article at /<slug>.md, as on the old site.
export const getStaticPaths = (async () =>
  (await getPosts()).map((post) => ({
    params: { slug: post.id },
    props: { post },
  }))) satisfies GetStaticPaths;

export const GET: APIRoute<{ post: Post }> = ({ props: { post } }) =>
  new Response(`# ${post.data.title}\n\n${post.body?.trim().replace(/^(import .*\n)+\s*/, '')}\n`, {
    headers: { 'Content-Type': 'text/markdown; charset=utf-8' },
  });
