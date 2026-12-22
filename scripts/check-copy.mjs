// Fails on em/en dashes and banned phrases in site content and pages.
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';

const roots = ['sites/berrytime/src', 'sites/wunderbark/src', '.claude/skills', 'docs', 'README.md'];
const exts = /\.(md|mdx|astro|ts|mjs|json)$/;
const rules = [
  { re: /[—–]/, msg: 'em or en dash' },
  { re: /\bwe tested\b|\bhands-on test|\bin our lab\b/i, msg: 'testing claim (only if a person actually tested)' },
  { re: /\bfur ?baby\b|\bpawfect\b/i, msg: 'banned pun' },
  { re: /\b(cures?|heals?|prevents?)\b[^.\n]{0,60}\b(cancer|arthritis|disease|infection)/i, msg: 'disease claim' },
  { re: /\bactive ingredient/i, msg: '"active" for Roots ingredients' },
  { re: /sister site/i, msg: 'cross-site mention' },
];

const files = [];
const walk = (p) => {
  const st = statSync(p);
  if (st.isDirectory()) for (const f of readdirSync(p)) walk(join(p, f));
  else if (exts.test(p)) files.push(p);
};
roots.forEach((r) => { try { walk(r); } catch {} });

let bad = 0;
for (const f of files) {
  if (f.endsWith('check-copy.mjs') || f.includes('skills/impeccable/') || f.includes('skills/ai-tells/')) continue; // vendored, upstream text; ai-tells quotes the banned patterns
  readFileSync(f, 'utf8').split('\n').forEach((line, i) => {
    const other = f.startsWith('sites/berrytime/') ? /wunderbark/i : f.startsWith('sites/wunderbark/') ? /berrytime/i : null;
    if (other && other.test(line)) { bad++; console.log(`${f}:${i + 1}  mentions the other site: ${line.trim().slice(0, 120)}`); }
    for (const { re, msg, all } of rules) {
      if (!all && !f.startsWith('sites/')) continue;
      if (re.test(line) && !/check-copy: ignore/.test(line)) {
        bad++;
        console.log(`${f}:${i + 1}  ${msg}: ${line.trim().slice(0, 120)}`);
      }
    }
  });
}
console.log(bad ? `\n${bad} issue(s) in ${files.length} files` : `OK: ${files.length} files clean`);
process.exit(bad ? 1 : 0);
