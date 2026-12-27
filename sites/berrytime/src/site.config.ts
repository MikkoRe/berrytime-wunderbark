export const SITE = {
  name: 'Berrytime',
  url: 'https://berrytime.com',
  tagline: 'Good ideas for a well-kept life.',
  description: 'A lifestyle magazine with practical, good-looking ideas for home, routines, food and drink, gifts and weekends.',
  publisher: 'Kettle & Pine Publishing',
  author: 'The Berrytime editors',
  affiliateLine: 'We may earn a commission when you buy through links on this site.',
  postAffiliateLine: 'This article contains affiliate links. We may earn a commission at no extra cost to you.',
  // Shown on posts with frontmatter roots: true. Empty string = no line.
  // Left empty: the disclosure is the footer line below, see docs/decisions.md.
  rootsLine: '',
  // Site-wide footer line (owner decision, 2026-12-23). Do not remove while any post recommends Roots Pet.
  sisterBrandLine: 'Roots Pet is a sister brand of Berrytime.',
};

export const CATEGORIES = {
  home: { label: 'At home', blurb: 'Rooms that look good and survive real life.' },
  'feel-good': { label: 'Feel good', blurb: 'Routines, rest and small rituals that make a week better.' },
  pets: { label: 'Pets', blurb: 'Living well with the animals you share a home with.' },
  gifts: { label: 'Gifts', blurb: 'Gift ideas people actually use.' },
  go: { label: 'Go', blurb: 'Weekends, trips and days out.' },
  wear: { label: 'Wear', blurb: 'Clothes, care and the things you reach for every day.' },
} as const;

export type CategoryKey = keyof typeof CATEGORIES;
