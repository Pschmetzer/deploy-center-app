<!-- https://deploycenter.app/guides/stop-vercel-building-every-push/ · 2026-12-30 · made by scripts/build-docs.py -->

# How to stop Vercel building on every push

Vercel builds every connected project for every commit you push, on every branch: production on the production branch, a preview everywhere else. To build less, skip previews nobody looks at, skip projects a commit did not touch, and let one deploy cover many commits instead of one build per push.

(picture: With auto-deploy every push builds. Without it pushes wait, and one deploy takes them all.)

## 1. See what is building

Open the project's **Deployments** tab and filter by **Preview**. Look for the patterns that cost the most: bot branches (Dependabot, Renovate), agent branches, and several projects building from one push to the same repository.

```
# the last deployments of a project, with branch and state
vercel ls my-project
```

## 2. Skip previews for bot and agent branches

Add this as the [Ignored Build Step](https://deploycenter.app/docs/glossary/#ignored-build-step) (Settings → Build and Deployment, or `ignoreCommand` in vercel.json). Exit 0 skips, exit 1 builds.

```
bash -c 'case "$VERCEL_GIT_COMMIT_REF" in dependabot/*|renovate/*|claude/*|cursor/*) exit 0;; *) exit 1;; esac'
```

Change the branch prefixes to the ones your tools use. Previews for those branches stop; pull requests from people still get one.

Production keeps building too. If an agent pushes to branches without a fixed prefix, ask it to use one, or skip on a marker in the commit message (step 4). When a bot pull request needs a preview, push it from a branch with another name or build it by hand.

## 3. Skip projects a commit did not touch

In a monorepo one push builds every project connected to the repository. Two ways to skip the ones that did not change:

- With npm, yarn or pnpm workspaces, turn on Vercel's option to skip deployments when the project's root directory and its dependencies did not change (in the project's build settings, under Root Directory).
- With Turborepo, set the Ignored Build Step to `turbo query affected`: [the command and its exit codes](https://deploycenter.app/guides/vercel-ignored-build-step/#turborepo).
- Without either, compare the folder yourself; see the [Ignored Build Step guide](https://deploycenter.app/guides/vercel-ignored-build-step/).

## 4. Skip on demand with a commit message

```
bash -c 'echo "$VERCEL_GIT_COMMIT_MESSAGE" | grep -qiF "[skip deploy]" && exit 0 || exit 1'
```

A commit with `[skip deploy]` in its message then builds nothing. Only the newest commit of a push is checked.

## 5. Push less often

Commit as often as you like and push when a piece of work is done. Every push is a build per project; every commit is not. This is hard to keep up with AI coding agents, which push after each step: see [Your agent pushes 40 times. You deploy once.](https://deploycenter.app/blog/ai-coding-agents-build-bill/)

## 6. Deploy production on your schedule

The steps above cut previews. For production, turn off auto-deploy and deploy once when you are ready, for example at the end of the day. The [disable auto-deploy guide](https://deploycenter.app/guides/disable-vercel-auto-deploy/) has three ways; [Deploy Center](https://deploycenter.app/) does it for every project at once and then deploys only what changed:

```
deploys vercel autodeploy-off --all
deploys deploy-changed --yes
```

**Trade-offs.** Fewer previews means fewer links to click in review. Deploying by hand means a fix is not live until you deploy it. Keep previews where people review, and skip them where nobody does.

## Questions

### Why does one push start several builds?

Every Vercel project connected to the repository builds on a push. A monorepo with a web app, docs and an admin app builds three times, even if only the docs changed.

### Does Vercel support [skip ci]?

Do not rely on it. An Ignored Build Step that checks `VERCEL_GIT_COMMIT_MESSAGE`, as shown above, works on every plan and you control the phrase.

### Do skipped builds cost money?

The build command does not run, but Vercel still counts the cancelled deployment against your deployment quota and your concurrent build slots. So that none is created at all, set `git.deploymentEnabled` to false in `vercel.json` or turn auto-deploy off.

### How much can I save?

That depends on your pushes, projects and cost per build. The [build cost calculator](https://deploycenter.app/vercel-build-cost-calculator/) works it out with your numbers.
