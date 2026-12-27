# Maintenance log

Weekly run, newest first. Runbook: `.claude/skills/maintenance/SKILL.md`.

## 2026-12-27 (06:35 UTC)

- Upstream: Impeccable adopted 6e77654 (skill 4.13.21, script 0.1.56): alignment measuring step in critique, design-sidecar stamp command, Turkish casing note, Pi and DeepSeek hook docs, Windows fixes, launcher checksums. One line now stops new design work when the engine asks for an update; it does not touch publishing or maintenance. License unchanged (Apache 2.0); nothing runs on its own. Re-test: `impeccable detect` on spring-cleaning-checklist gives 1 flat-type-hierarchy note (h2 21px, h3 25px, body 19px; first check since the 23 Dec Berrytime redesign, design left as is) and best-dog-food-for-picky-eaters gives 0.
- AI-tells: synced to catalog revision 1f86a54f. Added hedge-stack row, only-I-know setups (titles and headings included), exceptions for fair contrasts and question headings, "cut sentences that do no job". Left out the hooks, outreach and exempt-lines sections (see SOURCE.md). No conflict with house rules.
- npm: astro 7.5.2 to 7.5.3 plus transitive bumps. New advisories (2 high in domutils, 3 moderate from css-what, build time only via svgo) fixed with `overrides` to domutils 4.1.2 and css-what 8.1.0; `npm audit --omit=dev` now reports 0. Build output with the overrides is identical to the build without them, and screenshots (both homepages and one post per site, 1440 and 390) are pixel-identical. Drop the overrides once svgo ships them. Fontsource 6 tried on a scratch copy and held: Figtree no longer draws the arrow in Wunderbark's "See it at" buttons the same way. Stay on 5.3.1.
- Publishing: task enabled, last run succeeded; one post per site every weekday Mon 21 to Fri 25 Dec, plus the holiday, New Year and skin-and-coat posts of 23 Dec (20 Berrytime, 21 Wunderbark dated this week). Audit fixes: two Wunderbark descriptions over 160 characters (can-dogs-eat-ham, christmas-puppy) and the owner's first name removed from a code comment in both site.config.ts files (never visible on the sites). Audit clean after. Roots: Wunderbark 1 of last 4, Berrytime 0 of 10. Pets: 1 of last 5 Berrytime posts.
- Photos: all 123 of the week's images looked at. Berrytime homepage hero has no dog, no dogs outside Pets this week. No text, logos or brand packaging seen.
- Calendar: no Drafting or Editing rows, no images pending. Idea rows Berrytime 21, Wunderbark 29 (plus one Maintenance row each).
- Live (Firecrawl, cache bypassed, before this push): both homepages, both /new-year/ pages, all 41 posts dated this week and both sitemap indexes 200 with the right titles; 16 sampled images 200 image/webp. The New Year homepage feature shows on both sites. Cloudflare Pages: latest production deploys (6da0024) succeeded on both projects.
- Affiliate destinations: 201 URLs; 121 retailer search URLs skipped (no 404 risk). The other 80 via Firecrawl: all 200, no changes needed.
- IndexNow: all 11 push runs this week success. Full resubmit dispatched after this push.
- Higgsfield: 294.5 credits. Last 7 days about 299 spent, mostly the one-off holiday and New Year batches; at the normal 60 a week that is about 4.9 weeks, and the monthly grant resets around 17 Jan. 0 used this run. OpenSEO: 133 credits left, about one normal run; Ubersuggest is signed in with 150 reports a day, so the autopublish runbook now says to switch to it when OpenSEO is under 50. Firecrawl about 140 credits.

## 2026-12-20 (06:40 UTC)

- Upstream: no-ai-slop 000650b, upstream HEAD same, nothing to do. Impeccable adopted ba1ff6f (skill 4.13.16, script 0.1.51): reference files now single-quote page text in shell commands, the manual-edit applier only edits files inside the repo root, the launcher refuses an IMPECCABLE_BIN that loops back into itself, Vue support in live previews, Grok TUI hook docs removed. License unchanged (Apache 2.0); no hooks, telemetry or auto-run scripts added; no conflict with house overrides. Re-test: `impeccable detect` runs on low-light-houseplants (0 findings, 3 advisory hard-offset-shadow notes, intended) and puppy-training-treats (0 findings, 1 advisory stripes note), same as last week.
- npm: astro 7.5.1 to 7.5.2 plus transitive patch/minor bumps (vite plugin, babel, oxc). Build, dist audit and screenshots (both homepages and one post per site, 1440 and 390) pixel-identical except a lazy-loaded image caught at a different moment. `npm audit --omit=dev`: same 4 moderate (css-what via svgo, build time only, fix is an astro downgrade), skipped.
- Publishing: task enabled, last run succeeded; 5 posts per site Mon 14 to Fri 18 Dec, each deployed. Audit clean. Roots: Wunderbark 1 of last 4, Berrytime 0 of 10. Pets share: 1 of last 5 Berrytime posts (pet-friendly-couch), on target.
- Photos: Berrytime homepage hero has no dog. Dogs in 1 of 3 photos in best-candles, galentines-day-ideas and low-light-houseplants (allowed, but 3 of the 4 non-pet posts this week have one; next runs should lean dog-free outside Pets). No text, logos or brand packaging. Wunderbark fine.
- Calendar: no Drafting rows, no images pending. Idea rows Berrytime 27, Wunderbark 36.
- Live (Firecrawl, maxAge 0): both homepages, all 10 posts and both sitemap indexes 200 with the right titles; sampled images 200 image/webp. Cloudflare Pages: latest production deploys (b42194c) succeeded on both projects.
- Affiliate destinations: 153 URLs; 97 retailer search URLs skipped (no 404 risk). The other 56 via Firecrawl: all 200, products live, no changes needed.
- IndexNow: 5 push runs this week all success. Full resubmit dispatched after this push.
- Higgsfield: 593.5 credits (monthly 600 grant reset on 17 Dec); last 7 days 60 spent. About 9.9 weeks left. 0 used this run. Firecrawl about 72 credits.

