import { getCollection, type CollectionEntry } from 'astro:content';

export type Post = CollectionEntry<'posts'>;

export async function allPosts(): Promise<Post[]> {
  const posts = await getCollection('posts');
  return posts.sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf() || (a.data.calendarDate?.valueOf() ?? 0) - (b.data.calendarDate?.valueOf() ?? 0));
}

export function readingTime(body = ''): number {
  return Math.max(2, Math.round(body.split(/\s+/).length / 230));
}

export function hasAffiliate(body = ''): boolean {
  return /\]\(\/go\/[a-z0-9-]+\/?\)/.test(body);
}

export function fmtDate(d: Date): string {
  return d.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric', timeZone: 'UTC' });
}
