<!-- https://deploycenter.app/guides/turn-off-vercel-preview-deployments-per-branch/ · 2026-12-30 · made by scripts/build-docs.py -->

# How to turn off Vercel preview deployments per branch

List the branches under `git.deploymentEnabled` in `vercel.json` and set them to `false`. Commits on these branches no longer trigger a deployment; every branch you do not list still does.

## 1. One branch

```
{
  "git": {
    "deploymentEnabled": {
      "dev": false
    }
  }
}
```

## 2. A group of branches

Keys can be [minimatch](https://github.com/isaacs/minimatch) patterns. This stops every branch that starts with `internal-`:

```
{
  "git": {
    "deploymentEnabled": {
      "internal-*": false
    }
  }
}
```

A single `*` does not match a `/`. Use `dependabot/**` for branch names with slashes.

## 3. Only the production branch

If a branch matches several rules and one of them is `true`, it deploys. So this builds `main` and nothing else:

```
{
  "git": {
    "deploymentEnabled": {
      "**": false,
      "main": true
    }
  }
}
```

To turn off automatic deployments for all branches, set `"deploymentEnabled": false`.

**Trade-offs.** A pull request from a stopped branch has no preview URL.

## Turn them back on

Remove the entry from `vercel.json` and push. Unlisted branches deploy by default.

## Questions

### Is this the same as the Ignored Build Step?

No. The Ignored Build Step runs after a deployment was started and cancels it. This setting stops the branch from triggering one.

### Does it disconnect the repository?

No. The project keeps its repository and production branch.

### What is the default for a new branch?

On. Vercel treats every branch you did not list as `true`.
