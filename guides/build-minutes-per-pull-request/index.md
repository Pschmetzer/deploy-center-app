<!-- https://deploycenter.app/guides/build-minutes-per-pull-request/ · 2026-12-30 · made by scripts/build-docs.py -->

# What each pull request costs in build minutes

`deploys cost-per-pr` adds up the build minutes behind each pull request over the last 30 days, failed builds included, and puts a price on them when you have set one. The dearest pull requests come first, so you see which change kept the builders busy.

## 1. Run it

```
deploys cost-per-pr                  # the last 30 days, the ten dearest
deploys cost-per-pr --days 90 --top 0  # every pull request
deploys cost-per-pr --project shop-web
deploys cost-per-pr --json
```

The answer looks like this (made-up pull requests):

```
Builds behind 12 pull requests, last 30 days: 84 min · $0.67
  per pull request: 7 min · $0.06
  builds that name no pull request: 3, 11 min

  acme/shop#118  21 min · $0.17  3 builds (1 failed)  Checkout: new payment form
  acme/shop#121  15 min · $0.12  2 builds  Search: faster filters
  acme/shop#109  9 min · $0.07  1 build  Fix typo in footer
```

## 2. How it counts

When Deploy Center starts a deploy, it writes the pull requests that deploy takes live into its journal (`deploys shipped` lists them). When the build ends, the journal gets its length. `cost-per-pr` splits each build's seconds evenly over the pull requests it took along:

- A failed build counts too: it cost the same minutes.
- A build that names no pull request, such as a redeploy, is counted apart.
- Only deploys that went through Deploy Center are in the journal. A build a host ran on its own on every push is not.

## 3. Put a price on it

Minutes become money with your price of a build minute. Set it once per host:

```
deploys price set vercel 0.008
deploys price set render 0.01
```

The environment variable `DEPLOYS_VERCEL_USD_PER_MIN` does the same for one run. Vercel and Render can carry a price. When a build ran on a host without a price, the list is sorted by minutes instead, and the answer says how to set one.

## 4. Act on the dearest

A pull request with many builds was usually deployed in several steps, or failed a few times on the way. Two things help:

- Deploy what changed once a day instead of after every merge, see [a scheduled daily deploy](https://deploycenter.app/guides/scheduled-daily-deploy/).
- Let a failed build be fixed before the next try, see [auto-fix failed builds with Claude](https://deploycenter.app/guides/auto-fix-failed-vercel-builds-with-claude/).

The Mac app shows the five dearest pull requests in the Costs sheet. An AI agent with the [MCP server](https://deploycenter.app/docs/integrations/mcp/) asks with `deploys_cost_per_pr`.

## Questions

### Does deploys cost-per-pr start a deploy?

No. It reads the journal on your Mac and prints. Nothing starts a build, a deploy or a rollback without a click or a command with `--yes`.

### Is the cost my bill?

No, an estimate: build minutes times your price of a minute. `deploys forecast` reads this month's Vercel bill instead.

### Why does it say no build names a pull request?

The deploys of the period did not go through `deploy` or `deploy-changed`, which write the pull requests into the journal.

### Does it ask a host or GitHub?

No. Everything comes from the journal, so it works offline.
