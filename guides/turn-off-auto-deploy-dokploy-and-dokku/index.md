<!-- https://deploycenter.app/guides/turn-off-auto-deploy-dokploy-and-dokku/ · 2026-12-30 · made by scripts/build-docs.py -->

# How to turn off auto-deploy in Dokploy and Dokku

In Dokploy, open the service, go to **Settings → Source** and turn **Autodeploy** off; webhooks are then rejected. Dokku deploys on `git push` to it, so a deploy happens only when something pushes.

## Dokploy

1. Open the service.
2. Go to **Settings → Source**.
3. Turn **Autodeploy** off.

A webhook from your Git provider or registry is then answered with "Automatic deployments are disabled". You can also remove the webhook in the repository. Deploy from the Dokploy dashboard when you want.

## Dokku

Dokku deploys when a commit is pushed to the app's [Git remote](https://dokku.com/docs/deployment/methods/git/):

```
git push dokku main:master
```

If a CI job does this push, change its trigger to a manual one, for example `workflow_dispatch` on GitHub. If only you push, there is nothing to turn off.

**Trade-offs.** The server runs what was last deployed, not what is on the main branch.

## CapRover

CapRover builds on a push only when something calls it: a Git webhook you added to the repository, or a CI job that holds the app's [deployment token](https://caprover.com/docs/deployments/ci-cd). Remove that caller:

- **Webhook:** delete it in the repository's webhook settings on GitHub or GitLab.
- **CI job:** give it a manual trigger, for example `workflow_dispatch` on GitHub.

To shut CI out completely, disable the app token in the app's **Deployment** tab. You can still deploy from the dashboard.

## Turn it back on

Turn **Autodeploy** on again in Dokploy, or restore the trigger of the CI job.

## Questions

### Can I keep the webhook?

Yes. With Autodeploy off, Dokploy rejects it, but the provider may show failed deliveries.

### Does Dokku pull from GitHub by itself?

A push deploys. `git:sync` fetches from a repository when you call it.

### Does Deploy Center manage these?

No. Neither Dokploy nor Dokku is a host in Deploy Center. Deploy from their own dashboard or command line.
