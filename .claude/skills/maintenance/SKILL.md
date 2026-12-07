---
name: maintenance
description: Weekly hands-off maintenance for Berrytime and Wunderbark. Updates vendored skills (no-ai-slop, Impeccable) and npm packages safely, audits the week's autopublish runs, checks site health and Higgsfield credits, fixes what it can. Load when the Sunday maintenance run starts or when asked to run it by hand.
---

# Weekly maintenance run

Mikko wants zero maintenance work. This run keeps the tooling current, makes sure the publishing runs follow the rules, and fixes problems itself. It contacts Mikko only for the items under "Needs Mikko". Everything else is fixed and logged silently.

Load as needed: `autopublish`, `site-writing`, `site-seo`, `publishing`, `affiliate-ops`, the voice skills, `no-ai-slop`, `impeccable`.

## Hard limits (never cross)

- Never change the content strategy, categories, cadence, Roots placement rules, disclosure decisions, cross-site rule or design direction. Those are Mikko's.
- Never add a site, domain, affiliate program or paid tool. Never spend money or buy credits.
- Credit budget per run: Higgsfield up to 40 credits, OpenSEO under 2,000, Firecrawl as needed for checks.
- Never edit entries in `scripts/audit-exceptions.json`; only Mikko adds them.
- Push to `main` is approved. One commit per run where possible.

## 0. Set up

1. Clone `MikkoRe/berrytime-wunderbark` if needed, `git pull origin main`, `npm ci`.
2. If a commit landed on `origin/main` under 10 minutes ago, wait 5 minutes and pull again (an autopublish run may be pushing).

## 1. Vendored skills: check upstream, adopt safely

| Skill | Upstream | Paths copied | Pin note |
|---|---|---|---|
| no-ai-slop | https://github.com/petergyang/no-ai-slop | `skills/no-ai-slop/SKILL.md`, `skills/no-ai-slop/eval.md`, `LICENSE` | `.claude/skills/no-ai-slop/VENDORED.md` |
| Impeccable | https://github.com/pbakaus/impeccable | `plugin/skills/impeccable/` -> `.claude/skills/impeccable/`, `plugin/agents/` -> `.claude/agents/`, `LICENSE`, `NOTICE.md` | `.claude/skills/impeccable/VENDORED.md` |

For each:

1. `git ls-remote <upstream> HEAD`. If the hash starts with the pinned commit, nothing to do.
2. Otherwise `git clone --filter=blob:none <upstream> /tmp/up-<name>` and `git -C /tmp/up-<name> diff <pinned>..HEAD -- <paths>`. Read the whole diff. Also read the upstream changelog or release notes if present.
3. **Conflict check.** Keep the pin and log why if any of these is true:
   - License changed away from MIT (no-ai-slop) or Apache 2.0 (Impeccable).
   - The change adds hooks, install steps, telemetry, network calls or scripts that run on their own.
   - The change would make writers break a house rule in a way our overrides in `site-writing` ("Final edit pass: no-ai-slop") do not already cover: em dashes, asking the user questions, rewriting title/description/slug/H2/keyword fields, cutting or rewording Roots entries, `/go/` links, disclosures, vet guidance or sourced facts.
   - The vendored layout changed so much that the copy paths above no longer exist.
   If the only issue is that our override text in `site-writing` or `autopublish` needs a matching tweak (a renamed mode or section), make that tweak and adopt. That is maintenance, not a strategy change.
4. **Adopt.** Copy the paths over the vendored copy (keep our `VENDORED.md`), then re-test:
   - no-ai-slop: run it in Detect mode on the newest post of each site. The findings must not ask for anything the house overrides forbid. Then run Edit mode on one paragraph and check `npm run check:copy` still passes on the result (discard the edit afterwards).
   - Impeccable: `npm run build`, then `.claude/skills/impeccable/scripts/impeccable detect sites/<site>/dist/<newest-slug>/index.html` for one post per site. The command must run; compare findings with the last log entry. New findings on unchanged pages are noise from the new version, not regressions; note them.
   - `npm run check:copy` must pass (it skips the Impeccable folder; upstream text with dashes is fine there).
5. Update `VENDORED.md`: new short hash, date, one line on what changed.
6. If adoption fails the re-test, revert to the pinned files and log why.

## 2. npm packages

1. `npm outdated --workspaces` and `npm audit --omit=dev`.
2. Patch and minor updates within the ranges: `npm update`, then `npm run build`, `node scripts/audit.mjs --dist`, Playwright screenshots of both homepages and one post per site at 1440 and 390 wide. Compare with the previous run's look (layout, fonts, images). Keep if all good, else revert `package-lock.json`.
3. Major updates (for example Astro): try once on a scratch branch. Read the migration guide. Ship only if build, audit and screenshots pass with no visible change. Otherwise stay on the current major and log it. After 4 weeks of a pending major, list it under "Needs Mikko" only if it is a security fix.
4. High or critical `npm audit` findings in production deps: fix with the smallest version bump that resolves them.

## 3. Audit the week's publishing

