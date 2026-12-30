<!-- https://deploycenter.app/guides/merged-pull-requests-per-day/ · 2026-12-30 · made by scripts/build-docs.py -->

# Merged pull requests a day, and how many of them went live

`deploys merges` counts the pull requests merged each day (UTC) with GitHub's search, per GitHub owner, and next to it how many pull requests went out in a deploy that started, from the deploy journal. The Mac app shows today's numbers in its header: "today 7 PRs merged · 5 live". A gap that stays open is merged work that waits for a deploy. It only reads; nothing is deployed.

## 1. Run it

```
deploys merges                       # the last 14 days
deploys merges --owner example-org   # count an owner no project names
deploys merges --days 1 --json       # today only
```

The answer (made-up names):

```
Pull requests merged a day (UTC, newest first); live: in a deploy that started
  2026-12-13     7 merged     5 live   example-org 6 · kim-dev 1
  2026-12-12    11 merged    11 live   example-org 10 · kim-dev 1
  2026-12-11     4 merged     3 live   example-org 4 · kim-dev 0
Today per repo (merged / live):
  example-org/shop-web  4 / 3
  example-org/shop-api  2 / 2
```

It needs the GitHub CLI, signed in (`gh auth login`). `--days` goes up to 90, one search a day of history.

## 2. Which owners and repos

The owners and repos come from your projects and checkouts: `vercel-repos.json`, every repo a deploy came from (`merges-repos.txt`), the local checkouts of `deploys repos`, and `--owner`. Add more in `merges.json`:

```
{"owners": ["example-org"], "repos": ["example-org/docs-web"]}
```

## 3. Cache and rate limit

Each day is kept in `merges-cache.json`: a day that ended is final, today is asked again after 15 minutes (`--refresh` asks now). GitHub's search allows 30 calls a minute, so the calls are spaced; on the limit the run stops, keeps what it counted and says so. A count it could not read shows as `?`.

## 4. When merged work waits

Which merged commits are not live yet, per project: [what is not released yet](https://deploycenter.app/guides/what-is-not-released-yet/). One commit: [is my commit live yet?](https://deploycenter.app/guides/is-my-commit-live-yet/) How often and how fast you ship over weeks: [DORA metrics from your deploys](https://deploycenter.app/guides/dora-metrics-from-your-deploys/). An AI agent with the [MCP server](https://deploycenter.app/docs/integrations/mcp/) asks with `deploys_merges`.

## Questions

### Why UTC days?

GitHub's search reads a bare date as a UTC day, so the counts and the cache use the same days.

### Is the count exact past 1000 pull requests?

Yes. Only the total count of the search is read, not the list of items, and the total is exact.

### What counts as live?

A pull request listed in a deploy that started and did not fail, get cancelled or roll back, once per day and repo.
