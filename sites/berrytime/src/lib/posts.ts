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

// Deterministic cover colors per post, from the Pop Almanac palette.
const COVERS = [
  { bg: '#1F3FD1', fg: '#FFFFFF' },
  { bg: '#FFE45C', fg: '#111111' },
  { bg: '#111111', fg: '#FFE45C' },
  { bg: '#C9D2F5', fg: '#111111' },
  { bg: '#F3E7B0', fg: '#111111' },
];
export function cover(id: string) {
  let h = 0;
  for (const c of id) h = (h * 31 + c.charCodeAt(0)) >>> 0;
  return COVERS[h % COVERS.length];
}

// Issue numbers: every post is an "issue" of the almanac, numbered by planned date.
export function issueNumbers(posts: Post[]): Map<string, number> {
  const byPlan = [...posts].sort((a, b) => (a.data.calendarDate ?? a.data.date).valueOf() - (b.data.calendarDate ?? b.data.date).valueOf());
  return new Map(byPlan.map((p, i) => [p.id, i + 1]));
}
export const pad = (n: number) => String(n).padStart(2, '0');

// Cover colours by category, so a colour means something.
const CAT_COVERS: Record<string, { bg: string; fg: string }> = {
  home: { bg: '#1F3FD1', fg: '#FFFFFF' },
  'feel-good': { bg: '#C9D2F5', fg: '#111111' },
  pets: { bg: '#FFE45C', fg: '#111111' },
  gifts: { bg: '#111111', fg: '#FFE45C' },
  go: { bg: '#FFFFFF', fg: '#111111' },
  wear: { bg: '#F3E7B0', fg: '#111111' },
};
export const catCover = (cat: string) => CAT_COVERS[cat] ?? CAT_COVERS.go;
