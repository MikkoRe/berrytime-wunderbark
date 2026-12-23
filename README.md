# Berrytime + Wunderbark

Two content sites in one Astro monorepo, hosted on Cloudflare Pages.

| Site | Folder | Design | Domain |
|---|---|---|---|
| Berrytime (lifestyle) | `sites/berrytime` | Scalloped Table | berrytime.com |
| Wunderbark (dogs) | `sites/wunderbark` | Sunny Walkies | wunderbark.com |

Shared code: `packages/shared` (affiliate link rewriting, `links.json`).

## Commands

```
npm install
npm run dev:berrytime
npm run dev:wunderbark
npm run check:copy
npm run build
```

## Writing a post

Add `sites/<site>/src/content/posts/<slug>.md`. Read `.claude/skills/site-writing/SKILL.md` first; it holds the Roots Pet rules. Link products as `/go/<id>`.

## Docs

- `docs/decisions.md`: decisions and the open FTC risk
- `docs/affiliate-programs.md`: programs to apply for
- `docs/dns-nameservers.md`: nameserver steps
- `docs/deploy-status.md`: live URLs and nameservers
- `docs/photos-needed.md`
