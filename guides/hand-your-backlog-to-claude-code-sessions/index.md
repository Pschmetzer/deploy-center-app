<!-- https://deploycenter.app/guides/hand-your-backlog-to-claude-code-sessions/ · 2026-12-30 · made by scripts/build-docs.py -->

# Hand your backlog to Claude Code sessions, a bundle at a time

`deploys dispatch` reads the idea lists and backlogs of your repos, turns the open items into one queue and hands them to Claude Code sessions, 1 to 3 items of one repo each. Looking costs nothing and starts nothing. Sessions only start with `tick --yes`, `start --yes` or after you turned the schedule on. Nothing is merged or deployed.

## 1. See the queue

Deploy Center looks in every repo of `deploys repos` for `IDEEN*.md`, `IDEAS*.md`, `BACKLOG*.md`, `TODO*.md` and `ROADMAP*.md`, at the top and in `docs/`, as they are on origin's default branch. An item is a list line that is not done.

```
deploys dispatch                      # the queue: every open item and where it would run
deploys dispatch list --repo acme/shop
```

For a repo with three open items and one ticked off it prints:

```
3 queued (1 on this Mac, 2 in the cloud), 0 left out
acme/shop
  cloud  0426598819  Fix the footer links on small screens
  cloud  3056732948  Add a sitemap for the blog pages
  mac    3954911578  Widget for the iOS app shows stale data
```

## 2. Plan a task list without starting anything

Have a list that is not in a backlog yet? `plan` sorts it into 1 to 3 bundles of related tasks, suggests a model for each and writes a ready session brief. It only writes text: nothing is started, sent or saved as state.

```
deploys dispatch plan tasks.md --repo acme/shop --out briefs
deploys dispatch plan --task "Fix the footer" --task "Add a sitemap"
```

## 3. Start, once or on a schedule

`--dry-run` shows what would go out now. `tick --yes` starts as many bundles as there is room for. `schedule on` does that every 10 minutes; turning it on is your consent.

```
deploys dispatch tick --yes --dry-run    # what would start
deploys dispatch tick --yes              # start it
deploys dispatch schedule on             # every 10 minutes (schedule off stops it)
deploys dispatch status                  # what runs, and the room left
```

Your own tasks, outside any backlog, go out right away and before the backlog:

```
deploys dispatch start --repo acme/shop --yes "Fix the footer" "Add a sitemap"
```

## 4. Where a session runs

In the cloud by default, on each of your saved Claude accounts by the quota it has left, or through a routine of `deploys tasks`. Run `deploys dispatch approve` once in a terminal so Claude may work in the start folder.

Only what needs your Mac runs on it: an item that names Xcode, a simulator, Swift, a Mac app or a local database, a repo without a GitHub remote, or an app file in a repo that needs the Mac. Local sessions run headless in a new worktree, only while the load guard is green, at most 2 at once. A cloud session clones from GitHub and sees only what is pushed.

Limits you can change with `deploys dispatch set`: 3 items per session (`perSession`, at most 10), 25 cloud sessions at once (`cloudMax`), 2 on the Mac (`localMax`), 6 hours until an unfinished item may go out again (`ttlHours`), model Sonnet.

## What is not started

- Lines the list calls done or turned down: `[x]`, ✅, struck through, `[rejected]`, a section "Done" or "Erledigt", archive files.
- Items whose `[dc-task:…]` marker is in a commit on the default branch, or that an open pull request has.
- Items already handed out. One whose session failed waits an hour.
- Everything of a repo while GitHub does not answer for its pull requests, so nothing is built twice.
- Local items while the load guard is not green.

What stands first in a list goes out first, and the repos take turns. So put what matters at the top.

## Why bundles, not one session per task

Each session first has to clone and understand the repo. Three items in one session pay that once, end in one pull request you review once, and take one of your places instead of three. Items of one bundle always belong to one repo. If your account allows only a few sessions at once, raise `perSession`.

## Questions

### Can it deploy or merge by itself?

No. A session opens a pull request. deploys dispatch never merges or deploys, and tells each session not to.

### Does looking at the queue cost anything?

No. list, plan, status and --dry-run start no Claude session.

### How does it know an item is finished?

A session puts the item's [dc-task:…] marker into its commits and pull request and ticks the item in the backlog file. Deploy Center checks the default branch and the open pull requests before anything goes out.

### Where are the settings?

In dispatch.json in the config folder, only readable by your user. What went out is in dispatch-state.json next to it.
