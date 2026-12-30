<!-- https://deploycenter.app/guides/unexpected-turbo-build-costs-on-vercel/ · 2026-12-30 · made by scripts/build-docs.py -->

# Unexpected Turbo build costs on Vercel

Turbo builds on 30 vCPUs against 4 on Standard, and builds are billed by CPU minute, so one billed minute on Turbo costs 7.5 times as much. `deploys build-machines` lists which projects use it. It only reads.

Vercel users report build charges they did not expect, for example in [this community thread](https://community.vercel.com/t/vercel-build-minutes-billing-enabled-by-default-causing-unexpected-charges/37434). Before you change anything, look at which machine each project uses.

## 1. Find the projects on Turbo

```
deploys build-machines
```

It names the build machine of each Vercel project and whether on-demand concurrent builds are on. Turbo, Enhanced, Elastic and on-demand builds are marked, each with a link to its settings page. The command changes nothing and starts no build.

## 2. Price your own builds

```
deploys build-machines --compare --days 30
```

This prices the finished builds of the last 30 days on each other machine size, at a list price of $0.0035 per CPU minute in whole minutes. It cannot know how much faster another size would be, so it says how short a build would have to be there to cost less.

As an example at that price: a build billed as 2 minutes costs about $0.21 on Turbo (60 CPU minutes) and $0.028 on Standard (8 CPU minutes). If it takes 5 minutes on Standard instead, that is $0.07.

Your plan, credits and discounts change the invoice. Check [Vercel's pricing page](https://vercel.com/docs/pricing) and the usage page of your team. The [build cost calculator](https://deploycenter.app/vercel-build-cost-calculator/) estimates a month from builds per day and minutes per build.

## 3. Change the machine

Open the link from step 1, or go to **Settings → Build and Deployment** of the project, and choose a smaller machine. Changing the setting needs the right role in your team and builds nothing.

**Trade-offs.** A smaller machine builds slower, and a build that runs out of memory fails. Watch the next builds.

## 4. Build less often

The number of builds matters as much as the machine. If every push builds, [turn auto-deploy off](https://deploycenter.app/guides/disable-vercel-auto-deploy/) and deploy when you mean to.

## Go back

Select Turbo again in the same setting.

## Questions

### Does deploys build-machines change anything?

No. It only reads the project settings and, with --compare, the finished builds.

### Is Turbo always more expensive?

No. It costs less only if the build gets short enough to make up for the larger machine. The comparison shows that limit for your builds.

### Where does the price come from?

It is a list price of $0.0035 per CPU minute that Deploy Center uses. Your invoice is what counts.
