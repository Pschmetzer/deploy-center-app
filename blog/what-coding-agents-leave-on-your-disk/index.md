<!-- https://deploycenter.app/blog/what-coding-agents-leave-on-your-disk/ · 2026-12-30 · made by scripts/build-docs.py -->

# What coding agents leave on your disk

Each parallel agent session gets a git worktree, installs its packages and builds, and the folder stays when the session ends. Add Docker's build cache and the package caches, and a Mac fills up in a week. Most of it comes back with the next install; some of it holds data. Deploy Center frees the first kind with one command and leaves the second to a click or `--yes`.

## One session, one worktree, one node_modules

An agent that works in parallel with others gets its own git worktree, so two sessions never edit the same files. Each worktree then installs its packages and builds: `node_modules`, `.next`, `.turbo`, `dist`, `target`. A web project's worktree easily holds a gigabyte or more once it has built. Ten sessions a day for a week, and the worktrees alone take more than the projects ever did. When the session ends, the folder stays.

## And the rest

Around the worktrees grow the caches every tool keeps: Docker's build cache and old images, the npm, pnpm, Yarn and Homebrew caches, Xcode's DerivedData and simulators, models in `~/.cache`. Claude Code keeps its transcripts in `~/.claude/projects` and removes them after 30 days by itself. None of this is a leak; each tool keeps what makes its next run faster. But nobody adds it up.

```
deploys disk                 # where the space went, per category
deploys clean                # build output of old worktrees: the report
deploys clean --worktrees    # also merged worktrees without changes
```

## What comes back and what does not

The line that matters is not old or new, it is whether the next install or build brings it back. Build output in a worktree nobody touched for two days comes back with `npm install`. A worktree whose branch is merged and has no uncommitted change is already on GitHub. A package cache fills again on the next install. These can go without asking much. A Docker volume holds a database. An iPhone backup, an Xcode archive, a trained model or an unmerged branch is work you would miss. Those go only when you say so, one by one, with a plan first.

```
deploys disk free            # the plan; deletes nothing
deploys disk free --yes      # only what comes back by itself
deploys disk schedule on --min-free 100 --yes   # below 100 GB free, by itself
```

`deploys disk free --yes` runs only steps from the first group: `deploys clean --docker` for old worktrees and Docker's build cache, the package caches, old DerivedData, unavailable simulators. Everything from the second group is a `deploys disk clear …` command of its own that shows its plan without `--yes`. On macOS, a worktree whose `node_modules` is a full copy while its lockfiles equal the main checkout's can share the main checkout's packages as an APFS clone.

## What it does not do

It never touches the main checkout of a repo, a worktree changed in the last two days, or anything git tracks. It does not empty the Trash, so what a clear command moved there frees space only once you empty it. And the automatic run is off until you switch it on with a free-space line you choose. The steps are in the guide on [freeing disk space on a developer Mac](https://deploycenter.app/guides/free-disk-space-on-a-developer-mac/), and the [comparison with the Storage settings and commands by hand](https://deploycenter.app/compare/free-disk-space-on-a-mac-compared/) shows where each fits.

## Questions

### Does deploys clean delete a worktree an agent still uses?

No. A worktree changed in the last two days (`--days`) is left alone, and with `--worktrees` only merged worktrees without uncommitted changes are removed, with `git worktree remove` and no force.

### Does it delete Claude Code transcripts?

No. Claude Code removes them after 30 days itself; `cleanupPeriodDays` in `~/.claude/settings.json` sets fewer.

### Can it run every night?

Yes, once you switch it on: `deploys disk schedule on --yes` frees space below the line you set, or `deploys clean schedule on` runs the worktree cleanup daily at 04:30.
