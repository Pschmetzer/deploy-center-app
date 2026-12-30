<!-- https://deploycenter.app/guides/why-does-vercel-build-my-commit-twice/ · 2026-12-30 · made by scripts/build-docs.py -->

# Why does Vercel build my commit twice?

Something besides the push starts a build too. The usual causes are a GitHub Actions workflow that runs `vercel deploy` while the Git integration is still on, a second Vercel project connected to the same repository, a deploy hook, or a pull request that builds once as a preview and once more after the merge.

## 1. See what started each build

Open **Deployments** in the project and compare the two entries: the project, the environment (Production or Preview), the branch and the commit.

| What you see | Most likely cause |
| --- | --- |
| same project, same commit, both Production | a workflow, a deploy hook or a redeploy next to the Git integration |
| same commit, two different projects | two projects are connected to the same repository |
| one Preview, one Production, different commits | the pull request, then its merge |
| one Preview per push, many pushes | nothing is doubled: every push to the branch builds |

## 2. A workflow and the Git integration both deploy

If a workflow runs `vercel deploy`, the push that starts the workflow also starts Vercel's own build. Keep one of them. To keep the workflow, turn the Git deployments off in `vercel.json`:

```
{
  "$schema": "https://openapi.vercel.sh/vercel.json",
  "git": { "deploymentEnabled": false }
}
```

Vercel then starts no automatic deployment for any branch. To keep the previews and stop only one branch, name it: `"deploymentEnabled": { "main": false }`.

## 3. Two projects on one repository

Each connected project builds on a push. In a monorepo that is intended; give each project [a rule for its own folder](https://deploycenter.app/guides/monorepo-skip-unchanged-builds/). If the second project is a leftover from a test, disconnect its Git repository under **Settings → Git**.

## 4. Preview, then production

A pull request builds a preview, and the merge creates a new commit on the production branch, which builds again. That is two builds for one change by design. You save one of them by [turning previews off for some branches](https://deploycenter.app/guides/turn-off-vercel-preview-deployments-per-branch/), or by not building production on every merge.

## 5. Remove the production build per push

`deploys vercel autodeploy-off <project>` disconnects the repository and remembers it. After that a build starts only when you or your workflow asks for one. `deploys simulate` estimates what a build per push costs a month next to one deploy a day.

**Trade-offs.** With `deploymentEnabled: false` or the repository disconnected, there are no automatic previews either. Somebody or something has to start the deploy.

## Undo it

Remove the `git` block from `vercel.json` and push, or run `deploys vercel autodeploy-on <project>`. From then on pushes build again.

## Questions

### Are both builds billed?

Yes. Vercel bills build time per deployment, so two builds of the same commit are two builds.

### Does Vercel cancel the older build?

For several pushes to one branch, Vercel's GitHub integration can cancel an older build for the most recent commit (`github.autoJobCancelation`). It does not merge a workflow's deploy with a build from the Git integration.

### Can I keep both, one for previews and one for production?

Yes. Set `"deploymentEnabled": { "main": false }`: branches still get previews from Git, and the workflow deploys production.
