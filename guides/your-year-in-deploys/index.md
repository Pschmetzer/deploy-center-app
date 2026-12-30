<!-- https://deploycenter.app/guides/your-year-in-deploys/ · 2026-12-30 · made by scripts/build-docs.py -->

# Your year in deploys

`deploys wrapped` reads the local deploy journal and sums up a year: how many deploys went live, failed and were rolled back, across how many projects, the project shipped most, the busiest day, month and weekday, the fastest and slowest build, the build time in all, and the longest run of deploys without a failure. It asks no host and changes nothing.

## 1. Run it

```
deploys wrapped                 # this year
deploys wrapped --year 2025
deploys wrapped --markdown      # for a team post or a retro
deploys wrapped --json
```

The answer looks like this (made-up projects):

```
2026 in deploys
  1284 deploys went live across 9 projects; 37 failed, 4 rollbacks
  shipped most: shop-web (512)
  busiest day: 2026-09-17 (31)
  busiest month: 2026-11 (188)
  busiest weekday: Tuesday
  longest run without a failure: 146 deploys
  build time in all: 71.4 h
  first: docs-web on 2026-01-05, last: shop-api on 2026-12-12
  fastest build: 9s (blog-web, 2026-03-02)
  slowest build: 14m 08s (shop-web, 2026-06-21)
```

## 2. Where the numbers come from

Every deploy, rollback and failure Deploy Center sees is a line in its journal on your Mac. `wrapped` reads the lines of the year: a deploy counts as live when it went live or was forced, and a run without a failure ends at the first failed deploy of any project. Dates are your Mac's local dates. A deploy started outside Deploy Center counts once it has seen it.

For the four DORA numbers (deploy frequency, lead time, change failure rate, time to restore) over any window, see [DORA metrics from your deploys](https://deploycenter.app/guides/dora-metrics-from-your-deploys/); for the longest current run, [deploys in a row without a failure](https://deploycenter.app/guides/deploys-in-a-row-without-failure/).

## 3. Share it

`--markdown` prints a list for a team post or a year-end retro. The project names are yours: in a public post, check them first. Nothing leaves your Mac unless you paste it somewhere.

## 4. In the Mac app and for agents

The Mac app copies the same review from the journal's Markdown menu ("Copy the year in deploys"). An AI agent with the [MCP server](https://deploycenter.app/docs/integrations/mcp/) asks with `deploys_wrapped`.

## Questions

### Does deploys wrapped ask a host?

No. It reads the journal on your Mac only, and changes nothing.

### Why are deploys from before I installed Deploy Center missing?

The journal starts with the first deploy Deploy Center saw. Deploys before that are not in it.

### Can I see last year?

Yes: `deploys wrapped --year 2025`, as far as the journal goes back.

### What counts as a failure in the run?

A deploy of any project whose build failed. The run counts the deploys that went live in a row without one.
