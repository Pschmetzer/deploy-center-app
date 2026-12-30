<!-- https://deploycenter.app/compare/keep-pull-requests-mergeable-compared/ · 2026-12-30 · made by scripts/build-docs.py -->

# Keep pull requests mergeable: auto-merge, merge queue or deploys prs

GitHub's auto-merge merges a pull request once its checks and reviews pass, and a merge queue tests it together with the ones ahead of it so `main` stays green. Neither resolves a merge conflict: that stays with a person. `deploys prs` resolves conflicts too, with Claude when git cannot, across all your repos, but it runs on your Mac and is off until you switch it on.

## Side by side

|  | GitHub auto-merge | GitHub merge queue | `deploys prs` |
| --- | --- | --- | --- |
| Resolves a merge conflict | No | No: a conflicting pull request cannot enter the queue | Yes: git first, then a headless Claude in a temporary worktree; pushed only with no marker left and the checks passed |
| Branches that are behind | "Update branch", one click per pull request | Tested against the latest base and the pull requests ahead | Lets GitHub update them, on every pass |
| Merges green pull requests | Yes, each one you turn it on for | Yes, in queue order | With `prs set autoMerge on` |
| Keeps main green | Each pull request is checked alone | Yes: each is tested with the ones ahead of it | Each pull request is checked alone |
| Runs where | GitHub | GitHub, with CI that runs on the queue's branches | Your Mac (a pass every 5 minutes); what fails here can go to a Claude routine in the cloud |
| Set up | Allow it in the repository settings, then per pull request | A branch rule or ruleset, and CI for the `merge_group` event | None per repo: one search covers all your open pull requests; off by default |

## Which to pick

- **A few pull requests that rarely conflict:** auto-merge is enough. Turn it on, and it merges when the checks pass.
- **A busy shared main branch that must stay green:** a merge queue. It needs CI that runs for the queue's branches, and conflicts still come back to the author.
- **Many agents opening pull requests in many repos:** `deploys prs`. It resolves the conflicts the others leave, and its [speed mode](https://deploycenter.app/guides/clear-a-backlog-of-hundreds-of-pull-requests/) works through a backlog. Set it up with the guide on [keeping pull requests free of conflicts](https://deploycenter.app/guides/keep-pull-requests-free-of-conflicts-and-merged/).

**They work together.** `deploys prs` can resolve conflicts and leave merging to auto-merge or the queue: switch on `autoResolve` and leave `autoMerge` off.

## Questions

### Does deploys prs replace a merge queue?

No. A merge queue tests pull requests together before they reach main; `deploys prs` checks each one alone. Use it to resolve conflicts and let the queue merge.

### Does deploys prs merge anything by default?

No. Resolving and merging are two switches, `autoResolve` and `autoMerge`, both off until you turn them on.

### Which Claude does it use for conflicts?

The Claude Code CLI's own login on your Mac, restricted, so the repo's own Claude settings and MCP servers are ignored. No API key is needed.
