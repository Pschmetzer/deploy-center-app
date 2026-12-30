<!-- https://deploycenter.app/guides/azure-static-web-apps-deploy-only-by-hand/ · 2026-12-30 · made by scripts/build-docs.py -->

# How to stop Azure Static Web Apps deploying on every push

Azure Static Web Apps deploys through a workflow file in your repository. Replace its `push` and `pull_request` triggers with `workflow_dispatch`, and change the job's `if` line, or the manual run is skipped.

The file is in `.github/workflows/`, named like `azure-static-web-apps-<name>.yml`.

## 1. Change the trigger

```
on:
  workflow_dispatch:
```

## 2. Change the job condition

The generated job runs only for pushes and pull requests:

```
if: github.event_name == 'push' || (github.event_name == 'pull_request' && github.event.action != 'closed')
```

With only the manual trigger this is never true. Remove the line from the build and deploy job. Also remove the close pull request job: without the `pull_request` trigger it has nothing to close.

## 3. Deploy

Click **Run workflow** on the Actions tab, or run `gh workflow run <file>`. The job then runs the upload step. The file has to be on the default branch.

**Trade-offs.** Pull requests get no preview environment any more. To keep previews, keep the `pull_request` trigger and the close job, remove only `push`, and set the build job to `if: github.event_name == 'workflow_dispatch' || (github.event_name == 'pull_request' && github.event.action != 'closed')` (see [build configuration](https://learn.microsoft.com/en-us/azure/static-web-apps/build-configuration)).

## Turn it back on

Restore the workflow file from Git.

## Questions

### Does this change anything in Azure?

No. Only the workflow file in your repository changes.

### Can I deploy only for some folders instead?

Yes. Microsoft documents `paths` under `push` and `pull_request` for monorepos.

### Is the token affected?

No. The workflow keeps using the same secret.
