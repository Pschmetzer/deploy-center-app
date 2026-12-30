<!-- https://deploycenter.app/compare/github-actions-deploy-vs-git-integration/ · 2026-12-30 · made by scripts/build-docs.py -->

# Deploy with GitHub Actions or with the host's Git integration?

The Git integration needs no setup and builds every push on the host. A workflow lets you say when to deploy and what must pass first, but you write it, and it needs a deploy token. Whichever you choose, switch the other off, or each push builds twice.

## Side by side

|  | Git integration of the host | GitHub Actions |
| --- | --- | --- |
| Starts on | every push, unless a rule skips it | the events you name: a push, a label, a schedule, a click |
| Runs the build | the host | the host when the workflow calls a hook; the runner when it uploads a finished build |
| What it uses | the host's build minutes or credits | also Actions minutes, in private repositories |
| Cache | kept by the host | set up in the workflow |
| Secrets | the host's environment variables | also a deploy token or hook URL as a repository secret |
| Previews | per pull request, by itself | a step you write |
| Tests first | host by host, for example "After CI Checks Pass" on Render | `needs:` between jobs |
| Rollback | the host's button; nothing is rebuilt | the same button; a revert commit builds again |
| Upkeep | none | the workflow, the versions it pins, the token |

## The rollback trap

A rollback on the host does not change the repository. With either way the next push deploys the newest commit again, including the one you rolled back. Revert the commit too, or stop deploys until the fix is in.

## Choose

- **Git integration** when every push should be visible and the build count does not hurt.
- **A workflow** when something must pass first, or when only some merges should go live.
- **Neither on push** when production should wait for a person: turn the integration's production deploys off and start the deploy from a button, a command or [a labelled pull request](https://deploycenter.app/guides/deploy-to-vercel-from-github-actions/).

## Do not leave both on

A workflow that deploys on push does not turn the integration off. Then [each commit builds twice](https://deploycenter.app/guides/why-does-vercel-build-my-commit-twice/). `deploys vercel autodeploy-off <project>` or `git.deploymentEnabled` in `vercel.json` stops the host's half on Vercel.

## Questions

### Is building in the runner cheaper?

It moves the minutes from the host to GitHub. For public repositories GitHub's standard runners are free; for private ones count both sides.

### Which is safer?

The integration has no token you have to store. A workflow's token can deploy, so keep it in an environment with rules and do not hand it to workflows that run for pull requests from forks.

### Where does Deploy Center fit?

It starts deploys on request from a Mac, a terminal or [its own GitHub Action](https://deploycenter.app/compare/deploy-center-vs-github-actions-gating/), which only reports until you set `deploy: true`.
