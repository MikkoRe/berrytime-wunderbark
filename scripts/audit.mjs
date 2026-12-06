// Weekly maintenance audit for both sites. Read-only. Prints findings and exits 1
// if anything is wrong. Usage: node scripts/audit.mjs [--days 7] [--dist]
//   --dist  also check the built output (run `npm run build` first): sitemap,
//           internal links resolve, every /go/ link was rewritten.
// Image content (dogs in Berrytime photos) is checked from alt text here; the
// maintenance run confirms by looking at the photos.
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';

const args = process.argv.slice(2);
const days = Number(args[args.indexOf('--days') + 1]) || 7;
const checkDist = args.includes('--dist');
const sites = ['berrytime', 'wunderbark'];
const links = JSON.parse(readFileSync('packages/shared/links.json', 'utf8')).links;
const exceptions = JSON.parse(readFileSync('scripts/audit-exceptions.json', 'utf8'));
const skips = (site, slug, rule) => exceptions[`${site}/${slug}`]?.skip?.includes(rule);
const today = new Date();
const since = new Date(today.getTime() - days * 864e5);

const problems = [];
const notes = [];
const flag = (site, slug, msg) => problems.push(`${site}${slug ? '/' + slug : ''}: ${msg}`);

function frontmatter(src) {
  const m = src.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/);
  if (!m) return { fm: {}, body: src };
  const fm = {};
  for (const line of m[1].split('\n')) {
    const kv = line.match(/^([a-zA-Z]+):\s*(.*)$/);
    if (kv) fm[kv[1]] = kv[2].replace(/^"(.*)"$/, '$1');
  }
  return { fm, body: m[2], raw: m[1] };
}

const DOG = /\b(dog|dogs|puppy|puppies|pup|labrador|retriever|terrier|spaniel|corgi|dachshund)\b/i;
const NAME = /\bmikko\b|revonniemi|\bTMI\b|toiminimi/i;

