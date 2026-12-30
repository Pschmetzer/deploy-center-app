<!-- https://deploycenter.app/guides/deploy-automatically-only-approved-commits/ · 2026-12-30 · made by scripts/build-docs.py -->

# Deploy by itself, but only when every waiting commit is approved

`deploys autoship` deploys chosen projects by itself, but only when every waiting commit is approved: its full message matches one of your patterns (for example `^docs:`), the preview says ok, the newest commit is a few minutes old, and the day's count is not reached. Optionally every commit must be by a listed GitHub login or carry a signature GitHub verified. No patterns, nothing is deployed. Autoship is off until you turn it on.

## 1. Choose projects and patterns

The Mac app writes the file in Settings > Automation & Rules; by hand it is `autoship.json` in the config folder:

```
{
  "projects": ["vercel/docs-web"],
  "patterns": ["^docs:", "Approved-by: release-bot"],
  "intervalMinutes": 15,
  "quietMinutes": 10,
  "maxPerDay": 3,
  "authors": ["kim-dev"],
  "requireVerified": true
}
```

Patterns are regular expressions on the full commit message; `^` is its start. An empty pattern is dropped, because it would match every commit.

## 2. Check it, then turn it on

```
deploys autoship run --dry-run       # one check now, deploys nothing
deploys autoship run --yes           # one check now, deploys what passes
deploys autoship on                  # check every intervalMinutes (launchd)
deploys autoship status
deploys autoship off
```

A run without `--yes` is only a check. The deploy itself is `deploys deploy <platform>:<name> --sha` with the commit that was checked, so a commit pushed after the check is not taken along. Nothing at your host is switched on.

## 3. Who can approve

A pattern is only text: whoever can push can write it. For more, set `authors` (GitHub logins) and `requireVerified`: every waiting commit must be by a listed login, or carry a verified signature. With both, the committer must be listed too, since the author of a commit is just an email anyone can set. A present key with a wrong value never means "not checked".

## 4. It still follows your rules

Autoship respects the deploy window and project locks: see [a deploy freeze for Friday afternoon](https://deploycenter.app/guides/deploy-freeze-friday/) and [lock one project](https://deploycenter.app/guides/lock-a-project-or-limit-its-deploys/). For a fixed time instead of approved commits: [deploy once a day on a schedule](https://deploycenter.app/guides/scheduled-daily-deploy/). All jobs at a glance: [every background job](https://deploycenter.app/guides/every-background-job-and-its-switch/).

## Questions

### Is autoship on after installing?

No. It is off until you run `deploys autoship on` or switch it on in the app, and with no projects or patterns it deploys nothing even then.

### What if one waiting commit does not match?

Then the project is not deployed in that run. Every waiting commit has to match, not just the newest.

### Where do I see what it did?

`deploys autoship status`, its log in `~/Library/Logs/DeployCenter-autoship.log`, and the deploy journal; with `notify` on, one notification per deploy.
