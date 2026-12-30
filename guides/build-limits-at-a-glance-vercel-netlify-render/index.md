<!-- https://deploycenter.app/guides/build-limits-at-a-glance-vercel-netlify-render/ · 2026-12-30 · made by scripts/build-docs.py -->

# Build limits at a glance: Vercel, Netlify and Render

Vercel limits deployments per day and hour and bills CPU minutes. Netlify's credit plans count successful production deploys, not minutes. Render counts pipeline minutes per workspace. This page lists the numbers from the hosts' own docs as they read on 25 December 2026, without a ranking.

## The table

|  | Vercel | Netlify (credit-based plans) | Render |
| --- | --- | --- | --- |
| What is counted | CPU minutes of a build, deployments | 15 credits per successful production deploy | pipeline minutes |
| Included per month | Hobby: a monthly allotment; Pro: a credit | Free 300, Personal 1,000, Pro from 3,000 credits | Hobby 500, Pro 1,000, Scale 5,000 minutes |
| Previews | build like production | 0 credits | billed like the base service while they run, plus pipeline minutes |
| Builds at once | Hobby 1; Pro up to 500 | see your plan | one per service |
| Longest build | 45 minutes | see your plan | 120 minutes for the build command |
| Deployments | Hobby 100, Pro 6,000 per day | no number in the credits page | no number in the build page |
| At the limit | wait for the window; budgets can pause projects | all projects of the team are paused until there are credits | builds stop for the month, unless more minutes may be bought |

"See your plan" means the pages named above give no number, so this page gives none either.

## What the units mean

- **Vercel:** a CPU minute is a build minute times the cores of the machine. The time is rounded up to a whole minute. A build canceled by the [Ignored Build Step](https://deploycenter.app/docs/glossary/#ignored-build-step) still counts as a deployment.
- **Netlify:** credits also pay for traffic, requests and compute, so deploys and visitors share one balance. Failed deploys and rollbacks cost none. Teams on older plans still count build minutes.
- **Render:** the build command, the pre-deploy command and Docker image builds all use pipeline minutes.

## See where you stand

1. Vercel: the team's **Usage** page, or `deploys costs` for build charges per day.
2. Netlify: the team's billing page.
3. Render: the **Billing** page, which shows the pipeline minutes of the month.

`deploys simulate` estimates how many builds a month the pushes to your deploy branches start.

## Stay below the limits

Fewer builds help with every one of these units. Skip what a push did not touch, skip branches nobody looks at, and [turn auto-deploy off](https://deploycenter.app/guides/disable-vercel-auto-deploy/) where production can wait for a decision.

**Trade-offs.** A table like this gets old. Open the linked page before you decide on a plan.

## Questions

### Which host is the cheapest?

This page does not say. The units differ, and most bills also hold traffic and compute, which depend on your site.

### Why is Cloudflare Pages missing?

Its docs could not be read when this page was written, and numbers without a source are left out.

### Do rollbacks count?

On Netlify they cost no credits. On Vercel a rollback points production at an existing deployment and builds nothing.