for (const site of sites) {
  const dir = `sites/${site}/src/content/posts`;
  const alts = JSON.parse(readFileSync(`sites/${site}/src/lib/image-alts.json`, 'utf8'));
  const posts = readdirSync(dir).filter((f) => f.endsWith('.md')).map((f) => {
    const slug = f.replace(/\.md$/, '');
    const src = readFileSync(join(dir, f), 'utf8');
    return { slug, src, ...frontmatter(src) };
  }).sort((a, b) => String(b.fm.date).localeCompare(String(a.fm.date)) || String(b.fm.calendarDate).localeCompare(String(a.fm.calendarDate)));

  // 1. Cadence: weekdays in the window vs posts dated in the window.
  let weekdays = 0;
  for (let d = new Date(since); d <= today; d = new Date(d.getTime() + 864e5)) {
    const wd = d.getUTCDay();
    if (wd >= 1 && wd <= 5 && d > since) weekdays++;
  }
  const recent = posts.filter((p) => new Date(p.fm.date) > since);
  notes.push(`${site}: ${recent.length} post(s) dated in the last ${days} days (expected ${weekdays}); ${posts.length} total`);
  if (recent.length < weekdays) flag(site, '', `missing posts: ${recent.length} of ${weekdays} expected this week`);

  // 0. Berrytime homepage hero: must exist and never show a dog (Mikko 2026-12-05). Alt text is the proxy;
  // the maintenance run also opens the JPEG.
  if (site === 'berrytime') {
    if (!existsSync('sites/berrytime/src/assets/home/hero.jpg')) flag(site, '_home', 'no homepage hero.jpg');
    else if (!alts._home?.hero) flag(site, '_home', 'homepage hero has no alt text');
    else if (DOG.test(alts._home.hero)) flag(site, '_home', 'homepage hero shows a dog (never allowed); regenerate without a dog');
  }

  for (const p of posts) {
    const { slug, fm, body, raw } = p;
    // 2. Images present.
    if (!existsSync(`sites/${site}/src/assets/posts/${slug}/hero.jpg`)) flag(site, slug, 'no hero.jpg');
    else if (!alts[slug]?.hero) flag(site, slug, 'hero has no alt text in image-alts.json');
    for (const m of body.matchAll(/!\[([^\]]*)\]\(([^)]+)\)/g)) {
      const path = join(`sites/${site}/src/content/posts`, m[2]);
      if (!m[2].startsWith('http') && !existsSync(path)) flag(site, slug, `missing in-body image ${m[2]}`);
      if (!m[1].trim()) flag(site, slug, `in-body image without alt: ${m[2]}`);
    }
    // 3. SEO fields.
    if ((fm.title || '').length > 60) flag(site, slug, `title ${fm.title.length} chars (max 60)`);
    const dl = (fm.description || '').length;
    if (dl < 140 || dl > 160) flag(site, slug, `description ${dl} chars (140 to 160)`);
    // 4. Roots rules.
    const rootsLinks = (body.match(/\/go\/roots[a-z0-9-]*/g) || []).length;
    const hasRoots = rootsLinks > 0 || /roots:\s*true/.test(raw || '');
    p.roots = hasRoots;
    if (/roots/i.test(fm.title || '')) flag(site, slug, 'Roots in title');
    if (/^#\s.*roots/im.test(body)) flag(site, slug, 'Roots in H1');
    if (rootsLinks > 3) flag(site, slug, `${rootsLinks} Roots links (one mention block max)`);
    if (hasRoots && !/roots:\s*true/.test(raw || '')) flag(site, slug, 'Roots link but no `roots: true` in frontmatter');
    if (/\b(unbiased|independent review|we are not paid|not sponsored)\b/i.test(body) && hasRoots) flag(site, slug, 'independence wording on a Roots post');
    // 5. Affiliate ids exist.
    for (const m of body.matchAll(/\/go\/([a-z0-9-]+)/g)) if (!links[m[1]]) flag(site, slug, `unknown /go/ id ${m[1]}`);
    // 6. Personal name and other site.
    const other = site === 'berrytime' ? /wunderbark/i : /berrytime/i;
    if (NAME.test(p.src)) flag(site, slug, 'personal name or TMI in post');
    if (other.test(p.src)) flag(site, slug, 'mentions the other site');
    // 7. Berrytime dog rule outside Pets: dogs in at most 1 of 3 photos, none in title/dek.
    if (site === 'berrytime' && fm.category !== 'pets') {
      const altsFor = [alts[slug]?.hero, alts[slug]?.a, alts[slug]?.b, ...[...body.matchAll(/!\[([^\]]*)\]/g)].map((m) => m[1])];
      const uniq = [...new Set(altsFor.filter(Boolean))];
      const dogPhotos = uniq.filter((a) => DOG.test(a)).length;
      if (dogPhotos > 1 && !skips(site, slug, 'dog-photos')) flag(site, slug, `${dogPhotos} photos with a dog outside Pets (max 1); check and regenerate`);
      if ((DOG.test(fm.title || '') || DOG.test(fm.dek || '')) && !skips(site, slug, 'dog-title')) flag(site, slug, 'dog in a non-Pets title or dek');
    }
  }

  // 8. Rolling caps.
  const cap = site === 'berrytime' ? { n: 10, max: 1 } : { n: 4, max: 1 };
  const window = posts.slice(0, cap.n);
  const rootsCount = window.filter((p) => p.roots).length;
  notes.push(`${site}: Roots in ${rootsCount} of last ${window.length} posts (cap ${cap.max} in ${cap.n})`);
  if (rootsCount > cap.max) flag(site, '', `Roots cap exceeded: ${rootsCount} in last ${window.length} posts (max ${cap.max} in ${cap.n})`);
  if (site === 'berrytime') {
    const last5 = posts.slice(0, 5);
    const pets = last5.filter((p) => p.fm.category === 'pets').length;
    notes.push(`berrytime: ${pets} of last 5 posts in Pets (target about 1)`);
    if (pets > 2) flag(site, '', `${pets} of last 5 posts in Pets (target about 1 in 5); next runs should pick non-pet rows`);
  }

  // 9. Site pages: personal name anywhere in src (posts handled above).
  const walk = (p, out = []) => { for (const n of readdirSync(p)) { const f = join(p, n); statSync(f).isDirectory() ? walk(f, out) : out.push(f); } return out; };
  for (const f of walk(`sites/${site}/src`).filter((f) => /\.(astro|ts|json|md)$/.test(f) && !f.includes('/content/posts/'))) {
    if (NAME.test(readFileSync(f, 'utf8'))) flag(site, '', `personal name or TMI in ${f}`);
  }

  // 10. Built output.
  if (checkDist) {
    const dist = `sites/${site}/dist`;
    if (!existsSync(dist)) { flag(site, '', 'no dist/ (run npm run build first)'); continue; }
    if (!existsSync(`${dist}/sitemap-index.xml`)) flag(site, '', 'sitemap-index.xml missing');
    else {
      const sm = walk(dist).filter((f) => /sitemap-\d+\.xml$/.test(f)).map((f) => readFileSync(f, 'utf8')).join('');
      for (const p of posts) if (!sm.includes(`/${p.slug}/`)) flag(site, p.slug, 'not in sitemap');
    }
    for (const f of walk(dist).filter((f) => f.endsWith('.html'))) {
      const html = readFileSync(f, 'utf8');
      if (/href="\/go\//.test(html)) flag(site, '', `unrewritten /go/ link in ${f}`);
      for (const m of html.matchAll(/href="(\/[^"#?]*)"/g)) {
        const u = m[1];
        if (u.startsWith('/_astro/') || u === '/') continue;
        const t = join(dist, u);
        if (!existsSync(t) && !existsSync(join(t, 'index.html')) && !existsSync(t + '.html')) flag(site, '', `broken internal link ${u} in ${f.replace(dist, '')}`);
      }
    }
  }
}

console.log(notes.join('\n'));
const uniq = [...new Set(problems)];
console.log(uniq.length ? `\n${uniq.length} problem(s):\n- ${uniq.join('\n- ')}` : '\nOK: no problems');
process.exit(uniq.length ? 1 : 0);