1. Scheduled task "Berrytime + Wunderbark weekday publishing": with `list_triggers` confirm it is enabled and the last run did not fail. If it was auto-disabled or keeps failing, find the cause in the run sessions (`list_sessions`) and fix it in the repo. Re-enable is Mikko's (needs him).
2. Notion Content Calendar (`collection://42cb33df-002d-815e-a527-000b36f1024b`): rows stuck in `Drafting` for over a day go back to `Idea` (or get finished, if the draft is in the repo). Rows with `images pending` in Notes: generate and place the images (autopublish step 4), then clear the note. Make sure each site still has 10 or more `Idea` rows; replenish per autopublish step 1 if not.
3. `node scripts/audit.mjs`. It checks, per site: posts this week vs weekdays, hero and in-body images present with alt text, title and description lengths, Roots rules (not in title or H1, one block, `roots: true`, rolling caps 1 in 4 Wunderbark and 1 in 10 Berrytime, no independence wording), unknown `/go/` ids, personal name or TMI anywhere, mentions of the other site, Berrytime dogs outside Pets (alt text proxy, at most 1 of 3 photos, none in title or dek), Pets share of the last 5 Berrytime posts.
4. Open `sites/berrytime/src/assets/home/hero.jpg` and confirm it has no dog (hard rule: the Berrytime homepage hero never shows a dog; if it does, regenerate it without one, about 2 credits, and update `_home.hero` alt text). Look at this file, not old screenshots in project files. Then look at the photos of every post published this week (open the JPEGs). Confirm the Berrytime dog rule and that no image has text, logos or real brand packaging other than the real Roots photo.
5. Fix:
   - Missing posts: publish catch-up posts with the autopublish runbook, at most 2 per site per run, oldest calendar row first.
   - Missing or rule-breaking images: regenerate within the credit budget and replace.
   - Title, description, keyword placement: fix per `site-seo`.
   - Roots over the cap, Roots in title, extra Roots blocks, independence wording: remove the newest offending Roots block (cap beats rule 1, per `site-writing`). Keep `/go/` links and disclosures intact elsewhere.
   - Personal name, cross-site mention: remove.
   - Pets share too high: nothing to edit; add a line to the log so the next autopublish runs pick non-pet rows (autopublish already counts).
6. Rerun the audit until clean, apart from items logged as needing Mikko.

## 4. Site health

1. `npm run build` and `node scripts/audit.mjs --dist`: sitemap present and complete, internal links resolve, every `/go/` link rewritten.
2. Cloudflare (MCP, account `8bfc015ae8539ba24be8ea7f80d8559e`): latest Pages deployment for projects `berrytime` and `wunderbark` succeeded and matches `origin/main` HEAD. If a deploy failed, read its log and fix.
3. Live checks (the cloud proxy blocks the live domains, so use Firecrawl `firecrawl_scrape` with `maxAge: 0`): both homepages, every post published this week, `/sitemap-index.xml`. Confirm 200, the right title, and that images load: take the page's image URLs (`formats: ["images"]` or rawHtml) and scrape 2 of them per page. A page whose images do not load means a deploy or asset problem; fix and redeploy.
4. Affiliate destinations: for every URL in `packages/shared/links.json`, request it (curl through the proxy, or Firecrawl if blocked). For a 404, a discontinued product or an out-of-stock listing that stays out, swap to the current equivalent product per `affiliate-ops` (keep the id when it is the same product line; otherwise update the article pick and its sentence). Never add a new program.
5. IndexNow: check the week's runs of `.github/workflows/indexnow.yml` (`gh api 'repos/MikkoRe/berrytime-wunderbark/actions/workflows/indexnow.yml/runs?per_page=10'`). Every run should have conclusion `success`. Then trigger a full resubmit of both sitemaps, which also covers pages changed outside posts this week: `gh api -X POST repos/MikkoRe/berrytime-wunderbark/actions/workflows/indexnow.yml/dispatches -f ref=main -f 'inputs[mode]=all'`, and confirm that run succeeds. A failure usually means a key file is missing: `sites/<site>/public/<key>.txt` must match `scripts/indexnow.json`.
6. First Sunday of each month only: OpenSEO `run_site_audit` for both domains if it fits under 2,000 credits; fix crawl errors it finds.

## 5. Higgsfield credits

1. `balance` and `transactions` for the last 7 days. Weekly burn = credits spent in that window (normal is about 60: 10 posts at about 6 each).
2. Weeks left = balance / weekly burn (use 60 if the window had no spend).
3. If weeks left is under 2.5, that goes under "Needs Mikko" with balance, burn and the date credits run out. Never buy credits.

## 6. Log and ship

1. Append one entry to `docs/maintenance-log.md` (newest at top): date (UTC), upstream status per skill (pin kept or adopted, why), npm changes, audit findings and fixes, live check result, Higgsfield balance and weeks left, credits used this run.
2. `npm run check:copy`, `npm run build`, `node scripts/audit.mjs --dist`. Commit `Maintenance <YYYY-MM-DD>: <short summary>` and push `main`. Confirm the deploy as in step 4.2.

## 7. Report

End the run with a summary. If nothing needs Mikko, the summary's first line is exactly `Nothing needs you this week.` followed by at most 3 short lines of what was fixed. Do not ask questions.

### Needs Mikko (only these)

- Higgsfield credits under about 2.5 weeks.
- A connector signed out (Notion, OpenSEO, Higgsfield, Firecrawl, Cloudflare) or git push denied.
- The publishing scheduled task disabled, or failing 2 or more runs in a row for a cause you could not fix.
- An upstream skill update held back for a reason that needs his call (license change, a change to how writing rules work).
- A security fix that needs a major upgrade you could not ship.
- Anything that would cross a hard limit above.

Open the summary with the action he needs to take, one line each.
