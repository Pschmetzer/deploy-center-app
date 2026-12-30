<!-- https://deploycenter.app/guides/find-stale-branches-to-delete/ · 2026-12-30 · made by scripts/build-docs.py -->

# Find stale branches to delete, across repos

`deploys stale-branches` compares every branch of your projects' repos with the default branch. It lists the ones that are merged (no commit the default branch lacks) and the ones whose last commit is older than 90 days, merged first. The default branch, protected branches and branches with an open pull request are left out. It deletes nothing.

## 1. Run it

```
deploys stale-branches
deploys stale-branches --days 180
deploys stale-branches --repo acme/shop
deploys stale-branches --markdown     # a checklist for an issue
deploys stale-branches --json
```

The answer looks like this (made-up repos and branches):

```
Branches to clean up: 3 merged, 2 untouched for 90 days or more
  acme/shop  (default main)
    fix/cart-rounding  merged, last commit 41 days ago
    feat/new-checkout  merged, last commit 12 days ago
    try/redis-cache  6 commits not merged, last commit 203 days ago
    https://github.com/acme/shop/branches/stale
  acme/docs  (default main)
    docs/old-api  merged, last commit 95 days ago
    spike/search  2 commits not merged, last commit 130 days ago
    https://github.com/acme/docs/branches/stale
Nothing was deleted; delete on GitHub or with git push origin --delete <branch>.
```

## 2. How it decides

For each GitHub repo of your projects, or each `--repo` you name, it reads the branches with `gh` (up to 300) and compares each with the default branch.

- **Merged**: the branch has no commit the default branch lacks. A squash-merged branch is not merged by this measure, since its own commits never reach the default branch; it shows up once it is old.
- **Stale**: its last commit is older than `--days` (90), with commits that were never merged. Look before you delete: it may hold work someone wants back.

A comparison is kept in `stale-branches-cache.json` for as long as the branch points at the same commit, so the next run is quick.

## 3. Delete them yourself

Deploy Center never deletes a branch. Delete on GitHub's own list (the link under each repo) or in the terminal:

```
git push origin --delete fix/cart-rounding
```

GitHub can delete the branch of a merged pull request by itself: Settings → General → "Automatically delete head branches". Old preview deploys of deleted branches are covered in [preview links for pull requests](https://deploycenter.app/guides/preview-links-for-pull-requests/).

## 4. In the Mac app and for agents

In the Mac app, the command palette has "Copy branches to clean up (Markdown)". An AI agent with the [MCP server](https://deploycenter.app/docs/integrations/mcp/) asks with `deploys_stale_branches`; it can list, never delete.

## Questions

### Does deploys stale-branches delete branches?

No. It reads and lists. Deleting is yours, on GitHub or with `git push origin --delete`.

### What does it need?

The GitHub command line `gh`, logged in with access to the repos.

### Why is a branch with an open pull request missing?

Branches with an open pull request are in use, so they are left out, as are the default branch and protected branches.

### Why is a squash-merged branch shown as not merged?

A squash merge makes a new commit, so the branch's own commits never reach the default branch. Check the pull request: if it was merged, the branch can go.
