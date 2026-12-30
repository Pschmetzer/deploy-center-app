<!-- https://deploycenter.app/compare/free-disk-space-on-a-mac-compared/ · 2026-12-30 · made by scripts/build-docs.py -->

# Free disk space on a developer Mac: Storage settings, commands or deploys disk

The Storage pane in System Settings shows the big categories and empties the Trash, but most of what fills a developer Mac (Docker, package caches, old worktrees, simulators) sits in folders it does not split up. Commands by hand (`docker system prune`, `npm cache clean`, deleting DerivedData) reach all of it, one tool at a time, with no record. `deploys disk` measures every category in one run, frees only what comes back by itself, and leaves everything that holds data to a click or `--yes`.

## Side by side

|  | macOS Storage settings | Commands by hand | `deploys disk` |
| --- | --- | --- | --- |
| Shows where the space goes | Broad categories (Applications, Documents, Developer, System Data …) | Whatever you ask: `du`, `docker system df`, one folder at a time | Every category in one run: old worktrees, Docker, each package cache, Xcode, simulators, Claude Code transcripts, `~/.cache`, snapshots; cached 6 hours |
| Docker and package caches | Not split up | Yes, one command per tool | Yes: Docker's build cache older than 3 days and dangling images, npm, pnpm, Yarn and Homebrew caches |
| Build folders of old worktrees | No | By hand, per folder | Yes (`deploys clean`): only in worktrees nobody works in |
| What holds data | Your own choice of files | Whatever the command removes, volumes included if you ask | Docker volumes, backups, archives and models only by click or `--yes`, with a plan first |
| Runs by itself | Optional: empty the Trash after 30 days | No, unless you write a script | Off until you switch it on; then below a free-space line you set, at most every 6 hours, with a notification and a journal entry |
| What it costs | Built into macOS | Free | Invite-only; the CLI and the app's "Free Disk Space" window |

## Which to pick

- **Photos, downloads and mail fill the disk:** the Storage pane is enough. Its recommendations and the file lists per category are made for that.
- **You know the one cache that grew:** its own command is quickest, for example `docker builder prune` or `npm cache clean --force`.
- **Agents, worktrees and containers fill it again every week:** `deploys disk`. One look shows all of it, `deploys disk free --yes` runs the safe steps together, and `deploys disk schedule on --yes` does it below a line you set. The steps are in the guide on [freeing disk space on a developer Mac](https://deploycenter.app/guides/free-disk-space-on-a-developer-mac/).

```
deploys disk                         # where the space goes, per category
deploys disk free                    # the plan; deletes nothing
deploys disk free --yes              # only what comes back by itself
deploys disk schedule on --min-free 100 --yes   # below 100 GB free, by itself
```

**They work together.** The Storage pane still empties the Trash, which `deploys disk free` never touches, and what `deploys disk clear` moves to the Trash frees space only once it is emptied.

## Questions

### Does deploys disk delete my Docker volumes?

Not in `disk free` or the automatic run. `deploys disk clear docker-volumes` removes unused volumes with their data, and only by click or `--yes`.

### Does it delete Claude Code transcripts?

No. Claude Code deletes them itself after 30 days; `cleanupPeriodDays` in `~/.claude/settings.json` sets fewer.

### Does anything run without me?

Only after `deploys disk schedule on --yes`, and then only the steps `disk free` runs, below the free-space line you set.
