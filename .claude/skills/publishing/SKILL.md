---
name: publishing
description: Build, preview and deploy Berrytime and Wunderbark to Cloudflare Pages, and update the Notion Content Calendar. Load when shipping a post or a site change.
---

# Publishing

## Local

```
npm install
npm run dev:berrytime      # or dev:wunderbark
npm run check:copy
npm run build              # both sites, outputs sites/<site>/dist
```

## Deploy

- Cloudflare Pages projects: `berrytime` and `wunderbark` (production branch `main`).
- Git integration (one Pages project per site, same repo). Build command `npm run build -w sites/<site>`, output `sites/<site>/dist`, root directory = repo root, `NODE_VERSION=22`.
- Direct Upload from a cloud session is blocked by its network policy; use Git integration. Settings in `docs/deploy-status.md`.
- Custom domains: berrytime.com and wunderbark.com plus www, on Cloudflare zones. DNS steps in `docs/dns-nameservers.md`.

## Notion Content Calendar

Data source `collection://42cb33df-002d-815e-a527-000b36f1024b`. After publishing set Status = Published, Publish date = real date, Notes = URL and anything flagged. Drafted but unreviewed = Editing.

## Scheduling

Posts are static. To schedule, keep `date` in the future and filter in `src/lib/posts.ts` (not built yet; today every post in the folder is live).
