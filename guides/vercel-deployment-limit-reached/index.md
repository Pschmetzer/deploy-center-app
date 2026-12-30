<!-- https://deploycenter.app/guides/vercel-deployment-limit-reached/ · 2026-12-30 · made by scripts/build-docs.py -->

# Vercel deployment limit reached: what now?

Wait for the window to pass: the limits run per day and per hour. On Hobby it is 100 deployments per day and 100 per hour, on Pro 6,000 per day and 450 per hour. Until then, stop what creates deployments: pushes of agents and bots, and every extra project on the same repository.

## What the limits are

As Vercel's limits page stated on 25 December 2026:

| Limit | Hobby | Pro |
| --- | --- | --- |
| deployments per day | 100 | 6,000 |
| deployments per hour | 100 | 450 |
| builds at the same time | 1 | up to 500 with on-demand concurrency |
| build time per deployment | 45 minutes | 45 minutes |

The day and hour limits apply to the owner, which means the team or the account, not to one project. Ten projects on one repository use ten deployments per push.

## What counts, although nothing was built

A build that an [Ignored Build Step](https://deploycenter.app/guides/vercel-ignored-build-step/) cancels still counts: Vercel says builds canceled by that step count toward deployment and concurrency limits. So a skip script saves build minutes, but not deployments.

## 1. Get the urgent change out

There is no switch that resets the window. If the live version is broken, a rollback does not need a new build: `deploys vercel rollback <project>` puts the previous deployment back.

Do not push again to "retry". Every push asks for another deployment.

## 2. Stop creating deployments

1. Turn off deployments for branches nobody looks at. In `vercel.json`:

```
{
  "$schema": "https://openapi.vercel.sh/vercel.json",
  "git": { "deploymentEnabled": { "dependabot/**": false, "renovate/**": false } }
}
```

1. Disconnect projects you no longer need from the repository.
2. Turn auto-deploy off where production may go live once or twice a day: `deploys vercel autodeploy-off --all`. A push then creates no deployment at all.

## 3. Deploy the rest in one go

`deploys changed` lists which projects have commits waiting. `deploys deploy-changed --yes` deploys each of them once, however many commits are waiting.

**Trade-offs.** With auto-deploy off there are no automatic previews for these projects. A branch rule keeps them for people and drops them for bots.

## Undo it

Remove the branch rules from `vercel.json`, or run `deploys vercel autodeploy-on --all` for projects that were switched off here.

## Questions

### When does the limit reset?

The windows are 86,400 seconds (a day) and 3,600 seconds (an hour). Vercel's API answers with the time of the reset in its rate limit headers.

### Do failed deployments count?

The limit is on creating deployments, so plan for a failed one to count like any other.

### Does a paid plan solve it?

It raises the numbers, and builds are then billed. If most deployments come from pushes nobody looks at, starting fewer of them helps on every plan.
