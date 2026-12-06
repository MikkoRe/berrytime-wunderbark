# Maintenance log

Weekly run, newest first. Runbook: `.claude/skills/maintenance/SKILL.md`.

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
