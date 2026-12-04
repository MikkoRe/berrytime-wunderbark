import type { ImageMetadata } from 'astro';
import alts from './image-alts.json';

// Every photo under src/assets; Astro optimizes them at build (WebP, sized srcset).
const files = import.meta.glob<{ default: ImageMetadata }>('../assets/**/*.{jpg,png}', { eager: true });
const get = (p: string) => files[`../assets/${p}`]?.default;
const altMap = alts as Record<string, Record<string, string>>;

export interface Photo { src: ImageMetadata; alt: string }

export function heroOf(id: string): Photo | undefined {
  const src = get(`posts/${id}/hero.jpg`);
  return src ? { src, alt: altMap[id]?.hero ?? '' } : undefined;
}

export function homeHero(): Photo | undefined {
  const src = get('home/hero.jpg');
  return src ? { src, alt: altMap._home?.hero ?? '' } : undefined;
}

// Real product photo from the Roots Pet Shopify store. Never generate Roots packaging.
export const rootsPhoto = get('roots/roots-chew.png');
export const isRootsLink = (link: string) => link.startsWith('roots');
