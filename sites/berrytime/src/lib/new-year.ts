import type { Post } from './posts';

// New Year campaign. The homepage feature shows from 26 December to 17 January,
// every year, decided at build time (the weekday publishing run rebuilds the site).
// The /new-year/ page stays up all year. To end the campaign early, change WINDOW.
const WINDOW = { from: '12-26', to: '01-17' };
const EVE = ['new-years-eve-dinner-ideas', 'new-years-eve-outfits', 'new-years-good-luck-food'];
const JANUARY = ['vision-board-ideas', 'declutter-checklist', 'dry-january-mocktails'];

// PREVIEW_DATE=2026-12-28 npm run build shows the homepage as of that day.
const today = () => new Date(process.env.PREVIEW_DATE ?? Date.now());
const mmdd = (d: Date) => d.toISOString().slice(5, 10);
export const newYearIsOn = (now = today()) => mmdd(now) >= WINDOW.from || mmdd(now) <= WINDOW.to;

export function newYearPicks(posts: Post[], now = today()) {
  const pick = (ids: string[]) => ids.map((id) => posts.find((p) => p.id === id)).filter((p): p is Post => !!p);
  const eve = pick(EVE);
  const january = pick(JANUARY);
  // The feature leads with the party before 1 January and with fresh starts after it.
  return { eve, january, lead: now.getUTCMonth() === 11 ? eve : january };
}
