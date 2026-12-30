<!-- https://deploycenter.app/guides/flaky-and-red-github-actions-workflows/ · 2026-12-30 · made by scripts/build-docs.py -->

# Flaky and red GitHub Actions workflows, across repos

`deploys ci-health` reads the workflow runs on the default branch of each of your projects' repos over the last 14 days. Per workflow it shows whether it is red now and since when, the share of runs that passed, and the flaky runs: a failure on a commit that later passed on the same commit. Red first. It re-runs and cancels nothing.

## 1. Run it

```
deploys ci-health
deploys ci-health --days 30
deploys ci-health --repo acme/shop
deploys ci-health --markdown     # a table for an issue or a chat
deploys ci-health --json
```

The answer looks like this (made-up repos and workflows):

```
CI on the default branches, last 14 days: 1 red now, 6 flaky runs
  acme/shop (main)
    RED    E2E  71.4% of 28 passed, 5 flaky, red for 9h: https://github.com/acme/shop/actions/runs/1234
    green  Tests  96.4% of 56 passed, 1 flaky
    green  Lint  100% of 56 passed
  acme/docs (main)
    green  Build docs  100% of 12 passed
```

With a red workflow the command exits 1, so it fits a script; `--exit-zero` keeps 0. `--days` takes 1 to 90.

## 2. How it counts

For each GitHub repo of your projects, or each `--repo` you name, it asks `gh` for the runs on the default branch in the period, up to 300 per repo. Only finished runs count: a success, or a failure, a timeout or a startup failure. Cancelled and skipped runs are left out.

- **Red now**: the last finished run failed. Since is the first failure after the last success.
- **Pass rate**: the share of finished runs that passed.
- **Flaky**: a failed run whose commit passed later in the same workflow, usually a re-run. The code did not change, so the test or the runner did.

## 3. What to do with it

A workflow that has been red for hours on the default branch blocks everyone who merges after it. Open the link of the last run and fix it first. A workflow with many flaky runs costs minutes and trust: find the test that fails now and then, and quarantine or fix it rather than re-running until green.

If you deploy from the default branch, let a deploy wait for green CI: see [deploy only when CI is green](https://deploycenter.app/guides/deploy-only-when-ci-is-green/). For the minutes the runs cost, see [GitHub Actions minutes per repo and workflow](https://deploycenter.app/guides/github-actions-minutes-per-workflow/).

## 4. In the Mac app and for agents

In the Mac app, the command palette has "Copy the CI health (Markdown)": it copies the table and says what is red. An AI agent with the [MCP server](https://deploycenter.app/docs/integrations/mcp/) asks with `deploys_ci_health`.

## Questions

### Does deploys ci-health re-run anything?

No. It reads the runs and prints. It re-runs and cancels nothing, and nothing starts a build, a deploy or a rollback without a click or a command with `--yes`.

### What does it need?

The GitHub command line `gh`, logged in with access to the repos.

### Why only the default branch?

That is where a red workflow hurts everyone. Pull request branches are red while work is in progress, which is normal.

### Why is a repo not readable?

Actions is off for it, or your `gh` login has no access to its runs.
