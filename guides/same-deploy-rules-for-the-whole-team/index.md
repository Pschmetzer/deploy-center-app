<!-- https://deploycenter.app/guides/same-deploy-rules-for-the-whole-team/ · 2026-12-30 · made by scripts/build-docs.py -->

# The same deploy rules for the whole team: a file in the repo, observers and a two-person rule

Put a `deploy-center.json` at the root of the repo. Every teammate's Deploy Center reads it with their own `gh` login, so the deploy window, freezes, groups and the number of approvals are the same on every Mac, with no server in between. A Mac or a CI job can be an observer that looks but never deploys, and `"approvals": 1` makes a production deploy wait for an approving review from someone else. It keeps a team consistent; it does not replace the platforms' roles or branch protection.

## 1. Write the shared file

```
{
  "$schema": "https://deploycenter.app/schema/deploy-center.schema.json",
  "version": 1,
  "approvals": 1,
  "window": { "days": ["mon", "tue", "wed", "thu"], "from": "09:00", "to": "16:00", "tz": "Europe/Berlin" },
  "projects": {
    "shop-web": { "platform": "vercel", "branch": "main" },
    "shop-api": { "platform": "render", "approvals": 2 },
    "shop-docs": { "platform": "vercel", "approvals": 0 }
  },
  "groups": { "shop": ["shop-api", "shop-web"] },
  "observers": ["a-github-login"]
}
```

Top-level keys are the defaults for every project that deploys from the repo; `projects.<name>` overrides them for one. `groups.shop` deploys `shop-api` first and `shop-web` once it is live. A `freeze` list closes deploys for a span of days on every Mac. With `$schema` your editor checks the file as you type.

If this Mac already has settings for the repo, `deploys team init example-org/shop` prints a first draft from them (it writes nothing).

## 2. Check it and read it on each Mac

```
deploys team validate deploy-center.json   # check the file before you commit it (no network)
deploys team add example-org/shop          # a new teammate starts here
deploys config                             # every value and the file it came from
deploys team doctor                        # who you are, which files could not be read
```

Each Mac reads the file from GitHub and keeps it for ten minutes; without GitHub it uses the saved copy and marks it stale. Your own Mac can only tighten the team's rules: a higher local approval count counts, a lower one does not, and observer lists are joined.

## 3. Observers look, never deploy

```
deploys readonly on                        # this Mac can look, not deploy
DEPLOYS_READONLY=1 deploys status          # the same for one command or a CI job
```

A GitHub login listed in `observers`, the `readonly` switch (also in Settings → Team) or `DEPLOYS_READONLY=1` makes every command that would change something on a host stop before it calls anything. In the app the deploy buttons disappear and the footer says **Observer**. Reading, ignoring and your own keys stay allowed.

## 4. A second person for production

```
deploys team ask shop-web                  # what a production deploy still needs, and the PR to approve
deploys deploy shop-web                    # counts approving reviews and deploy-approved-by labels
deploys deploy shop-web --force "hotfix for the checkout outage"   # deliberately, journaled
deploys team journal                       # approved and forced deploys
```

A production deploy then needs approvals of the exact commit from people other than you: an approving review on its pull request, or the label `deploy-approved-by:<login>` added by that person. Your own reviews never count, previews need none, and `"approvalsValidHours": 24` lets approvals expire. `--force` needs a reason and goes into the team journal. `integrations/notify/notify.sh --ask shop-web` posts the request to the team chat.

## Questions

### Does Deploy Center need a server for team mode?

No. The shared rules are a file in your repo, approvals are GitHub reviews or labels, and each Mac reads both with its own gh login.

### Can a teammate still deploy from the Vercel or Render dashboard?

Yes. Team mode makes the agreed way the easy way and writes down every exception; to enforce rules, use the hosts' roles and GitHub branch protection.

### Can my own Mac loosen the team's rules?

No. A local file can raise the approval count or add observers, never lower or remove them. Passing a missing approval takes --force with a reason, which is journaled.
