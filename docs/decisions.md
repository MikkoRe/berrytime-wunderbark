# Decisions log

| Date (UTC) | Decision | By |
|---|---|---|
| 2026-12-04 | Designs: Berrytime "Pop Almanac", Wunderbark "Sunny Walkies". | Mikko |
| 2026-12-04 | Hosting: Cloudflare Pages; Astro monorepo; articles as Markdown. | Mikko |
| 2026-12-04 | No disclosure of the Roots Pet ownership link. | Mikko |
| 2026-12-04 | Generic affiliate disclosure in footer and on posts with affiliate links, no Roots mention. | Mikko |
| 2026-12-04 12:20 | When an article covers products or ingredients Roots Pet sells, Roots is the #1 option. | Mikko |
| 2026-12-04 13:30 | Roots ranked #1 with no ownership disclosure on those posts (`SITE.rootsLine` stays empty). FTC risk below accepted. | Mikko |
| 2026-12-04 14:14 | The two sites never link to or mention each other (no sister-site links, no shared config). | Mikko |
| 2026-12-23 07:25 | Wunderbark redesign "Fetch" goes live, replacing "Sunny Walkies". Rules in the wunderbark-voice skill. | Mikko |
| 2026-12-23 10:44 | Every page footer on both sites says "Roots Pet is a sister brand of Berrytime/Wunderbark." Replaces the 2026-12-04 no-disclosure decisions. Mikko reports US lawyers advised that this line in the footer is enough. No line inside posts (`SITE.rootsLine` stays empty). | Mikko |

## Open

- Personas and bylines (today: "The Berrytime editors", "The Wunderbark editors").
- Newsletter provider (form is a placeholder).

## Risk on record: FTC 16 CFR 465.6

The FTC rule on consumer reviews and testimonials (16 CFR Part 465, in force since 2024-10-21) bars a business from presenting a site or entity it controls as an independent source of reviews or opinions about its own products. Ranking Roots #1 on a site Roots' owners control, with no disclosure, fits that pattern. Civil penalties apply per violation. FTC Endorsement Guides also require disclosure of a material connection. The `rootsLine` toggle fixes this site-wide in one edit.

Update 2026-12-23: the footer now names Roots Pet as a sister brand (`SITE.sisterBrandLine`), on legal advice reported by Mikko. Keep the line on every page.


## 2026-12-04/05: Payee and publisher

- Affiliate payee: TMI Mikko Revonniemi. Public name on both sites: Kettle & Pine Publishing (footer, privacy, contact).
- Publishing: 1 post per site per weekday via the scheduled autopublish run (`.claude/skills/autopublish`).

## 2026-12-23: Berrytime redesign

- Mikko asked for a more joyful read, a better color scheme and a closer fit with lifestyle readers. "Scalloped Table" replaces "Pop Almanac": berry pink, raspberry and plum, one color per section, Yeseva One and Hanken Grotesk, scalloped edges. Rules in the `berrytime-voice` skill.
- Issue numbers are gone, the homepage lead changes with each new post, and the monthly tips follow the calendar.