## 2026-12-13 (06:35 UTC)

- Upstream: no-ai-slop 000650b, upstream HEAD same, nothing to do. Impeccable adopted 6a5c946 (skill 4.13.8, script 0.1.42): SKILL.md compacted, critique, document, live and polish references rewritten, foundations reference removed, launcher gained an opt-in Codex hook offer (asks first, never runs on its own, Codex only). License unchanged (Apache 2.0); no conflict with house overrides. Re-test: `impeccable detect` runs on valentines-gifts-for-her and best-dog-food-for-small-dogs. Berrytime 0 findings plus 4 advisory hard-offset-shadow notes (intended design). Wunderbark 1 cramped-padding note on the FAQ `<details>` and 1 advisory stripes note; design unchanged, new-version noise, not acted on.
- npm: astro 7.4.14 to 7.5.1, @astrojs/sitemap 3.7.8, four fontsource patch bumps. Build, dist audit and screenshots (both homepages and one post per site, 1440 and 390) match; the only pixel diffs are the headline highlight animation caught at a different frame. `npm audit --omit=dev`: 4 moderate (css-what via svgo via astro, build time only); the only fix offered is a downgrade to astro 5, so skipped.
- Publishing: task enabled, all five weekday runs succeeded, 5 posts per site Mon 7 to Fri 11 Dec, each deployed. Audit clean. Roots: Wunderbark 1 of last 4 (hip-and-joint), Berrytime 0 of 10.
- Photos: Berrytime homepage hero has no dog. Dogs in 1 of 3 photos in hygge-meaning, valentines-gifts-for-him and sunday-reset (allowed); none in the other two. No text, logos or brand packaging. Wunderbark fine.
- Calendar: no Drafting rows, no images pending. Idea rows Berrytime 26 (about 12 non-pet), Wunderbark 41.
- Pets share: 0 of last 5 Berrytime posts (target about 1). Next autopublish runs should pick one Pets row this week.
- Live (Firecrawl, maxAge 0): both homepages, all 10 posts of the week and both sitemap indexes 200 with the right titles; 4 sampled images 200 image/webp. Cloudflare Pages: latest production deploys (8534ffc) succeeded on both projects.
- Affiliate destinations: 114 ids; 82 Amazon or Chewy search URLs (blocked by the proxy, no 404 risk). 32 others via Firecrawl: all 200 except trynom.com (DNS gone). Updated nom-nom to nomnomnow.com, and three redirecting homepages to their canonical domains: barkbox to bark.co, fi to fitracking.com, ollie to ollie.com. Ember mug and Instax Amazon product pages live.
- IndexNow: 4 push runs this week all success. Full resubmit dispatched after this push.
- Higgsfield: 264 credits; last 7 days 62 spent (30 images). About 4.3 weeks left. 0 used this run. Firecrawl about 52 credits.

## 2026-12-06 (first run, 13:20 UTC)

- Upstream: no-ai-slop 000650b, upstream HEAD same, nothing to do. Impeccable upstream 2c8eadf: 100+ commits, all CLI, Live, hooks and Loop; zero changes under plugin/skills/impeccable, plugin/agents, LICENSE, NOTICE.md. Pin moved to 2c8eadf, files unchanged.
- npm: all packages current (astro 7.4.14), 0 vulnerabilities. `npm outdated` shows `shared MISSING`: false positive, it compares our workspace package with an unrelated public package of the same name.
- Audit: fixed the 8 baseline SEO lengths (7 descriptions now 141 to 155 chars; dog-hair couch title now "How to Get Dog Hair Off the Couch, for Good", 43 chars). Audit clean.
- Photo check (contact sheets of all 60 post photos): Berrytime best-walking-pads (feel-good) had dogs in 2 of 3 photos; the audit missed it because the hero alt text has no dog. Regenerated the hero without a dog (2 credits); dog photo in the "With a dog in the house" section kept. No text, logos or brand packaging found. Wunderbark fine.
- Calendar: no Drafting rows, no images pending; Idea rows Berrytime 23, Wunderbark 46. Publishing task enabled, first run Mon 7 Dec 05:47 Helsinki.
- Pets share: 2 of last 5 Berrytime posts (target about 1). Next autopublish runs should pick non-Pets rows.
- Observation, not changed: Berrytime homepage hero shows a dog asleep on a rug. Not covered by the audit rules; left as is.
  - Correction 13:30 UTC: wrong. The live hero (home/hero.jpg, placed 21e4f70) is a living room with a yellow armchair and no dog, checked in the repo file and a live Firecrawl screenshot. The audit and runbook now check the homepage hero for dogs.
- Affiliate links: 80 ids; the cloud proxy blocks all retailer hosts. Amazon and Chewy ids are search URLs, brand ids are homepages, so no product 404 risk. Roots link checked via Firecrawl.
- Higgsfield: 324 credits after this run (2 used). Launch week burn was one-off; at normal 60 a week, about 5.4 weeks left.

## 2026-12-06 (setup, no run yet)

- Pins: no-ai-slop 000650b (upstream HEAD same). Impeccable 63469aa; upstream HEAD now 2c8eadf, first Sunday run reviews it.
- Audit baseline (`node scripts/audit.mjs`): 8 SEO length issues (7 descriptions under 140 or over 160, 1 title at 63 chars). First run fixes them.
- Launch posts with dogs in Berrytime photos recorded in `scripts/audit-exceptions.json`.
- Higgsfield: 326 credits, about 5 weeks at 60 a week.
