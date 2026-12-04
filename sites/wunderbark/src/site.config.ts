export const SITE = {
  name: 'Wunderbark',
  url: 'https://wunderbark.com',
  tagline: 'Everything for the dog who is family.',
  description: 'Plain-spoken answers on dog health, food, behavior, training and gear, written like a friend who reads the studies.',
  author: 'The Wunderbark team',
  affiliateLine: 'We may earn a commission when you buy through links on this site.',
  postAffiliateLine: 'This article contains affiliate links. We may earn a commission at no extra cost to you.',
  healthLine: 'General information, not a diagnosis. If something seems wrong with your dog, call your vet.',
  // Shown on posts with frontmatter roots: true. Empty string = no line.
  // Decided 2026-12-04: no Roots disclosure (FTC 16 CFR 465.6 risk accepted), see docs/decisions.md.
  rootsLine: '',
  sisterSite: { name: 'Berrytime', url: 'https://berrytime.com' },
};

export const CATEGORIES = {
  health: { label: 'Health', blurb: 'Aging, mobility, pain and the signs worth knowing.' },
  food: { label: 'Food', blurb: 'What to feed, what to add, and what it costs.' },
  behavior: { label: 'Behavior', blurb: 'Anxiety, stress and what helps.' },
  training: { label: 'Training', blurb: 'Puppy basics that work, step by step.' },
  gear: { label: 'Gear', blurb: 'Things worth buying for life with a dog.' },
} as const;

export type CategoryKey = keyof typeof CATEGORIES;
