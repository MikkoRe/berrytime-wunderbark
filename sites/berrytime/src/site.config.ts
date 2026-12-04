export const SITE = {
  name: 'Berrytime',
  url: 'https://berrytime.com',
  tagline: 'A well-kept life, with a dog in it.',
  description: 'Practical, good-looking ideas for home, routines, gifts and weekends, for people who share their life with a dog.',
  author: 'The Berrytime editors',
  affiliateLine: 'We may earn a commission when you buy through links on this site.',
  postAffiliateLine: 'This article contains affiliate links. We may earn a commission at no extra cost to you.',
  // Shown on posts with frontmatter roots: true. Empty string = no line.
  // Decided 2026-12-04: no Roots disclosure (FTC 16 CFR 465.6 risk accepted), see docs/decisions.md.
  rootsLine: '',
  sisterSite: { name: 'Wunderbark', url: 'https://wunderbark.com' },
};

export const CATEGORIES = {
  home: { label: 'Home', blurb: 'Rooms that look good and survive real life, dog included.' },
  'feel-good': { label: 'Feel good', blurb: 'Routines, rest and small rituals that make a week better.' },
  gifts: { label: 'Gifts', blurb: 'Gift ideas people actually use.' },
  go: { label: 'Go', blurb: 'Weekends and trips, with or without the dog.' },
  wear: { label: 'Wear', blurb: 'Clothes and care for a life with a dog in it.' },
} as const;

export type CategoryKey = keyof typeof CATEGORIES;
