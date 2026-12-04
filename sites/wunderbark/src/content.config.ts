import { defineCollection } from 'astro:content';
import { z } from 'astro/zod';
import { glob } from 'astro/loaders';

const posts = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/posts' }),
  schema: z.object({
    title: z.string(),
    description: z.string().max(170),
    date: z.coerce.date(),
    updated: z.coerce.date().optional(),
    category: z.enum(['health', 'food', 'behavior', 'training', 'gear']),
    keyword: z.string(),
    kicker: z.string(),
    dek: z.string(),
    quickAnswer: z.string(),
    health: z.boolean().default(false),
    roots: z.boolean().default(false),
    calendarDate: z.coerce.date().optional(),
    topPick: z.object({
      name: z.string(),
      link: z.string(),
      bestFor: z.string(),
      retailer: z.string(),
      facts: z.array(z.string()).max(4),
    }).optional(),
    featured: z.boolean().default(false),
    faqs: z.array(z.object({ q: z.string(), a: z.string() })).default([]),
  }),
});

export const collections = { posts };
