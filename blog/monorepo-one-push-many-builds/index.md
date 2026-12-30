<!-- https://deploycenter.app/blog/monorepo-one-push-many-builds/ · 2026-12-30 · made by scripts/build-docs.py -->

# Monorepo: one push, many builds

In a monorepo each project connects to the same repository, so one push builds all of them, even when only one folder changed. Count the projects first, then give each a rule about its own folders and the shared packages it imports.

## Count the multiplier

Three apps in one repository build three times per push, and a docs-only change still pays for the web app and the admin app. Multiply that by the pushes an agent makes in a day and the monorepo becomes the largest line on the bill. The [calculator](https://deploycenter.app/vercel-build-cost-calculator/) says to count each connected project separately for this reason.

## One rule per host

- **Vercel:** skip when the project's root directory and dependencies did not change, or [`turbo query affected`](https://deploycenter.app/guides/vercel-ignored-build-step/#turborepo) with Turborepo, or your own `git diff --quiet` in an Ignored Build Step.
- **Netlify:** an `ignore` command that compares `CACHED_COMMIT_REF` with `COMMIT_REF`.
- **Render:** Build Filters with paths to include and to ignore.
- **Cloudflare Pages:** build watch paths.

The guide [Monorepo ignore rules](https://deploycenter.app/guides/monorepo-skip-unchanged-builds/) has the scripts.

## The shared package trap

A change in `packages/ui` must build every app that imports it. A rule that lists only the app's own folder misses it, and the app ships stale. Put shared folders in each rule, and decide whether a lockfile or a root config counts.

## See what waits

```
deploys changed
deploys explain web
```

`changed` counts the commits waiting per project from the repository's history, and `explain` says why a project is or is not counted. They do not apply your host's path rules, so a docs-only push can still list several projects. One repository with several projects is counted once in the banner and the menu bar.

## Questions

### Is one rule enough for every host?

No. Each host reads its own setting. The idea is the same: compare the folders a project depends on with the last build.

### Is a skipped build a deploy?

No. The host cancels it, so production stays on the last build.

### Is turning auto-deploy off simpler?

One switch per project instead of one rule per project, yes. You then deploy what changed yourself.
