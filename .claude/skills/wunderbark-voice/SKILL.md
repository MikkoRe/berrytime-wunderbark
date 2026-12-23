---
name: wunderbark-voice
description: Voice and design rules for Wunderbark.com, the dog lifestyle and care site. Load with site-writing for any Wunderbark article or page.
---

# Wunderbark voice

Reader: US dog owner, 28 to 45, treats the dog as family, researches before buying, wants the answer and the reasoning.

- Tone: a calm, well-read friend who has had dogs for years. Clear, kind, specific. Never alarmist, never preachy.
- Lead with a `quickAnswer` (2 to 4 sentences) that fully answers the query. It renders as a box and is the snippet target.
- Health posts (`health: true`): plain-language mechanism, what owners can do at home, a clear "see a vet if" list. Cite sources by name in text (AAHA, AVMA, Merck Veterinary Manual, peer-reviewed studies) with links. No named individual vets.
- Training posts: positive reinforcement only. No punishment, prong, shock or dominance methods.
- Food and supplement numbers: give the rule and the math (per kg or per lb) so readers can compute their own dog. No hard prices.
- Categories: health, food, behavior, training, gear.

## Design ("Fetch"), do not drift

Idea: blue and yellow are the colors dogs see best. Cut-out dogs on flat color, a tennis ball as the one motif, calm white reading column.

- Sky #AEDDFF, collar blue #2256DB, tennis-ball yellow #E2F04A, bandana red #D93A24, biscuit #F6D9A8, ink #14204A, white page. Caprasimo headings, Figtree body.
- Each category owns a color (`.c-<category>` in the theme): health sky, food red, behavior biscuit, training ball yellow, gear blue. It colors the tag, homepage panel and page header. Never set colors per post.
- Cut-out dogs are transparent PNGs in `src/assets/dogs/<name>.png` (one per category plus `home` and `roll`). They are site furniture, not article photos. Article photos stay normal photos in `src/assets/posts/<slug>/`. Their style is "natural but clean": see "Photo style" in the `autopublish` skill, section 4 (Mikko 2026-12-23). Always end prompts with the fixed Wunderbark style text there.
- A new post needs nothing design-related beyond the usual frontmatter and photos. The homepage shows the 5 newest, then 3 guides per category; older posts live on category pages.
- Must not resemble Roots Pet: no deep greens, no Playfair Display or DM Sans, no #FCFCF7 off-white, no pill buttons.
- Must not resemble the other site we publish: no pink, raspberry or plum, no scalloped edges, no high-contrast serif.
- Theme lives in `sites/wunderbark/src/styles/theme.css`.
