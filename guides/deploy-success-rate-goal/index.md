<!-- https://deploycenter.app/guides/deploy-success-rate-goal/ · 2026-12-30 · made by scripts/build-docs.py -->

# Set a goal for how many deploys work: a deploy SLO per project

`deploys slo set 95` sets a goal: 95 of 100 deploys of each project should work. `deploys slo` then rates every project over the last 30 days from the deploy journal (starts against starts plus failures) and exits 1 when one is below, so a cron job or a CI step can act on it. `--by-month` shows the months side by side. It never blocks a deploy by itself.

## 1. Set the goal and check

```
deploys slo set 95                 # the goal, written to slo.json in the config folder
deploys slo                        # each project, the last 30 days; exit 1 when one is below
deploys slo --by-month --months 6  # per calendar month, side by side
deploys slo --goal 99 --project shop-web   # a goal for this run only, nothing written
deploys slo off
```

The answer (made-up projects):

```
Success of deploys, the last 30 days, goal 95%
  BELOW shop-web  88%  (22 deploys, 3 failures)
  ok    docs-web  100%  (9 deploys, 0 failures)
  ok    shop-api  96%  (49 deploys, 2 failures)
1 below the goal.
```

A project with no start and no failure in the period is not rated. Without a goal the rates still show, with a hint to set one.

## 2. Month by month

```
Success of deploys per month (UTC), goal 95%, * = below it
  project   2026-10  2026-11  2026-12
  shop-web  97%      93% *    88% *
  docs-web  100%     100%     100%
```

Months are calendar months in UTC, the newest last; it exits 1 when a project is below the goal in the month that is still running.

## 3. Use it

```
# a daily job, or a step before the release
deploys slo --days 30 || echo "a project is below the goal: look before shipping more"
```

Below the goal, look at what fails before shipping more: [flaky builds](https://deploycenter.app/guides/find-flaky-deploy-builds/), [how long failures last](https://deploycenter.app/guides/how-long-do-failed-deploys-last/), [when they fail](https://deploycenter.app/guides/best-time-to-deploy/#by). A goal of 100% fails on the first broken build, so most teams start between 90 and 99.

## 4. With DORA and for agents

The change failure rate of the [DORA metrics](https://deploycenter.app/guides/dora-metrics-from-your-deploys/) is the other side of the same number. An AI agent with the [MCP server](https://deploycenter.app/docs/integrations/mcp/) asks with `deploys_insight` and report `slo`.

## Questions

### Does a project below the goal stop deploys?

No. `deploys slo` reads and exits 1; whether a script then waits is up to you. Nothing starts a build, a deploy or a rollback without a click or a command with `--yes`.

### What counts as a deploy and a failure?

The same as `deploys digest`: the starts and failures in the journal on your Mac. A rollback is not a failure.

### Can observers change the goal?

No. `slo set` and `slo off` are refused in observer mode; reading works.
