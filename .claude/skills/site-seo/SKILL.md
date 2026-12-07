---
name: site-seo
description: On-page SEO checklist for Berrytime and Wunderbark articles, plus how to pick the next keywords. Load before publishing or when planning new posts.
---

# Site SEO

## Per article

Run this after the no-ai-slop pass (see `site-writing`), so its edits can't undo keyword placement.

- One target keyword (frontmatter `keyword`) from the Notion Content Calendar. Use it in title, first paragraph, one H2, and naturally in the description.
- Title under 60 characters where possible. Description 140 to 160 characters, a promise, not a summary.
- Slug: the keyword, short, no dates or years (years go stale).
- H2s match how people search (check People Also Ask with OpenSEO `get_serp_results`).
- FAQs in frontmatter become FAQPage JSON-LD automatically. Article and BreadcrumbList JSON-LD are automatic too.
- Internal links: 2 to 4 to published posts; link new posts from 1 to 2 older ones.
- Tables beat prose for comparisons.
- No images yet: CSS covers stand in. When photos arrive, add descriptive alt text and keep files under 200 KB.

## Picking keywords

- Tools: OpenSEO (ask Mikko before batches over 2,000 credits) and Ubersuggest.
- Prefer KD under 30 with commercial or strong informational intent. Check the current SERP: if the top 10 are all big publishers with original testing, skip or find a narrower angle.
- Add every chosen keyword as a Notion calendar row before drafting (Status Idea).

## After launch

- Add both domains to Google Search Console and submit `/sitemap-index.xml`.
- IndexNow runs from GitHub Actions on every push that touches posts (`.github/workflows/indexnow.yml`). Never the OpenSEO IndexNow tool (Roots account).
