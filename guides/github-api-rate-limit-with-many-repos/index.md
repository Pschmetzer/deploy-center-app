<!-- https://deploycenter.app/guides/github-api-rate-limit-with-many-repos/ · 2026-12-30 · made by scripts/build-docs.py -->

# GitHub's API rate limit with many repos: what Deploy Center spends

GitHub allows a fixed number of API calls per hour for your login. Deploy Center reads each branch head with the ETag of its last answer, and an unchanged branch comes back as `304 Not Modified`, which GitHub does not count. Under 1000 calls left it reads three repos at a time instead of eight. Under 300 it reads only the branch heads and skips comparisons and open pull requests until the hour resets. `deploys github-budget` shows what is left.

## 1. See what is left

```
deploys github-budget
{"remaining":4210,"limit":5000,"reset":1765623600}
```

`reset` is the Unix time the hour starts again. When the budget is nearly spent, the app says so and the counts of waiting commits come back after the reset; what decides "has changes" (the branch head) is still read.

## 2. Spend less

```
deploys status --no-github             # what builds and failed: platforms only, no GitHub call
DEPLOYS_NO_GITHUB=1 deploys list        # the same for any command
DEPLOYS_PARALLEL=4 deploys changed      # fewer reads at once (default 8)
```

While nobody pushes, a refresh costs almost nothing: the heads answer 304. What costs calls is the comparison of the live commit with the branch and the open pull requests of each repo; these are the reads left out when the budget runs low.

## 3. Know whose budget it is

```
gh auth status                          # which login the calls count against
deploys details example-org/shop-web    # one repo in depth, when the overview is not enough
```

The calls go through the GitHub CLI's login, so they share the hour with everything else that uses it, such as scripts, other tools or a busy Claude Code session with `gh`. GitLab limits per minute instead; only GitHub's budget switches a reload to branch heads, for GitLab repos too.

## Questions

### Why do my waiting counts disappear for a while?

Fewer than 300 calls were left, so only branch heads were read. The counts come back after the hourly reset.

### Does a 304 really cost nothing?

Yes. GitHub does not count a conditional request that answers `304 Not Modified` against the hourly budget. Deploy Center keeps the answers in `~/.config/deploys/etag` and drops ones untouched for a week.

### Can I turn GitHub off completely?

Yes. `DEPLOYS_NO_GITHUB=1` asks no git host at all, but then nothing counts as changed, because the branch heads are unknown.
