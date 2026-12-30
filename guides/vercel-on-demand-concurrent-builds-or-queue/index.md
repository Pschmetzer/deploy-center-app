<!-- https://deploycenter.app/guides/vercel-on-demand-concurrent-builds-or-queue/ · 2026-12-30 · made by scripts/build-docs.py -->

# Vercel on-demand concurrent builds: when they are worth it

On-demand concurrent builds let builds skip the queue on Pro and Enterprise; you pay for the CPU minutes they use. They help when someone waits for the result. If nobody does, a queue costs less attention than money.

## What the setting does

Vercel says projects have on-demand concurrent builds enabled by default. Hobby runs one deployment at a time.

## 1. Per project

Under **Settings → Build and Deployment** of a project, choose to run all builds at once, or only one active build per branch. One per branch keeps a busy branch from building several old commits side by side.

## 2. Force only the urgent build

If a build is waiting in the queue, open **Deployments**, pick it and select [**Start Building Now**](https://vercel.com/docs/builds/managing-builds#force-an-on-demand-build).

## 3. Let production go first

Vercel also has a setting to [prioritize production builds](https://vercel.com/docs/builds/managing-builds#prioritize-production-builds), so previews do not hold up a release.

## How to decide

On-demand is worth it when a person or a release waits. It is not when pushes come from bots or agents and nobody looks at the preview. Then push less to the host instead: see the [queue guide](https://deploycenter.app/guides/save-build-minutes/#queue).

**Trade-offs.** Parallel builds finish sooner and can bill more CPU minutes in the same hour. A queue is cheaper to reason about and slower.

## Turn it back on

Set the project's concurrency choice back to what it was.

## Questions

### Does a queued build cost anything while it waits?

Billing is for the build and post-build time of a running build.

### Can one project use it and another not?

Yes. It can be set per project.

### Does this make a single build faster?

No. It starts it sooner. A bigger build machine makes it run faster.
