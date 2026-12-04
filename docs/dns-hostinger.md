# Point berrytime.com and wunderbark.com at Cloudflare

Domains stay registered at Hostinger. Only the nameservers move to Cloudflare, which then serves the sites from Cloudflare Pages.

## 1. Change nameservers at Hostinger (once per domain)

1. Log in to hPanel: https://hpanel.hostinger.com
2. Domains, then pick the domain.
3. DNS / Nameservers, then Change Nameservers.
4. Choose "Use custom nameservers" and enter the two Cloudflare nameservers for that domain (listed below, filled in after zone creation).
5. Save. Remove any extra nameserver rows.
6. If the domain has DNSSEC on at Hostinger, turn it off first, then re-enable it later from Cloudflare.

Propagation: usually under 1 hour, up to 24. Cloudflare emails when the zone is active.

## 2. Nameservers

See `docs/deploy-status.md` for the live values.

## 3. After the zone is active (done from here via Cloudflare)

- Pages custom domains: apex and www for each site. Cloudflare creates the CNAME records and certificates.
- Redirect www to apex.
- Optional: Email Routing for hello@berrytime.com and hello@wunderbark.com, forwarding to an inbox you choose. Free.
