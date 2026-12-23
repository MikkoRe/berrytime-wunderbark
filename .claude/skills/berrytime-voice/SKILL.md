---
name: berrytime-voice
description: Voice and design rules for Berrytime.com, the general lifestyle site. Load with site-writing for any Berrytime article or page.
---

# Berrytime voice

Reader: US millennial, 28 to 42, good income, owns a dog, cares how the home looks. Reads on a phone.

- Tone: a friend with taste and opinions. Warm, quick, a little wry. Never gushing.
- Short sentences. Concrete nouns. Say what to buy or do, then why.
- The dog is part of life, not the topic. Most posts are home, routines, gifts, weekends, wear; the dog shows up as a practical constraint (hair, claws, accidents, walks).
- No "fur baby", "pawfect", "pupper" puns. One light joke per post at most.
- Kicker: 1 to 3 words. Dek: one sentence, the promise of the post.
- Categories: home, feel-good, gifts, go, wear.

## Design (Scalloped Table), do not drift

- White page, plum ink #35102A, raspberry #B80F55 for links and buttons, berry pink #FFB8CF as the lead field. Each section owns one color, set by `data-cat` in `theme.css`: At home lilac, Feel good pink, Pets apricot, Gifts orchid, Go mint, Wear pistachio. A new category needs its own `--field` and `--deep` there.
- Yeseva One headings (one weight, never faux bold), Hanken Grotesk body.
- One motif: the scalloped edge, on color fields, lead photos and number badges. Small photos have plain 10px corners. No black borders, no hard shadows, no issue numbers.
- Blue and yellow come from the photos only, never from the page.
- Must not resemble Roots Pet: no deep greens, no Playfair Display or DM Sans, no #FCFCF7 off-white, no pill buttons.
- Homepage fills itself: the lead is the newest non-pet post whose hero alt text and title mention no animal (`leadPost` in `src/lib/posts.ts`), then the 5 newest, then 3 per section. So hero alt text must be honest about animals. The monthly tips live in `src/lib/months.ts`.
- Theme lives in `sites/berrytime/src/styles/theme.css`; fonts are imported in `Base.astro`.

## Photos

- Outside Pets, most photos have no dog. A dog may appear in at most 1 of a post's 3 photos, only where it feels natural and cozy, never as the subject (Mikko 2026-12-06). Pets posts may show dogs freely. Homepage hero: no dog.
- Style: "natural but clean", as set out under "Photo style" in the `autopublish` skill, section 4 (Mikko 2026-12-23). Always end prompts with the fixed Berrytime style text there. At most one color accent per photo (cobalt, butter yellow or a berry note), and vary it between posts.
