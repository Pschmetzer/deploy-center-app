<!-- https://deploycenter.app/guides/github-actions-minutes-per-workflow/ · 2026-12-30 · made by scripts/build-docs.py -->

# GitHub Actions minutes per repo and workflow

`deploys ci-minutes` reads the GitHub Actions runs of your projects' repos and adds up the minutes per repo and per workflow over the last 30 days, the most first, with the failed runs. With `--price` it puts a cost on them. It cancels and re-runs nothing.

## 1. Run it

```
deploys ci-minutes
deploys ci-minutes --days 7
deploys ci-minutes --repo acme/shop
deploys ci-minutes --price 0.008     # GitHub's Linux runner, USD a minute
deploys ci-minutes --json
```

The answer looks like this (made-up repos and workflows):

```
GitHub Actions, last 30 days: 1284 min in 312 runs  $10.27
  acme/shop  1102 min, 268 runs, 14 failed  $8.82
    Tests  744 min, 186 runs, 4 min each, 9 failed  $5.95
    E2E  298 min, 41 runs, 7.3 min each, 5 failed  $2.38
    Lint  60 min, 41 runs, 1.5 min each  $0.48
  acme/docs  182 min, 44 runs  $1.46
    Build docs  182 min, 44 runs, 4.1 min each  $1.46
Minutes are an estimate by the wall clock, from start to end of each run, rounded up: parallel jobs count once, so GitHub can bill more. Public repos and the free minutes of a plan are not billed.
```

## 2. How it counts

For each GitHub repo of your projects, or each `--repo` you name, it asks `gh` for the workflow runs that started in the period, up to 500 per repo. A run's minutes go from its start to its last update, rounded up per run as GitHub bills them. Failed and timed-out runs count, and are named.

It is an estimate, not the bill: public repos and the free minutes of a plan are not charged, and larger runners cost more than the Linux price. A repo whose runs cannot be read (Actions off, or no access) is listed as not readable.

## 3. Cut the dearest workflow

Two settings in the workflow file often save the most. Cancel a run when a newer push to the same branch starts one, and skip runs for changes that do not need them:

```
concurrency:
  group: ${{ github.workflow }}-${{ github.ref }}
  cancel-in-progress: true

on:
  push:
    paths-ignore:
      - "docs/**"
      - "**.md"
```

Run `deploys ci-minutes` again a week later to see the difference. For the build minutes on the hosts, see [what each pull request costs in build minutes](https://deploycenter.app/guides/build-minutes-per-pull-request/).

## 4. In the Mac app and for agents

The Mac app shows "GitHub Actions minutes" in the Costs sheet; "Check" runs the same read. An AI agent with the [MCP server](https://deploycenter.app/docs/integrations/mcp/) asks with `deploys_ci_minutes`.

## Questions

### Does deploys ci-minutes cancel or start anything?

No. It reads the runs and prints. It cancels and re-runs nothing, and nothing starts a build, a deploy or a rollback without a click or a command with `--yes`.

### What does it need?

The GitHub command line `gh`, logged in with access to the repos.

### Is the cost my GitHub bill?

No, an estimate: the minutes times the price you give. Public repos and a plan's free minutes are not billed by GitHub.

### Why is a repo not readable?

Actions is off for it, or your `gh` login has no access to its runs.
