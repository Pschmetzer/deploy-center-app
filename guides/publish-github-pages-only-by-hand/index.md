<!-- https://deploycenter.app/guides/publish-github-pages-only-by-hand/ · 2026-12-30 · made by scripts/build-docs.py -->

# How to publish GitHub Pages only when you start it

Set the Pages **Source** to **GitHub Actions** and give the publishing workflow only the trigger `workflow_dispatch`. A push then publishes nothing; you start the workflow when the site should change.

A site that publishes from a branch publishes on every push to it. A workflow gives you the trigger.

## 1. Change the source

1. Open the repository on GitHub and click **Settings**.
2. Click **Pages**.
3. Under **Build and deployment**, set **Source** to **GitHub Actions**.

GitHub suggests workflow templates. Pick one, or use the workflow you already have.

## 2. Keep only the manual trigger

In the workflow file, replace the `push` trigger:

```
on:
  workflow_dispatch:
```

[`workflow_dispatch`](https://docs.github.com/en/actions/reference/workflows-and-actions/events-that-trigger-workflows#workflow_dispatch) only works when the file is on the default branch.

## 3. Publish

Click **Run workflow** on the Actions tab, or use the GitHub CLI:

```
gh workflow run pages.yml
```

This starts a real publish.

**Trade-offs.** A merged change is not on the site until someone runs the workflow. The run still uses GitHub Actions minutes where your plan counts them.

## Turn it back on

Add the `push` trigger again, or set **Source** back to publishing from a branch.

## Questions

### Does changing the trigger take the site offline?

No. The published site stays as it is until the next successful run.

### Which branch does a manual run use?

The one you choose when you start it. Without a choice, the default branch.

### What if a push still publishes?

Then another workflow or the branch source still publishes. Check the Pages source and the triggers of the other workflow files.
