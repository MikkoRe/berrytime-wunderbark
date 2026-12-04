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

// Cover colours by category, so a colour means something.
const CAT_COVERS: Record<string, { bg: string; fg: string }> = {
  health: { bg: '#14213D', fg: '#FFB31A' },
  food: { bg: '#FFB31A', fg: '#14213D' },
  behavior: { bg: '#BFD6EE', fg: '#14213D' },
  training: { bg: '#FF6B5B', fg: '#14213D' },
  gear: { bg: '#FFFFFF', fg: '#14213D' },
};
export const catCover = (cat: string) => CAT_COVERS[cat] ?? CAT_COVERS.gear;
