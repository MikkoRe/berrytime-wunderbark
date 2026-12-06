---
name: site-writing
description: Write or edit any Berrytime or Wunderbark article. Load before drafting. Holds the Roots Pet placement rules, claim rules and article structure for both sites.
---

# Site writing

Load the site voice skill too: `berrytime-voice` or `wunderbark-voice`. Then `no-ai-slop` for the final edit pass, then `site-seo` before publishing.

Order for every article, new or edited: write with this skill and the voice skill, then the no-ai-slop pass, then the SEO check. Never skip a step and never reorder them.

## Hard rules (both sites)

- No em dashes or en dashes anywhere. `npm run check:copy` fails on them.
- No invented facts. Every product claim, price, spec or study needs a source you checked today. Prices change: prefer "check current price" over a number.
- No fake testing. Do not write "we tested", "hands-on", "in our lab" unless a person on the team actually did. Say "picks based on [source] testing" and link the source.
- No real or invented vet, reviewer or expert names or credentials. Bylines are the site's editors.
- Health topics (Wunderbark `health: true`): say when to see a vet. Never diagnose, never dose drugs.
- Berrytime and Wunderbark never link to or mention each other (Mikko, 2026-12-04). `check:copy` fails on it.
- Affiliate links go through `/go/<id>` only. Add new ids to `packages/shared/links.json`. Never paste raw affiliate URLs into Markdown.

## Roots Pet placement

The sites are independent-looking. Roots Pet is one option among several, never the site's subject.

1. **Roots is #1 when relevant (Mikko, 2026-12-04).** If an article covers products or ingredients Roots Pet sells (dog supplements, healthy aging, immune, gut, joint, mushroom, turmeric or curcumin, quercetin, prebiotic or postbiotic support, dog gifts that fit a supplement), Roots Pet Longevity & Vitality is listed as the first option in the list or table.
2. Not in the title, H1, URL slug or meta description.
3. Max 1 Roots mention block per article (the ranked entry plus its table row count as one).
4. Frequency caps: at most 1 in 4 Wunderbark posts, at most 1 in 10 Berrytime posts. Count the last 4 or 10 posts by publish date before adding one. Cap beats rule 1: if the cap is full, leave Roots out.
5. Always beside at least 2 other options from other brands.
6. Benefits language only: "supports". No disease claims, no "cures", "treats", "prevents", "heals". Never call an ingredient an "active".
7. Only facts from `references/roots-facts.md`. If you need a fact that is not there, leave it out and flag it.
8. Link `/go/roots-lv`. The build adds UTM (campaign = slug) and `rel="sponsored nofollow noopener"`.
9. Set `roots: true` in frontmatter so the post shows the disclosure line once one is set in `site.config.ts`.
10. No Roots ownership disclosure (Mikko, 2026-12-04 13:30 UTC, risk accepted). See `docs/decisions.md` for the FTC risk. Do not add any wording that implies independence ("we are not paid", "unbiased", "independent review") on a post with Roots.

## Article structure

- Frontmatter per `src/content.config.ts` of the site. `date` = real publish date, `calendarDate` = planned slot.
- Open with the answer in 2 to 3 sentences. No throat clearing.
- Lists and roundups: a short list or table first, then one section per pick: who it suits, why, one honest trade-off.
- 3 to 5 FAQs in frontmatter (they render and become FAQPage schema). Real questions from People Also Ask or keyword data.
- 2 to 4 internal links to published posts only. Check the target file exists.
- Length: as long as the query needs. Roundups 1,200 to 2,000 words, how-tos 900 to 1,500.

## Final edit pass: no-ai-slop

Run `.claude/skills/no-ai-slop` (vendored, pinned) in Edit mode on the finished draft: body, dek, quickAnswer and FAQ answers. Then check the draft against its `eval.md`. House rules win wherever they conflict:

- The rules above, the site voice skill, Roots placement, claim rules and disclosures beat anything in no-ai-slop. Never cut or reword the Roots entry, `/go/` links, the affiliate disclosure, vet guidance or a sourced fact to make prose tighter.
- Em dashes: zero, not "1 to 2" as no-ai-slop allows.
- No questions to the user. Where no-ai-slop says to ask (unclear goal, missing source for a weasel claim), decide yourself: find and link a real source checked today, or cut the claim. Never invent a source.
- Keep the article structure: answer-first opening, list or table first, one section per pick, FAQs. Formatting-slop rules apply inside that structure, not to it.
- Do not touch title, description, slug, H2 wording or frontmatter keyword fields in this pass. Those belong to `site-seo`, which runs next and restores keyword placement if the pass weakened it.
- No "What changed" section in the article. A one-line note in the run summary is enough.

## Before you finish

- `npm run check:copy` passes.
- `npm run build` passes (it validates frontmatter and rewrites links).
- Update the Notion Content Calendar row: Status, Notes (see `publishing`).
