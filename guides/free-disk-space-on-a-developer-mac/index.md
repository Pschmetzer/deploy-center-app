<!-- https://deploycenter.app/guides/free-disk-space-on-a-developer-mac/ · 2026-12-30 · made by scripts/build-docs.py -->

# Free disk space on a developer Mac, and know what comes back

`deploys disk` measures where the space goes: Docker, package caches, Xcode, simulators, old worktrees, Claude Code transcripts, the Trash and more, each with a time limit at low priority. `deploys disk free --yes` then clears only what comes back by itself on the next install or build. What cannot come back, such as Docker volumes or the Trash, goes only one at a time, with a click or `--yes`. Without `--yes` nothing is deleted.

## 1. See where it goes

```
deploys disk                    # where the space goes, per category (kept 6 hours)
deploys disk --refresh
deploys disk free               # what would go; nothing is deleted
deploys disk free --yes         # only what comes back by itself
```

A category that runs out of time shows its last full count, marked as such. When the used space is far above what was measured, the rest is named as not assigned (other users, system data, local snapshots).

## 2. What comes back, and what does not

| What | How it comes back |
| --- | --- |
| npm, pnpm, Yarn and Homebrew caches, Xcode DerivedData, Docker build cache | downloaded or built again on the next install or build |
| Unavailable simulators, Xcode test devices | made again by Xcode |
| Installers, app leftovers, Xcode archives | from the Trash, until you empty it |
| Docker volumes | **not at all**: only by itself, with a click or `--yes` |
| The Trash | not at all |

The full list, with every category, is in the [CLI reference](https://deploycenter.app/docs/cli/) under "Disk". Claude Code transcripts, the Claude app's folders, downloaded models and anything git tracks are never touched by `disk free`.

## 3. One category at a time

```
deploys disk clear sim-runtimes          # older simulator runtimes; the newest stays
deploys disk clear docker-volumes        # unused volumes, WITH their data
deploys disk clear installers            # old .dmg, .pkg, .xip in Downloads: to the Trash
deploys disk clear xcode-archives        # Xcode archives older than 90 days: to the Trash
```

Each shows its plan without `--yes` and changes nothing; `--json` lists the entries with their size. Simulator runtimes and Xcode archives are refused while Xcode runs. What goes to the Trash frees space only once the Trash is emptied.

## 4. Keep space free by itself

```
deploys perf install --yes                # the agent that looks every 10 minutes
deploys disk schedule on --min-free 100 --yes
```

Below the free space you set (100 GB by default) the agent runs `disk free --yes` in the background, at most every six hours, with a notification of the GB freed. In the Mac app: Deploy → Free up space. When the Mac slows down rather than fills up, see [a build gate for agents that hang your Mac](https://deploycenter.app/guides/mac-hangs-when-agents-build-together/).

## 5. Old git worktrees

Parallel sessions leave worktrees behind, each with its own `node_modules` and build output. `deploys clean` frees that space in the git repos under a folder you name, or under the `roots` in `clean.json`.

```
deploys clean --root ~/Code                 # what would go, and how much space; deletes nothing
deploys clean --root ~/Code --yes           # build output in worktrees untouched for 2 days
deploys clean --worktrees --docker --yes    # also merged worktrees and Docker's old build cache
deploys clean schedule on --min-free 60     # daily at 04:30, when less than 60 GB are free
```

Build output (`node_modules`, `.next`, `dist`, `target` and the like) only goes when git ignores the folder and tracks no file in it; `npm install` brings it back. With `--worktrees` a whole worktree goes when it has no uncommitted change and everything on it is already in `origin/main`; its branch stays. The main checkout is never touched, and neither is a worktree used in the last two days (`--days`).

To keep new worktrees small in the first place, `deploys worktree-deps` gives a fresh worktree the main checkout's `node_modules` as an APFS clone when every lockfile matches byte for byte: instant, and no extra space until a file changes. As a Claude Code SessionStart hook it runs for every new session; it is quiet unless it cloned, and never fails the hook.

```
deploys worktree-deps ../shop-web-fix-cart   # clone node_modules from the main checkout (macOS)
deploys worktree-deps --hook                 # the same, from a SessionStart hook
```

## Questions

### Can it delete my work?

`disk free` only clears caches and build output that come back. Removing old worktrees is a step of its own, and they keep their changes in a backup ref and their ignored files such as `.env` in a backup folder; scratch folders with unpushed git work are never removed.

### Why does the size not change after dedupe?

`du` counts files that APFS shares as clones once each, so a category can look as large as before while the free space grows.

### Does it run by itself?

Only after `deploys disk schedule on --yes`, and then only what comes back. Docker volumes, iPhone backups and the Trash are never part of the automatic run.
