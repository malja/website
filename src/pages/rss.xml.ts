import { getContainerRenderer } from '@astrojs/mdx/container-renderer';
import rss from '@astrojs/rss';
import type { APIRoute } from 'astro';
import { experimental_AstroContainer as AstroContainer } from 'astro/container';
import { render } from 'astro:content';
import { loadRenderers } from 'astro:container';
import Callout from '@/components/Callout.astro';
import Demo from '@/components/Demo.astro';
import Embed from '@/components/Embed.astro';
import { getPosts } from '@/lib/posts';
import { SITE } from '@/site';

export const GET: APIRoute = async ({ site }) => {
  const container = await AstroContainer.create({
    renderers: await loadRenderers([getContainerRenderer()]),
  });
  const items = [];
  for (const post of await getPosts()) {
    const { Content } = await render(post);
    const html = await container.renderToString(Content, {
      props: { components: { Callout, Demo, Embed } },
    });
    items.push({
      title: post.data.title,
      description: post.data.description,
      link: `/${post.id}`,
      pubDate: post.data.publishedAt,
      categories: post.data.tags,
      // Feed readers run no scripts and need absolute URLs.
      content: html
        .replace(/<!DOCTYPE html>/i, '')
        .replace(/<section class="play"[\s\S]*?<\/section>/g, `<p><a href="/${post.id}">Try this demo in the article</a></p>`)
        .replace(/<(script|style)\b[\s\S]*?<\/\1>/gi, '')
        .replace(/(src|href)="\/(?!\/)/g, `$1="${site!.origin}/`),
    });
  }
  return rss({
    title: SITE.name,
    description: SITE.description,
    site: site!,
    trailingSlash: false,
    items,
    customData: '<language>en</language>',
  });
};
