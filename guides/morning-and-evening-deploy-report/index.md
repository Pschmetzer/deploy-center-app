<!-- https://deploycenter.app/guides/morning-and-evening-deploy-report/ · 2026-12-30 · made by scripts/build-docs.py -->

# A morning and an evening deploy report on your Mac

`deploys morning` sums up the last 24 hours: what went live, what failed, merged pull requests, what went to autofix, the newest Codex bug scan and what still waits, with the things for you first and the command for each. `deploys evening` gives the figures of the day: pull requests merged per GitHub owner, went live, failed, fixed by autofix and still open. Each is a few lines, a saved file and one notification, and each can run every day. Both only read; nothing is started, merged or deployed.

## 1. The morning report

```
deploys morning                  # the last 24 hours, a text file and one notification
deploys morning --offline        # without asking the hosts what still waits
deploys morning schedule on      # every day at 08:00
```

The answer (made-up names):

```
Deploy Center, the last 24 hours (until 2026-12-14 07:00 UTC)
  1 thing for you:
    shop-api failed to build  ->  deploys logs shop-api
  Deployed: 3 (shop-web, docs-web, shop-admin)
  Failed: 1
    shop-api (Render): build failed
  Merged PRs: 2
  Handed to autofix: 0
  Still waiting: 1
    shop-web (Vercel), 2 commits
```

The text goes to `morning/<date>.txt` in the config folder; the newest 30 are kept.

## 2. The evening report

```
deploys evening                  # the day so far, since local midnight
deploys evening last             # the newest saved report
deploys evening schedule on 19:30
```

```
Deploy Center, the day so far (2026-12-13 23:00 to 2026-12-14 18:30 UTC)
  PRs merged: 9 (example-org 8, kim-dev 1) — GitHub, UTC day 2026-12-14; 4 by Deploy Center
  Went live: 5 (shop-web, shop-api, docs-web)
  Failed: 0
  Fixed by autofix: 1 (shop-api)
  Still open: 3 pull requests
```

Unless `--offline`, it asks GitHub for every pull request merged today (`deploys merges --days 1`, a UTC day) and your open ones. In the Mac app, Settings > Notifications has the switch, the time and the newest report.

## 3. Where the notification goes

One line goes to the Mac notification, and to your own command when you set `DEPLOYS_NOTIFY_CMD`, for example a post to the team chat. Both schedules are off until you turn them on (`schedule off` turns them off again, `schedule status` says when they run).

## 4. For the whole week

A digest over seven days: [a weekly deploy digest](https://deploycenter.app/guides/weekly-deploy-digest/), or per owner: [a digest per owner](https://deploycenter.app/guides/project-owners-and-digest-per-owner/). An AI agent with the [MCP server](https://deploycenter.app/docs/integrations/mcp/) reads both with `deploys_morning` and `deploys_evening`.

## Questions

### Does the morning report deploy what waits?

No. It names what waits and the command for it. Nothing starts without a click or a command with `--yes`.

### Does it need the internet?

The journal part does not. What still waits, and in the evening the merged and open pull requests, are asked online; `--offline` leaves them out.

### Why are the merged pull requests a UTC day?

GitHub's search reads a bare date as a UTC day, so the evening count uses the same day.
