import { getCollection, type CollectionEntry } from 'astro:content';

export type Post = CollectionEntry<'posts'>;

/** All visible posts, newest first. */
export async function getPosts(): Promise<Post[]> {
  const posts = await getCollection('posts', ({ data }) => import.meta.env.DEV || !data.draft);
  return posts.sort((a, b) => +b.data.publishedAt - +a.data.publishedAt);
}

export const readingTime = (post: Post) =>
  Math.max(1, Math.ceil((post.body ?? '').split(/\s+/).length / 230));

export const coverUrl = ({ data: { cover } }: Post) =>
  typeof cover === 'string' ? cover : cover?.src;

export const formatDate = (date: Date, month: 'short' | 'long' = 'short') =>
  date.toLocaleDateString('en-US', { year: 'numeric', month, day: 'numeric', timeZone: 'UTC' });
