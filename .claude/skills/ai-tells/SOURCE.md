# Source

Copied from the Roots Skills catalog (read-only), skill `roots:skills/content/writing`, file `references/ai-tells.md`.
Revision: 1f86a54f0d64b3556f7651ed5257549d6f03b0a9 (1f86a54f), synced 2026-12-27 (first copied 2026-12-22 at 9ad97336). Replaces the earlier third-party de-slop pass (Mikko, 2026-12-22).
Licenses: the file's attribution header is kept as published; `LICENSE-copy-that-sells` copied from the same skill.

## Adaptations (reapply on every sync)

Leave out Roots brand voice, product wording and approval rules. Concretely:

1. Intro: scope is Berrytime and Wunderbark copy; "effect tests in SKILL.md" becomes `site-writing` and the voice skill.
2. Em dash row: banned everywhere (not only customer copy).
3. Faceless-sentence row and others: drop outreach examples ("I watched your reel", "Your order shipped", "Our data shows...").
4. Added one bullet, in our words: telling the reader what to notice ("The key point is", "As you can see").
5. Dropped outreach-only bullets: reflex praise, form-letter lines, guessed facts about one named person; trimmed chatbot bullet to the parts that fit articles.
6. Words: "synergy" banned outright (the Roots product-fact exception is dropped).
7. "Roots rules" replaced by "House rules": dropped Mikko's-words, product-facts (`content-orchestrator`) and source-records rules; added our-rules-win, SEO-fields and cross-post repetition rules; kept real-words, no-upgrade and confidence rules.
8. "Not a tell": dropped hook, UGC and spoken-grammar items. Left out whole: "Hooks: their own rules", "Facts about a person" (outreach) and "Exempt lines" (our House rules cover it). Hedge-stack fix reads "at the strength the source supports" instead of "full strength".
9. How to fix and Self-check: "the ask" becomes the recommendation; a missing fact is sourced or cut, never asked about; added step 7 (compare with the last 5 posts); swap test uses another site's name; output goes in the run summary.

## Sync (weekly maintenance)

1. `get_skill("roots:skills/content/writing")` and compare `revision` with the one above. Same: nothing to do.
2. Different: `read_skill_file(..., "references/ai-tells.md")`. Diff it against the previous upstream text (rebuild it from this file plus the list above if needed) and carry every new or changed rule into `ai-tells.md`, applying the adaptations. Skip changes that only touch what we leave out.
3. Keep the old copy if the change would break a house rule (em dashes, asking questions, touching SEO fields, Roots entries, `/go/` links, disclosures). Log it.
4. Update the revision and date here and log one line in `docs/maintenance-log.md`.
