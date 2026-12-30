<!-- https://deploycenter.app/blog/ten-agents-one-main-branch/ · 2026-12-30 · made by scripts/build-docs.py -->

# Ten agents, one main branch

Many Claude Code sessions on one repo make three quiet messes: pull requests that stop merging, local checkouts that fall far behind `main`, and work left in worktrees nobody opens again. A conflict pass, a checkout sync with a rescue, and one deploy a day keep it in order.

## What goes wrong

One session on one repo is easy. Ten sessions on the same repo, each in its own worktree or in the cloud, each opening a pull request, is a different job. Three things pile up quietly:

- **Conflicts.** Every merge moves `main`, and the pull requests opened an hour ago no longer merge. Each one waits for someone to merge the base branch in.
- **Stale checkouts.** The main checkout on your Mac stays on the branch it was last on. A few days later it is hundreds of commits behind, and the next local session starts from old code.
- **Left-behind work.** A session that stopped, or was archived by mistake, leaves changes in its worktree that nobody committed.

And at the end of the day there are thirty merges and, with auto-deploy on, thirty builds.

## 1. Let a pass keep pull requests mergeable

```
deploys prs                       # every open pull request of yours and what blocks it
deploys prs run --dry-run         # what one pass would do
deploys prs set autoResolve on    # resolve conflicts (off by default)
deploys prs schedule on           # a pass every 5 minutes
```

A pass merges the base branch into each conflicting pull request in a temporary worktree. When git cannot do it alone, a headless Claude resolves the conflict and runs the repo's checks; it pushes only when no marker is left and the checks pass. With `autoMerge` on, it merges the green ones. Both are off until you switch them on. Details: [keep many pull requests free of conflicts](https://deploycenter.app/guides/keep-pull-requests-free-of-conflicts-and-merged/).

## 2. Keep checkouts on origin, and rescue what was left

```
deploys repos status              # what each checkout is and what a sync would do
deploys repos sync --yes          # back on top of origin, only where nothing is lost
deploys repos stranded            # folders with work nobody committed or pushed
deploys repos rescue shop-web-wt --yes   # a new branch and a draft pull request
```

`repos sync` moves a checkout only when that cannot lose anything; everything else is named and left for you. `rescue` never touches the folder: it builds the commit in a temporary index and pushes it as a new branch with a draft pull request, and refuses when the changes hold something that looks like a secret. Details: [keep local checkouts on origin/main](https://deploycenter.app/guides/keep-checkouts-on-origin-main-and-rescue-left-behind-work/).

## 3. Deploy once, not per merge

```
deploys sessions --summary        # today's cloud sessions: started, with a PR, merged, live
deploys deploy-changed            # what is merged and not live; starts nothing
deploys deploy-changed --when-green --yes   # one deploy per project, CI green
```

With auto-deploy off, merges cost nothing. One `deploy-changed` turns the day's merges into one build per project, and `--when-green` takes only commits whose CI passed. Nothing starts without `--yes` or a click.

## 4. Look at the sessions, not only the code

`deploys control list` shows which sessions on this Mac are stuck, wait for you or ask a permission question; `deploys local-sessions` adds idle time and the same task started twice. The Mac app's "Done today" bar lists the desktop sessions that finished today. That is where a stopped session is noticed before its worktree is forgotten. See [keep an eye on many Claude Code sessions](https://deploycenter.app/guides/keep-an-eye-on-claude-code-sessions/).

## Questions

### Does any of this merge or deploy on its own?

Only what you switch on. The pull request pass resolves and merges only with `autoResolve` and `autoMerge` set, and `deploy-changed` starts nothing without `--yes`.

### Does it need an API key for Claude?

No. Conflict fixes run with the Claude Code CLI's own login, restricted, so the repo's own Claude settings and MCP servers are ignored.

### Can a rescue publish private work?

It says when the repo is public before it pushes, and the automatic mode never rescues into a public repo.
