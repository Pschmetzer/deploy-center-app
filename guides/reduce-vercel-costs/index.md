<!-- https://deploycenter.app/guides/reduce-vercel-costs/ · 2026-12-30 · made by scripts/build-docs.py -->

# How to reduce Vercel costs: a checklist

Start on your Vercel usage page to see which line costs the most, then fix that line first. For most teams with many projects or many pushes it is builds, so the biggest lever is to build less: skip previews nobody opens, skip unchanged projects, and deploy production on your schedule instead of on every push.

## Find out what you pay for

- **Open the usage page** (team Settings → Usage) and sort by cost. Note builds, functions, image optimization and data transfer separately.
- **Set a budget.** Spend Management sends a notification when you reach an amount you choose, and can pause projects at that amount.
- **Count builds per project** for a week in the Deployments tab. Compare with how often you actually needed something live.

## Build less

- **Turn off auto-deploy for production** and deploy once when the work is done. [Three ways](https://deploycenter.app/guides/disable-vercel-auto-deploy/).
- **Skip previews for bots and AI agents**: Dependabot, Renovate, agent branches. [How](https://deploycenter.app/guides/stop-vercel-building-every-push/).
- **Skip unchanged projects in a monorepo** with the skip setting, `turbo query affected` or an [Ignored Build Step](https://deploycenter.app/guides/vercel-ignored-build-step/).
- **Disconnect projects you no longer deploy.** A forgotten project connected to a busy repository builds on every push.
- **Push less often.** Commit freely, push when a piece of work is done.

## Make each build cheaper

- **Check the build machine.** Larger machines finish faster but cost more per minute. Use them where waiting costs more than the machine.
- **Keep the build cache on.** Redeploying “without cache” rebuilds everything.
- **Trim the build.** Do not run tests, linting or type checks twice if CI already ran them; skip generating pages nobody visits.
- **Build elsewhere if it is cheaper for you**: `vercel build` in CI, then `vercel deploy --prebuilt`. You pay for CI minutes instead.

## Beyond builds

- **Functions:** look at duration and memory per function on the usage page. Cache responses that do not change per request.
- **Image optimization:** limit image sizes and formats in your framework config, and serve already-small static images as they are.
- **Data transfer:** set cache headers on static assets, and check for large files served from the project.

**Honest trade-offs.** Fewer previews means fewer review links. Manual production deploys mean a fix waits for you. A smaller build machine means slower builds. Pick the ones that match how your team works.

## Put a number on it

The [build cost calculator](https://deploycenter.app/vercel-build-cost-calculator/) estimates what auto-deploy costs a month with your projects, pushes and cost per build, and what deploying by hand would cost. [Deploy Center](https://deploycenter.app/) shows the real build spend of the last 7 days next to what is waiting to deploy.

In a terminal, two commands put a number on your own projects. Both only read, and both are estimates:

```
deploys simulate   # what auto-deploy costs a month, against once a day
deploys ledger     # what turning it off has saved since
```

## Questions

### What is usually the biggest Vercel cost?

It differs per team, so check the usage page. With many projects or frequent pushes, builds are often the largest line, and they are also the easiest to cut.

### Will turning off auto-deploy break anything?

No. Deployments, domains and environment variables stay. You deploy by hand, and you lose automatic previews unless you keep them for some branches.

### Can I cap my Vercel bill?

Spend Management lets you set an amount, get notified, and pause projects when it is reached.

### Does Deploy Center replace Vercel?

No. It is a free Mac app that controls when your Vercel and Render projects deploy. Your projects stay where they are.
