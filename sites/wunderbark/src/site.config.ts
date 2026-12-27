export const SITE = {
  name: 'Wunderbark',
  url: 'https://wunderbark.com',
  tagline: 'Everything for the dog who is family.',
  description: 'Plain-spoken answers on dog health, food, behavior, training and gear, written like a friend who reads the studies.',
  publisher: 'Kettle & Pine Publishing',
  author: 'The Wunderbark team',
  affiliateLine: 'We may earn a commission when you buy through links on this site.',
  postAffiliateLine: 'This article contains affiliate links. We may earn a commission at no extra cost to you.',
  healthLine: 'General information, not a diagnosis. If something seems wrong with your dog, call your vet.',
  // Shown on posts with frontmatter roots: true. Empty string = no line.
  // Left empty: the disclosure is the footer line below, see docs/decisions.md.
  rootsLine: '',
  // Site-wide footer line (owner decision, 2026-12-23). Do not remove while any post recommends Roots Pet.
  sisterBrandLine: 'Roots Pet is a sister brand of Wunderbark.',
};

export const CATEGORIES = {
  health: { label: 'Health', blurb: 'Aging, mobility, pain and the signs worth knowing.' },
  food: { label: 'Food', blurb: 'What to feed, what to add, and what it costs.' },
  behavior: { label: 'Behavior', blurb: 'Anxiety, stress and what helps.' },
  training: { label: 'Training', blurb: 'Puppy basics that work, step by step.' },
  gear: { label: 'Gear', blurb: 'Things worth buying for life with a dog.' },
} as const;

export type CategoryKey = keyof typeof CATEGORIES;
