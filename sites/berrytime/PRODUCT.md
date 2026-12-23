# Product
<!-- impeccable:product-schema 1 -->

Inferred from the repo, the voice skill and Mikko's written decisions (2026-12-04 to 2026-12-23), not from an interview.

## Platform
web

## Users
US readers, about 28 to 42, good income, who care how their home looks. They arrive from search on a phone with one question (which sheets, what to give, how to reset a Sunday), and should stay to browse because it is a pleasant place to be. (Inferred: treat the segment as a hypothesis.)

## Product Purpose
Berrytime is a general lifestyle magazine: practical, good-looking ideas for home, routines, food and drink, gifts and weekends. Success: the reader finishes the piece, trusts a pick enough to click it, and opens a second article.

## Positioning
Short, opinionated guides that say who should skip a product as plainly as who should buy it.

## Capabilities and Constraints
- Static Astro site. Articles are Markdown with fixed frontmatter; a scheduled run adds one each weekday, so layouts must take any number of posts and work with no human tuning.
- Every post has a hero photo and up to two inline photos, shot in daylight with cobalt and butter-yellow props.
- Affiliate links go through `/go/<id>` and get rewritten at build.
- The post-level affiliate line must stay near the top of any article with those links.

## Brand Commitments
- Name: Berrytime. Tagline: "Good ideas for a well-kept life."
- General lifestyle: no dog mention in header, tagline or slogan. Pets is one section among several.
- Must look unrelated to Wunderbark and to Roots Pet (no deep greens, Playfair Display, DM Sans, #FCFCF7 off-white, pill buttons).

## Evidence on Hand
Real articles and photos in `src/content/posts` and `src/assets/posts`. No testimonials, reader counts, awards or named editors: never invent them.

## Product Principles
1. The answer first, then the pleasure of reading on.
2. Photos and ideas lead; site furniture stays out of the way.
3. Browsing should feel like leafing through, not filtering a catalogue.
4. A new article must look finished the moment it is published.

## Accessibility & Inclusion
Body text at least 4.5:1, visible keyboard focus, 44px touch targets, reduced motion respected.
