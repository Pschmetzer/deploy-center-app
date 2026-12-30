<!-- https://deploycenter.app/guides/deploy-history-trend-heatmap-and-storms/ · 2026-12-30 · made by scripts/build-docs.py -->

# Your deploy history at a glance: trend, heatmap and storms

Three commands draw the deploy journal in the terminal. `deploys trend` gives each project a sparkline of deploys a day with `!` under the days that had a failure. `deploys heatmap` shows the last weeks as a calendar, Monday on top. `deploys bursts` names the days with far more deploys than usual, a deploy storm. All count in UTC, as `deploys digest` counts, and only read.

## 1. A sparkline per project

```
deploys trend                    # every project, the last 30 days
deploys trend shop-web --days 60
```

The answer (made-up names and numbers):

```
Deploys a day, the last 14 days (UTC), oldest first
  vercel/shop-web  ▂▄·▄█▂··▄▆▂▄··  26 deploys, 2 failed
                       !      !
  render/shop-api  ··▂·▄··▂··▄·▂·  9 deploys, 0 failed
```

The busiest 20 projects are shown; name one to see one that is left out.

## 2. The calendar

```
deploys heatmap                  # the last 12 weeks
deploys heatmap --weeks 26 --project shop-web
```

```
Deploys per day, 2026-10-19 to 2026-12-13 (UTC)
  Mon ░ ▒ ░ ▓ ▒ ░ ▒ ░
  Tue ▒ ▓ ! ▒ █ ▒ ▓ ▒
  Wed ░ ▒ ▒ ░ ▓ ! ▒ ░
  Thu ▒ ░ ▓ ▒ ▒ ░ ▒ ▓
  Fri ░ ! ░ ░ ▒ ░ ░ ░
  Sat · · · ░ · · · ·
  Sun · · · · · · ·  
  · none  ░ few  ▒ some  ▓ many  █ most  ! a failure that day
  143 deploys, 4 failures in 8 weeks
```

Darker means more deploys, `!` marks a day with a failure. The default is 12 weeks.

## 3. Deploy storms

```
deploys bursts                   # the last 90 days: 3x the usual day, at least 5 deploys
deploys bursts --factor 4 --min 8 --json
```

```
Deploy storms of the last 90 days (UTC): 3x the usual day or more, at least 5 deploys
  Usually 3 deploy(s) on a day with any (61 such days).
  2026-11-27  14 deploys, 3 failures, 4 project(s): shop-web, shop-api, shop-admin, docs-web
```

The usual day is the median of the days that had any deploy. A day is a storm when it had at least `--factor` times that and at least `--min` deploys, so one busy day in a quiet month is not a storm of two.

## 4. Read more out of it

When the failures cluster on a weekday or an hour: [when do your deploys fail most often?](https://deploycenter.app/guides/best-time-to-deploy/#by) and [the best time to deploy](https://deploycenter.app/guides/best-time-to-deploy/). An AI agent with the [MCP server](https://deploycenter.app/docs/integrations/mcp/) asks with `deploys_insight` and the reports `trend`, `heatmap` and `bursts`; every command also answers with `--json`.

## Questions

### Why UTC?

The journal writes UTC, and a team in several time zones reads the same days.

### What counts as a deploy?

A journal line with the result live or a journaled start, as `deploys digest` counts. A failure counts on the day it happened.

### Does it ask my hosts?

No. All three read only the local deploy journal, so they work offline and cost no API call.
