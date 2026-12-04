# Deploy status (2026-12-04, UTC)

| | Berrytime | Wunderbark |
|---|---|---|
| Pages project | berrytime (Git: MikkoRe/berrytime-wunderbark, main) | wunderbark (same repo) |
| pages.dev | https://berrytime.pages.dev | https://wunderbark.pages.dev |
| Custom domains | berrytime.com, www (301 to apex) | wunderbark.com, www (301 to apex) |
| Registrar | Hostinger | GoDaddy |
| Zone id | ee0f868eb1a8a435e49c7496a80849b9 | 6127995f9e70684a468f895ba7a7b79c |
| Nameservers | houston / melissa .ns.cloudflare.com | same |
| Search Console | Domain property, TXT record in Cloudflare | same |

Every push to main deploys both sites. Build: `npm run build -w sites/<site>`, output `sites/<site>/dist`, NODE_VERSION=22.
DNS: proxied CNAME apex and www to `<site>.pages.dev`; www redirect is a zone Single Redirect rule.
