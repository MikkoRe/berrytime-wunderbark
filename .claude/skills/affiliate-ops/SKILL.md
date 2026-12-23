---
name: affiliate-ops
description: Add, change or audit affiliate links and programs on Berrytime and Wunderbark. Load when touching packages/shared/links.json or any /go/ link.
---

# Affiliate ops

## How links work

- Articles link `/go/<id>`. At build, `packages/shared/index.mjs` (`affiliateLinks` integration) rewrites every `/go/<id>` in the HTML to the real URL from `packages/shared/links.json`, adds `rel="sponsored nofollow noopener"` and `target="_blank"`.
- Unknown ids fail the build. That is intentional.
- Amazon: set `programs.amazon.tag.berrytime` and `.wunderbark` once approved; the build appends `tag=` to every Amazon link.
- Roots (`utm: true`): build appends `utm_source=<site>&utm_medium=referral&utm_campaign=<slug>`.

## Adding a link

1. Find the product page. Use a search URL only when a stable product URL does not exist.
2. Add `"<id>": { "program": "<program>", "url": "..." }` to `links`. Ids: `<program>-<product>` lowercase.
3. If it is a new program, add it to `programs` with network and status, and to `docs/affiliate-programs.md`.
4. Build to confirm.

## When a program approves

Replace the plain brand URL with the network deep link (Impact, CJ, Awin, Partnerize, ShareASale). Keep the id the same so no article changes.

## Disclosure

- Footer line on every page, and a post line on every post with any `/go/` link (automatic).
- Roots: the footer says Roots Pet is a sister brand (`SITE.sisterBrandLine` in each site's `src/site.config.ts`). No line inside posts; `SITE.rootsLine` stays empty.
- Payee: TMI Mikko Revonniemi; public publisher name Kettle & Pine Publishing. Sign-up answers in `docs/affiliate-signup-checklist.md`.
