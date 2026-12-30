<!-- https://deploycenter.app/guides/do-big-pull-requests-fail-more/ · 2026-12-30 · made by scripts/build-docs.py -->

# Do big pull requests fail more often? Measure it on your deploys

`deploys pr-size` takes the builds of the last 30 days that named their pull requests in the deploy journal, asks GitHub how big each pull request was, and sorts them into S (under 50 lines), M (under 400), L (under 1000) and XL. Per size it shows how many builds failed. When the biggest fail more than the smallest, it says so. It only reads.

## 1. Run it

```
deploys pr-size
deploys pr-size --days 90
deploys pr-size --project shop-web
deploys pr-size --top 0      # every pull request, biggest first
deploys pr-size --json
```

The answer looks like this (made-up repos and numbers):

```
Pull requests behind the builds, last 30 days: 42

  S   under 50 lines   18 PRs, 20 builds, 5% failed
  M   50 to 399        15 PRs, 17 builds, 12% failed
  L   400 to 999       6 PRs, 7 builds, 29% failed
  XL  1000 or more     3 PRs, 4 builds, 50% failed

  XL pull requests failed 50% of their builds, S ones 5%: smaller pull requests ship more safely.

Median size per repo:
  acme/shop  120 lines over 30 PRs
  acme/docs  35 lines over 12 PRs

Biggest:
  acme/shop#412  1840 lines, 37 files  XL  2 of 2 builds failed  Move checkout to the new API
```

## 2. How it counts

A deploy started by Deploy Center writes the pull requests it takes along into the journal (what `deploys shipped` shows). Each of those pull requests gets the result of that build: one that went into a failed build counts as failed. The size is lines added plus lines deleted, and the number of files, asked of GitHub once per pull request and kept, because a merged pull request no longer changes.

The verdict compares the smallest and the biggest size that have at least three builds. With fewer builds there is no verdict: a handful of builds proves nothing.

## 3. What to do with it

When XL pull requests fail far more often, split them: one pull request per change, a refactoring apart from the feature that needs it. The median per repo shows where pull requests grow. The biggest list names the ones to look at. The usual way to keep them small is a feature flag, so half-done work can be merged switched off.

## 4. In the Mac app and for agents

In the Mac app, the Costs window has a "Pull request size" card with the four sizes and the verdict. An AI agent with the [MCP server](https://deploycenter.app/docs/integrations/mcp/) asks with `deploys_pr_size`.

## Questions

### Does deploys pr-size change anything?

No. It reads the journal and GitHub and prints. It starts no build, deploy or rollback.

### Why does it find no pull requests?

Only builds started by Deploy Center (`deploy` and `deploy-changed`) write their pull requests into the journal. Builds that a host started on its own on a push are not there.

### What does it need?

The GitHub command line `gh`, logged in with access to the repos, for the sizes.
