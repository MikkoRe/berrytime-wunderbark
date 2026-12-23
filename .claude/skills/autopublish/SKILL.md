---
name: autopublish
description: The scheduled weekday publishing run for Berrytime and Wunderbark. One new article per site per run, fully autonomous, from Notion calendar to live URL. Load when a scheduled run starts or when asked to run it by hand.
---

# Autopublish run

Goal of every run: 1 new Berrytime post and 1 new Wunderbark post, live, checked and logged. Runs Monday to Friday, so 5 per site per week. Mikko is not in the loop. Only stop for a real blocker (see the end).

Weekly upkeep (skill updates, audits, site health) is the Sunday `maintenance` run; this run only publishes.

Load first: `site-writing`, `ai-tells`, `site-seo`, `publishing`, the voice skill for each site, `affiliate-ops` if you add links, `impeccable` for the design check.

## 0. Set up

1. Work in the repo checkout (clone `MikkoRe/berrytime-wunderbark` if missing). `git pull origin main`. `npm ci`.
2. Make sure no other session is mid-push: `git log -1 --format=%cr origin/main`. If a commit landed under 10 minutes ago, wait 5 minutes and pull again.

## 1. Pick topics (Notion Content Calendar)

Data source `collection://42cb33df-002d-815e-a527-000b36f1024b`.

- For each site take the row with Status `Idea` and the earliest Publish date (then earliest Week). Skip rows whose slug already exists in `sites/<site>/src/content/posts/`.
- Set the row to `Drafting` straight away so a parallel run can't take it.
- Berrytime is a general lifestyle magazine. About 4 in 5 Berrytime posts are non-pet (home, feel-good, food and drink, gifts, go, wear); about 1 in 5 in the `pets` category. Count the last 5 published Berrytime posts and pick accordingly, skipping a pet row if needed. No dogs in a non-pet title or dek.
- Wunderbark: dog care and lifestyle, any pillar.
- **Replenish:** if either site has fewer than 10 `Idea` rows left, add 10 new rows for it this run (step 2 tools, KD under 30, no duplicates of existing slugs or keywords). Fill Title, Site, Target keyword, Volume, KD, Pillar, Status Idea, Publish date (next free weekday slots), Affiliate slot, Roots slot, Notes.

## 2. Research

- OpenSEO: `get_keyword_metrics` for the target keyword, `get_serp_results` (US, English) for intent, top-10 angles and People Also Ask. Stay well under 2,000 credits per run; if a step would exceed that, skip it and use Ubersuggest instead.
- Ubersuggest `keyword_suggestions` / `serp_analysis` as a second source.
- Read the top 3 ranking pages (WebFetch or Firecrawl) to find what they miss. Facts that could change (prices, product availability, recalls, guidelines) must be checked on a primary source this run.

## 3. Write

Follow `site-writing` exactly. Non-negotiables:

- Frontmatter like existing posts (title, description, date = today, calendarDate, category, keyword, kicker, dek, quickAnswer, faqs; `health: true` for health topics; `topPick` where the post has a pick card).
- Roots Pet: when the topic covers products or ingredients Roots sells, Roots is the #1 pick. Verified facts only, from the Roots facts in `site-writing`. Never in title or H1. Max one mention. The sister brand line in the footer is the disclosure (decided 2026-12-23): add nothing in the post, never remove the footer line, and don't skip Roots-relevant rows because of it.
- Berrytime and Wunderbark never link to or mention each other.
- Affiliate links only via `/go/<id>`; add new ids to `packages/shared/links.json` (unknown ids fail the build).
- No em dashes. No invented stats, studies, quotes or testing claims.
- 2 to 4 internal links to published posts on the same site, and add a link to the new post from 1 or 2 older posts.

## 3b. AI-tell pass, then SEO check

Order is fixed: our writing rules (step 3), then the AI-tell pass, then SEO. Do it for each post.

1. **AI tells.** Follow `.claude/skills/ai-tells/SKILL.md` on body, dek, quickAnswer and FAQ answers, including the comparison with the last 5 posts on the same site and the fact check. Its House rules win: our rules first, zero em dashes, never ask, source or cut facts, leave title, description, slug, H2s and keyword fields alone, never touch Roots entries, `/go/` links or disclosures.
2. **SEO check.** Then run `site-seo` "Per article" on the edited draft: keyword in title, first paragraph, one H2 and description; title under 60 chars; description 140 to 160; H2s match how people search. If the pass removed a keyword from the first paragraph or an H2, put it back in natural wording.

