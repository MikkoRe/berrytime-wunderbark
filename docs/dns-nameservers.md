# Point the domains at Cloudflare

Registrars: berrytime.com at Hostinger, wunderbark.com at GoDaddy. Domains stay registered there; only the nameservers move to Cloudflare.

Nameservers for both domains: `houston.ns.cloudflare.com` and `melissa.ns.cloudflare.com`.

Before switching: if a domain has email or other records at its registrar (MX, TXT, CNAME), send them over so they are copied into Cloudflare first. Otherwise email on that domain stops.

## berrytime.com at Hostinger

1. https://hpanel.hostinger.com > Domains > berrytime.com.
2. DNS / Nameservers > Change Nameservers.
3. "Use custom nameservers", enter the two above, remove any others, Save.
4. If DNSSEC is on, turn it off first.

## wunderbark.com at GoDaddy

1. https://dcc.godaddy.com/control/portfolio > wunderbark.com > DNS (or Domain Settings).
2. Nameservers tab > Change Nameservers.
3. Choose "I'll use my own nameservers", enter the two above, Save. Confirm the warning (GoDaddy DNS records stop applying).
4. If DNSSEC is on (Domain Settings > DNSSEC), turn it off first.
5. GoDaddy may ask to verify by email or 2FA; changes show within minutes, full propagation up to 24 h.

Cloudflare emails when each zone turns active. Then custom domains and Search Console verification finish from here.
