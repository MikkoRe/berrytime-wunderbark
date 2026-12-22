---
name: ai-tells
description: AI-tell pass for Berrytime and Wunderbark copy, adapted from the Roots AI-tells list. Runs after site-writing and the voice skill, before site-seo, on every article or page edit. Load when writing, editing or checking whether copy reads as AI.
---

# AI-tell pass

Rules: [ai-tells.md](ai-tells.md). Read it in full before the pass.

Order for every article or page, new or edited, never reordered or skipped:

1. Write with `site-writing` and the site voice skill.
2. **This pass** on body, dek, quickAnswer and FAQ answers.
3. `site-seo` on the edited draft.

How to run it:

1. Read the draft through once. Then run the Self-check in `ai-tells.md`, steps 1 to 8, and fix every tell with "How to fix".
2. For step 7, open the last 5 published posts on the same site (`sites/<site>/src/content/posts/`, newest `date` first) and compare openings, section openers and closers. Two posts that open or close the same way is a tell: rewrite the new one.
3. House rules in `ai-tells.md` win over every other line in it. Never ask questions: source and link a fact, or cut it.
4. Put the one-line output in the run summary, never in the article.

Source and sync: [SOURCE.md](SOURCE.md).
