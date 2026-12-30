<!-- https://deploycenter.app/guides/rotate-old-keys-actions-secrets-and-env-vars/ · 2026-12-30 · made by scripts/build-docs.py -->

# Rotate old keys: GitHub Actions secrets and host variables

`deploys actions-secrets` lists the GitHub Actions secrets of your projects' repos that have not changed for a year, the oldest first. `deploys env-age` does the same for the environment variables on the hosts (180 days). Both read names and dates only: no value is read, shown or kept, and nothing is changed.

## 1. Run it

```
deploys actions-secrets                  # GitHub Actions secrets, 365 days
deploys actions-secrets --days 180 --all
deploys env-age                          # the hosts' variables, 180 days
deploys env-age shop-web --all
```

The answers look like this (made-up repos, projects and keys):

```
Actions secrets unchanged for 365 days or more: 3
  acme/shop
    NPM_TOKEN  812 days (2024-09-22)
    SENTRY_AUTH_TOKEN  431 days (2025-10-08)
    https://github.com/acme/shop/settings/secrets/actions
  acme/docs
    DEPLOY_KEY  377 days (2025-12-01)
    https://github.com/acme/docs/settings/secrets/actions
Names and dates only. Rotate the key where it was made, then set the secret again; nothing was changed here.
```

```
Environment variables (names only) unchanged for 180 days or more:
  shop-web (vercel): 2 of 14
    STRIPE_SECRET_KEY  540 days  production
    MAIL_API_KEY  233 days  production, preview
Rotate a key at its source, then set the new value on the host; nothing was changed here.
```

## 2. Where the dates come from

- **Actions secrets**: GitHub's list of repository secrets (`gh api repos/<repo>/actions/secrets`) gives each secret's name and when it was last set. Listing them needs admin access; a repo without it is named as not readable.
- **Host variables**: the hosts that say when a variable changed (Vercel). Variables the host sets itself are left out.

A date only says when the secret was last set. If you set the same old key again, it looks new. Rotating means a new key at its source.

## 3. Rotate a key

1. Make a new key where the old one came from (the payment provider, the registry, the mail service).
2. Set it as the secret or the variable again. For an Actions secret, the link under each repo opens the page, or in the terminal: `gh secret set NPM_TOKEN --repo acme/shop`, which asks for the value without putting it on the command line.
3. Deploy, check that it works, then revoke the old key at its source.

A host variable takes effect with the next deploy, which you start yourself. To see which variables differ between production and preview, see [compare variables of production and preview](https://deploycenter.app/guides/env-diff-missing-variables-production-preview/).

## 4. In the Mac app and for agents

The Mac app has the cards "GitHub Actions secrets" and "Keys to rotate" in Settings → Repos & Vulnerabilities; "Check" runs the same read. An AI agent with the [MCP server](https://deploycenter.app/docs/integrations/mcp/) asks with `deploys_actions_secrets` and `deploys_env_age`, and sees names and dates only.

## Questions

### Can deploys see my secret values?

No. GitHub's API never returns a secret's value, and for host variables only names and dates are kept. Nothing prints, logs or journals a value.

### Does it change or rotate anything?

No. It reads and lists. Rotating is yours: a new key at its source, set again, then the old one revoked.

### Why is a repo not readable?

Listing Actions secrets needs admin access to the repo.

### Why do I see no host variables?

Only hosts that say when a variable changed can be asked; today that is Vercel.