## 4. Images (Higgsfield)

- 3 per post: `hero.jpg` (16:9 or 3:2), `a.jpg`, `b.jpg`. Match the site's existing photo style (look at 2 existing heroes first). No text, logos or real brand packaging in images. Real Roots product photo only from `src/assets/roots/`.
- Berrytime dog rule (Mikko 2026-12-06): outside the Pets category, most photos have no dog. A dog may appear in at most 1 of a post's 3 photos, and only where it feels natural and adds coziness (a dog asleep on a sofa in a home post). Never a dog in every photo, never the dog as the subject. Pets posts may show dogs freely. Wunderbark is unaffected. Write this into each Berrytime prompt explicitly ("no dog" or "a dog resting in the background").
- Generate with Higgsfield `generate_image_batch`, model `gpt_image_2_6`, quality high, 2k. Budget about 6 credits per post. Wait with `jobs_wait`.
- Download with curl (this environment allows `d8j0ntlcm91z4.cloudfront.net`). Resize to max 1800 px wide, JPEG quality about 84, under 400 KB (Pillow is fine).
- Paths: `sites/<site>/src/assets/posts/<slug>/hero.jpg` (picked up by `src/lib/images.ts`), in-body as `![alt](../../assets/posts/<slug>/a.jpg)`. Alt text for the hero in `src/lib/image-alts.json`.
- If the download is blocked (proxy 403), publish without images: CSS covers stand in. Log it in the Notion row Notes as `images pending` and carry on.

## 5. Check

All must pass before pushing:

1. `npm run check:copy` (em dashes, banned phrases, Roots rules).
2. `npm run build`.
3. Visual QA: `npx astro preview` per site (or serve `dist`), Playwright screenshots of the new post at 1440 and 390 wide plus the homepage. Look at them: hero loads, no layout break, table fits on mobile, pick card renders, no lorem or placeholder text.
4. Impeccable: run the `impeccable` critique checks on the new post page only (typography, hierarchy, spacing, contrast). Fix anything material.
5. Reread the post once as an editor: claims sourced, no AI tells crept back in after the SEO fixes, keyword in title, first paragraph, one H2; title under 60 chars; description 140 to 160.

If a check fails and you can't fix it in two tries, drop that post (set its row back to `Idea` with a note) and still ship the other site.

## 6. Ship

- One commit per run: `Publish: <berrytime slug>, <wunderbark slug>`. `git push origin main` (auto-deploys both Pages projects). If the push is rejected, `git pull --rebase origin main` and push again.
- Wait about 3 minutes, then fetch both live URLs and confirm 200 and the new title (Firecrawl scrape with `maxAge: 0` if direct fetch is blocked).
- IndexNow is automatic: the GitHub Action `.github/workflows/indexnow.yml` runs on every push to main that touches posts, waits for the deploy, and pings api.indexnow.org with the new or changed post URLs plus both homepages (`scripts/indexnow.mjs`, keys in `scripts/indexnow.json`). Never use the OpenSEO IndexNow tool: its account belongs to Roots (Mikko 2026-12-07, no Roots link). Check the run succeeded: `gh api 'repos/MikkoRe/berrytime-wunderbark/actions/workflows/indexnow.yml/runs?per_page=1' --jq '.workflow_runs[0] | .status + " " + (.conclusion // "")'`. If it failed, read its log and fix; the cloud proxy blocks api.indexnow.org, so don't call it from the session.
- Notion row: Status `Published`, Publish date = today, Notes = live URL plus anything flagged.

## 7. Report

End with one short summary (both titles, URLs, credits used, anything flagged). Do not message Mikko unless there is a blocker.

Affiliate programs are parked (Mikko 2026-12-09) until he says otherwise: do not flag missing affiliate programs, unapplied brands or sign-ups in the summary or Notion notes. Keep linking products via `/go/<id>` with plain brand URLs as usual.

## Real blockers (stop and tell Mikko)

- Build broken on `main` by something you didn't change and can't fix in 15 minutes.
- Git push permission denied, Notion or OpenSEO connector signed out.
- Higgsfield out of credits (publish without images first, then report).
- Any change that would need a decision already reserved to Mikko (Roots disclosure, cross-site links, new affiliate program sign-ups, spending money).
