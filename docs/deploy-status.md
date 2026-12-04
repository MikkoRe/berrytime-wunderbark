# Deploy status (2026-12-04, UTC)

## Cloudflare zones (created, pending nameserver change)

| Domain | Zone id | Nameservers to set at Hostinger |
|---|---|---|
| berrytime.com | ee0f868eb1a8a435e49c7496a80849b9 | houston.ns.cloudflare.com, melissa.ns.cloudflare.com |
| wunderbark.com | 6127995f9e70684a468f895ba7a7b79c | houston.ns.cloudflare.com, melissa.ns.cloudflare.com |

Free plan. No DNS records imported. Before switching: if either domain has email or other records at Hostinger (MX, TXT), copy them into Cloudflare first.

## Pages

Not deployed yet. Direct Upload from the build container is blocked (no route to api.cloudflare.com), so deploys go through GitHub:

1. Repo `MikkoRe/berrytime-wunderbark` (private) receives this code.
2. Cloudflare dashboard > Workers & Pages > Create > Pages > Connect to Git > authorize GitHub for that repo (one time).
3. Two Pages projects from the same repo:
   - `berrytime`: build command `npm run build -w sites/berrytime`, output `sites/berrytime/dist`, root `/`.
   - `wunderbark`: build command `npm run build -w sites/wunderbark`, output `sites/wunderbark/dist`, root `/`.
   - Env var `NODE_VERSION=22` on both.
4. Custom domains: apex + www on each project, www redirects to apex.
