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

// Cut-out dogs (transparent PNG) for the homepage, category panels and footer.
// Categories without one simply render no dog.
export const dogOf = (name: string): ImageMetadata | undefined => get(`dogs/${name}.png`);

// Real product photo from the Roots Pet Shopify store. Never generate Roots packaging.
export const rootsPhoto = get('roots/roots-chew.png');
export const isRootsLink = (link: string) => link.startsWith('roots');
