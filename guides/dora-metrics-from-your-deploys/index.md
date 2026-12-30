<!-- https://deploycenter.app/guides/dora-metrics-from-your-deploys/ · 2026-12-30 · made by scripts/build-docs.py -->

# DORA metrics from your deploys, without a dashboard

`deploys dora` reads Deploy Center's deploy journal and prints the four DORA metrics for the last 30 days: **deployment frequency**, **lead time for changes**, **change failure rate** and **time to restore**, each with its band from the DORA report (elite, high, medium, low). No dashboard, no account, nothing to install on a server.

## 1. Run it

```
deploys dora                    # the last 30 days, every project
deploys dora --days 90
deploys dora --project web      # one project
deploys dora --markdown         # a list to paste into notes or a pull request
deploys dora --json
```

The answer looks like this (made-up numbers):

```
DORA metrics, last 30 days:
  deployment frequency: 41 live, 1.37 a day  [elite]
  lead time for changes: 5.5h median, 37 pull requests  [elite]
  change failure rate: 4.9% (2 rolled back)  [elite]
  time to restore: 42m median, 3 failures  [elite]
```

It reads and prints. It does not start, change or roll back anything.

## 2. What the four numbers count

- **Deployment frequency**: deploys that went live in the period, and how many a day. Elite is one or more a day, high one a week or more, medium one a month or more.
- **Lead time for changes**: from a pull request's merge to the deploy that took it live, the median. Elite is under a day, high under a week, medium under a month.
- **Change failure rate**: deploys that went live and were rolled back before the next one, of all that went live. Elite is 5% or less, high 10%, medium 15%.
- **Time to restore**: from a failed deploy to the next deploy of that project that went live, the median. Elite is under an hour, high under a day, medium under a week.

The numbers come from the journal on your Mac: the deploys Deploy Center started and the results it recorded. A deploy that a host ran on its own, without Deploy Center, is not in it.

## 3. Lead time needs the pull requests

When Deploy Center starts a deploy, it writes the pull requests that deploy takes live into the journal (`deploys shipped` lists them). `deploys dora` asks GitHub through `gh` when each of them was merged and keeps the answer in `dora-cache.json`, because a merge time never changes.

```
deploys dora --offline    # no GitHub: lead time unknown
```

Lead time says **unknown** when no deploy in the period named a pull request, or with `--offline`.

## 4. Follow one pull request

The median hides the slow ones. `deploys pr-lead` shows one pull request's way: opened, merged, and live on each project, with the waits between. [`deploys is-live`](https://deploycenter.app/guides/is-my-commit-live-yet/) answers the short question:

```
deploys pr-lead '#42'
deploys is-live '#42'
```

In the Mac app, type `#42` into the command palette (⌘K). The palette also copies the DORA metrics.

## Questions

### Does deploys dora start a deploy?

No. It reads the journal and, for the lead time, the merge times on GitHub. Nothing starts a build, a deploy or a rollback without a click or a command with `--yes`.

### What leaves my Mac?

Only the questions to GitHub for the merge times of the pull requests in the journal, through your own `gh` login. With `--offline` nothing leaves it.

### Why is a number missing?

Lead time needs deploys that named their pull requests; change failure rate needs a deploy that went live; time to restore needs a failure that was followed by a live deploy.

### Which hosts does it cover?

Every host Deploy Center deploys to, Vercel, Render, Netlify and the others, as long as the deploys went through Deploy Center.
