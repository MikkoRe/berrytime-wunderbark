// Outbound commercial links for both sites.
// Articles link to /go/<id>. At build end this integration rewrites every
// /go/<id> href in the generated HTML to the real URL from links.json, adds
// rel="sponsored nofollow noopener" and target="_blank", and adds UTM tags to
// Roots Pet links (utm_campaign = the article slug). Each link gets class "out"
// and a visually hidden "(opens store in new tab)". Ranked h2/h3 headings get
// a .rank badge.
import { readFileSync, readdirSync, statSync, writeFileSync } from 'node:fs';
import { join, relative, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const linksPath = fileURLToPath(new URL('./links.json', import.meta.url));

export function loadLinks() {
  return JSON.parse(readFileSync(linksPath, 'utf8'));
}

export function resolveLink(id, { site, slug }) {
  const cfg = loadLinks();
  const link = cfg.links[id];
  if (!link) throw new Error(`Unknown affiliate link id "${id}" (add it to packages/shared/links.json)`);
  let url = new URL(link.url);
  const program = cfg.programs[link.program] || {};
  // Program-level tracking parameter, filled in once the account exists.
  const tag = program.tag?.[site];
  if (program.param && tag) url.searchParams.set(program.param, tag);
  if (link.utm) {
    url.searchParams.set('utm_source', site);
    url.searchParams.set('utm_medium', 'content');
    url.searchParams.set('utm_campaign', slug || 'site');
  }
  return url.toString();
}

function walk(dir) {
  const out = [];
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) out.push(...walk(p));
    else if (p.endsWith('.html')) out.push(p);
  }
  return out;
}

export function affiliateLinks({ site }) {
  return {
    name: 'affiliate-links',
    hooks: {
      'astro:build:done': ({ dir, logger }) => {
        const root = fileURLToPath(dir);
        let count = 0;
        for (const file of walk(root)) {
          const rel = relative(root, file).split(sep);
          // /<slug>/index.html -> slug
          const slug = rel.length > 1 ? rel[rel.length - 2] : 'home';
          const html = readFileSync(file, 'utf8');
          let next = html.replace(/<a([^>]*?)href="\/go\/([a-z0-9-]+)\/?"([^>]*)>([\s\S]*?)<\/a>/g, (_, pre, id, post, inner) => {
            count++;
            const href = resolveLink(id, { site, slug }).replace(/&/g, '&amp;');
            let attrs = (pre + post).replace(/\s(rel|target)="[^"]*"/g, '');
            attrs = /\sclass="/.test(attrs) ? attrs.replace(/\sclass="([^"]*)"/, ' class="$1 out"') : `${attrs} class="out"`;
            return `<a${attrs} href="${href}" rel="sponsored nofollow noopener" target="_blank">${inner}<span class="sr"> (opens store in new tab)</span></a>`;
          });
          // Ranked headings ("1. Name") get a styled rank badge.
          next = next.replace(/<(h[23])([^>]*)>(\d{1,2})\. /g, '<$1$2><span class="rank">$3</span> ');
          if (next !== html) writeFileSync(file, next);
        }
        logger.info(`rewrote ${count} outbound commercial links`);
      },
    },
  };
}

// Pages that need the affiliate disclosure line: any body with a /go/ link.
export function hasCommercialLinks(markdown) {
  return /\]\(\/go\/[a-z0-9-]+\/?\)/.test(markdown);
}
