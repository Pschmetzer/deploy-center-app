<!-- https://deploycenter.app/guides/keep-pull-requests-free-of-conflicts-and-merged/ · 2026-12-30 · made by scripts/build-docs.py -->

# Keep many pull requests free of conflicts, and merge the green ones

`deploys prs` reads every open pull request you wrote, in every repo, with one search. A pass merges the base into a conflicting branch (with Claude Code when git cannot do it alone), lets GitHub update branches that are behind, and merges the ones that are green. Resolving and merging are both off until you turn them on, and it never rebases or force-pushes.

## 1. See what blocks each one

```
deploys prs                          # your open pull requests and what blocks each one
deploys prs run --dry-run            # what one pass would do; touches nothing
```

Each pull request gets a state (conflict, behind, ready, red, pending, changes requested, draft) and the risk light of a deploy from the files it changes: migrations red; lockfiles, env files and build config yellow.

## 2. Turn on what it may do

```
deploys prs set autoResolve on       # resolve merge conflicts (off by default)
deploys prs set autoMerge on         # merge green pull requests (off by default)
deploys prs allow example-org/shop-web   # only these repos (empty: all)
deploys prs schedule on              # one pass every 5 minutes; the first only reports
```

In the Mac app: Settings → Pull Requests. A pass has caps: 2 conflict resolves and branch updates per pass (`perRun`), 8 per day (`perDay`) and 10 merges per pass (`mergesPerRun`). `deploys prs set perRun 4` changes one; 0 means no cap.

**autoMerge also merges Autofix's pull requests.** A [fix for a failed build](https://deploycenter.app/guides/auto-fix-failed-vercel-builds-with-claude/) that is ready is merged like any other, and if the build is still red, Deploy Center deploys it: live without a review.

## 3. The rules a pass keeps

- Never a rebase, a force push, an admin merge, or a merge with red or missing checks.
- A conflict is resolved in a temporary worktree; a merge commit is pushed only when no marker is left and Claude reports that the repo's checks passed.
- The merge train is on by default: several pull requests per base can be merged in one pass, with main merged into each branch right before its merge. In a repo with checks a pushed branch waits for them. `deploys prs set train off` goes back to at most one merge per repo and base per pass.
- After a conflict was resolved, a Vercel preview build of the branch runs before the merge, for every Vercel project of the repo. It costs build minutes; `deploys prs set cloudTypecheck off` switches it off.
- A branch that a busy Claude Code session on this Mac has checked out is skipped, and so are forks.
- Merging is all it does: whether a merge to main deploys stays up to your hosts.

## 4. What this Mac cannot resolve

`deploys prs set cloudResolve on` hands a conflict that failed here to a Claude Code routine in the cloud. The routine merges the base into the branch and pushes; it never opens, closes or merges a pull request, so the next pass merges it as usual.

## 5. A backlog of hundreds

```
deploys speed on                     # rounds without a pause, one worker per repo
deploys speed set deploy off         # the default: the deploys stay with you
deploys speed status                 # merges per minute, deploys, load
```

Speed mode runs rounds back to back with one worker per repo, as many as the Mac has cores, without the caps above. A round waits only while memory or swap is tight; a high CPU load never stops it. It deploys only after `deploys speed set deploy on` (off by default): then what changed goes live after a round that merged something. Speed mode itself is off by default; `deploys speed off` ends it.

## Questions

### Does it need setup per repo?

No. One search, `is:pr is:open author:@me`, covers every repo. `allow` and `deny` narrow it.

### Which Claude account resolves conflicts?

The Claude Code CLI's own login, with the repo's Claude settings and MCP servers ignored. `deploys prs claude use` picks another saved account.

### Will it merge a pull request with failing checks?

No. Only green ones, unless you allow a repo without any checks with `set mergeWithoutChecks on`.

### What do the conflict fixes use?

`deploys prs-usage` lists the Claude runs and tokens per repo for the last 7 days (`--days` for more); `--json` adds the cost the CLI names. Only time, repo and counts are kept, no text.
