<!-- https://deploycenter.app/guides/keep-checkouts-on-origin-main-and-rescue-left-behind-work/ · 2026-12-30 · made by scripts/build-docs.py -->

# Keep local checkouts on origin/main, and rescue work left behind

`deploys repos sync` brings each local checkout back on top of `origin/main`: a fast-forward on main, back to main from a merged branch, and old worktrees removed. A checkout with uncommitted changes or its own commits is never touched. `deploys repos stranded` finds work a stopped session left behind, and `rescue` pushes it to a draft pull request without touching the folder.

## 1. Bring the checkouts up to date

```
deploys repos status            # fetch, then what each checkout is and what a sync would do
deploys repos sync --yes        # do it (without --yes: the same report)
deploys repos schedule on       # every 30 minutes and at login, at low priority
```

In the Mac app: Deploy menu → **Repo Upkeep …**, with **Sync now** and the schedule switch. The repos come from `~/.config/deploys/repos.json` (roots, extra repos, names to skip).

## 2. What it will and will not do

- On main and behind: `git merge --ff-only`, never a merge commit.
- On a merged branch: back to main, and the branch is deleted; its commit is in the journal, so `git branch <name> <commit>` brings it back.
- Uncommitted changes, untracked files, a merge or rebase in progress, or a local main with its own commits: never touched, shown as "needs you".
- Left alone too: a checkout used in the last hour, and an update that would overwrite an ignored file such as a local `.env`. Git hooks stay off, so nothing runs `npm install`.

## 3. Rescue work left behind

```
deploys repos stranded                  # folders with uncommitted work or commits on no remote
deploys repos rescue ~/Code/shop-web     # what a rescue would push
deploys repos rescue ~/Code/shop-web --yes   # a new branch and a draft pull request
```

A rescue builds the commit in a temporary index and pushes it as a new branch, never forced; the folder itself is not changed. It refuses, and names the files, when the changes hold a secret-like file, something that looks like a token, a file over 5 MB or more than 300 files. It says when the repo is public. In the menu bar, "Left-behind work" lists the folders and asks before each push.

## 4. The weekly cleanup

```
deploys repos clean              # what would go and how much space it frees
deploys repos clean schedule on  # Sundays at 04:00
```

It removes worktrees whose branch is merged or gone, with no `--force`. When the automatic rescue is on, it runs first, so nothing left behind is lost.

## Questions

### Can a sync lose my changes?

No. A checkout with uncommitted changes, untracked files or commits of its own is only reported.

### Does it touch the Claude app's worktrees?

`repos sync` leaves `.claude/worktrees` to the Claude app. The weekly `repos clean` removes only those whose branch is merged or gone.

### Can the rescue run by itself?

Only after `deploys repos rescue schedule on`. Then it rescues folders of archived sessions or ones untouched for 24 hours, never a public repo.
