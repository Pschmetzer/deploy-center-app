<!-- https://deploycenter.app/guides/fly-io-deploy-only-by-hand/ · 2026-12-30 · made by scripts/build-docs.py -->

# How to stop fly deploy running on every push

A push deploys through a workflow in your repository, or through Fly's [GitHub connection](https://fly.io/changelog/experimental-deployments-api/) in the dashboard. Replace the workflow's `push` trigger with `workflow_dispatch`, and turn [auto-deploy](https://community.fly.io/t/auto-deploy-on-push-to-github/22306) off in the app's deployment settings in the dashboard.

## 1. Change the workflow trigger

The workflow Fly.io documents is `.github/workflows/fly.yml`, with a `push` trigger. Replace it:

```
on:
  workflow_dispatch:
```

The rest of the job stays. Start it with **Run workflow** on the Actions tab or `gh workflow run fly.yml`. The file has to be on the default branch.

## 2. Or deploy from your machine

```
fly deploy
```

This ships the code in your folder. Check the branch and pull first.

With [Deploy Center](https://deploycenter.app/), `deploys fly deploy <app> --yes` restarts the running machines; it does not ship new code.

**Trade-offs.** A merged change is not live until someone deploys. A deploy from a laptop ships whatever is in that folder.

## Turn it back on

Restore the `push` trigger in the workflow, or turn auto-deploy on again in the dashboard.

## Questions

### Does Fly.io have an autodeploy switch to turn off?

Yes, if the app is connected to GitHub in the dashboard: turn auto-deploy off in the app's deployment settings in the dashboard. A workflow needs its trigger changed.

### Should I delete the deploy token?

Not for this. A manual workflow run still needs it.

### Which code does a manual run deploy?

The commit of the branch you pick when you start the workflow.
