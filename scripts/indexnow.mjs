// Ping IndexNow (Bing, Yandex, Seznam, Naver, Yep...) for Berrytime and Wunderbark.
// Usage:
//   node scripts/indexnow.mjs --all                 every URL in each live sitemap
//   node scripts/indexnow.mjs --changed <from> <to> posts added/changed between two commits, plus homepages
//   node scripts/indexnow.mjs <url> [<url>...]      specific URLs
// Runs from GitHub Actions (the cloud session proxy blocks api.indexnow.org).
import { execSync } from 'node:child_process';
import { readFileSync } from 'node:fs';

const cfg = JSON.parse(readFileSync(new URL('./indexnow.json', import.meta.url)));
const sites = Object.entries(cfg).filter(([k]) => !k.startsWith('_'));
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function sitemapUrls(host) {
  const idx = await (await fetch(`https://${host}/sitemap-index.xml`)).text();
  const maps = [...idx.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
  const out = [];
  for (const m of maps) {
    const xml = await (await fetch(m)).text();
    out.push(...[...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((x) => x[1]));
  }
  return out;
}

function changedUrls(from, to) {
  const files = execSync(`git diff --name-only --diff-filter=AM ${from} ${to}`, { encoding: 'utf8' })
    .split('\n').filter(Boolean);
  const urls = [];
  for (const [site, { host }] of sites) {
    const posts = files
      .map((f) => f.match(new RegExp(`^sites/${site}/src/content/posts/(.+)\\.md$`)))
      .filter(Boolean).map((m) => `https://${host}/${m[1]}/`);
    if (posts.length) urls.push(`https://${host}/`, ...posts);
  }
  return urls;
}

async function waitLive(url, tries = 20) {
  for (let i = 0; i < tries; i++) {
    const r = await fetch(url, { method: 'GET', redirect: 'follow' }).catch(() => null);
    if (r && r.status === 200) return true;
    await sleep(30000);
  }
  return false;
}

const args = process.argv.slice(2);
let urls;
if (args[0] === '--all') {
  urls = (await Promise.all(sites.map(([, s]) => sitemapUrls(s.host)))).flat();
} else if (args[0] === '--changed') {
  urls = changedUrls(args[1], args[2]);
} else {
  urls = args;
}
if (!urls.length) { console.log('No URLs to submit.'); process.exit(0); }

let failed = false;
for (const [, { host, key }] of sites) {
  const list = [...new Set(urls.filter((u) => new URL(u).host === host))];
  if (!list.length) continue;
  // Make sure the key file and new pages are deployed before pinging.
  if (!(await waitLive(`https://${host}/${key}.txt`))) { console.error(`${host}: key file not live`); failed = true; continue; }
  if (args[0] === '--changed') for (const u of list) if (!(await waitLive(u))) console.error(`${u}: not live yet`);
  const res = await fetch('https://api.indexnow.org/indexnow', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
    body: JSON.stringify({ host, key, keyLocation: `https://${host}/${key}.txt`, urlList: list }),
  });
  console.log(`${host}: ${res.status} for ${list.length} URLs`);
  list.forEach((u) => console.log(`  ${u}`));
  if (res.status !== 200 && res.status !== 202) failed = true;
}
process.exit(failed ? 1 : 0);
