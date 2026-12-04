# Decisions log

| Date (UTC) | Decision | By |
|---|---|---|
| 2026-12-04 | Designs: Berrytime "Pop Almanac", Wunderbark "Sunny Walkies". | Mikko |
| 2026-12-04 | Hosting: Cloudflare Pages; Astro monorepo; articles as Markdown. | Mikko |
| 2026-12-04 | No disclosure of the Roots Pet ownership link. | Mikko |
| 2026-12-04 | Generic affiliate disclosure in footer and on posts with affiliate links, no Roots mention. | Mikko |
| 2026-12-04 12:20 | When an article covers products or ingredients Roots Pet sells, Roots is the #1 option. | Mikko |

## Open

- Roots disclosure line on posts that rank Roots (toggle: `SITE.rootsLine`). Recommendation: a short line such as "Roots Pet is a sister company of this site." on `roots: true` posts.
- Payout entity for affiliate income.
- Personas and bylines (today: "The Berrytime editors", "The Wunderbark editors").
- Newsletter provider (form is a placeholder).

## Risk on record: FTC 16 CFR 465.6

The FTC rule on consumer reviews and testimonials (16 CFR Part 465, in force since 2024-10-21) bars a business from presenting a site or entity it controls as an independent source of reviews or opinions about its own products. Ranking Roots #1 on a site Roots' owners control, with no disclosure, fits that pattern. Civil penalties apply per violation. FTC Endorsement Guides also require disclosure of a material connection. The `rootsLine` toggle fixes this site-wide in one edit.
