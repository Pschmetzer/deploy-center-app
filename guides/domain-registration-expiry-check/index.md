<!-- https://deploycenter.app/guides/domain-registration-expiry-check/ · 2026-12-30 · made by scripts/build-docs.py -->

# Find domains whose registration runs out soon, for every project

`deploys domains-expiry` takes the custom domains of every project (the hosts' own addresses left out), reduces each to its registered name (`shop.example.com` → `example.com`) and looks it up once in RDAP, the public registration data. It lists them soonest first and exits 1 when one runs out within 30 days (`--warn`) or has run out. Only the domain name is sent, and the answer is kept for a day. It only reads.

## 1. Run it

```
deploys domains-expiry
deploys domains-expiry --warn 60
deploys domains-expiry --json
```

The answer looks like this (made-up domains and projects):

```
Domain registrations, soonest first:
  old-shop.example  RAN OUT 3 days ago  RENEW SOON
    vercel:shop-legacy
  shop.example  12 days, until 2027-01-04  RENEW SOON
    vercel:shop-web, render:shop-api
  docs.example  287 days, until 2027-10-06
    netlify:docs-web
  blog.example.co.uk  unknown (RDAP did not say)
    render:blog-web
Renew at your registrar; nothing was changed here.
```

`--exit-zero` keeps the exit code 0, `--json` gives every domain with `expires`, `daysLeft`, `state` (ok, warn, expired, unknown) and the projects that use it.

## 2. Read it

- **RENEW SOON**: the registration runs out within the warning days. Renew it at the registrar, or check that auto-renew is on and the card on file is valid.
- **RAN OUT**: the domain is in its grace period at best. Most registrars let you renew for a few weeks at the normal price, then for a fee, then the name is free for anyone.
- **unknown**: RDAP gave no date. Some country registries do not publish one; look it up at the registrar.

A registration is not the TLS certificate: the host renews the certificate by itself, but only while the domain is yours. For the certificates, see [TLS certificates that run out soon](https://deploycenter.app/guides/tls-certificate-expiry-check/).

## 3. Be told in time

```
# every Monday at 08:00: a mail from cron when a domain runs out within 45 days
0 8 * * 1  deploys domains-expiry --warn 45 >/dev/null || echo "renew a domain" | mail -s "domain expiry" you@example.com
```

A longer `--warn` than the registrar's own reminder gives you time when the reminder goes to an old address. Nothing renews by itself from here.

## 4. In the Mac app and for agents

The Mac app's Settings → Websites & Domains has "Domain registrations" with a Check button. An AI agent with the [MCP server](https://deploycenter.app/docs/integrations/mcp/) asks with `deploys_domains_expiry`.

## Questions

### What is sent where?

Only the registered domain name, to rdap.org, which forwards to the registry. No project name, no key. Answers are kept for a day in the config folder.

### Does it renew anything?

No. It reads and prints. Renewing happens at your registrar; nothing here starts a build, a deploy or a rollback either.

### Why is a subdomain shown as its parent?

A subdomain has no registration of its own: `app.shop.example` runs out with `shop.example`. Known second levels such as `co.uk` keep three labels.
