<!-- https://deploycenter.app/guides/commit-messages-that-skip-a-build/ · 2026-12-30 · made by scripts/build-docs.py -->

# Commit messages that skip a build, host by host

Netlify reads `[skip ci]` or `[skip netlify]`, Render `[skip render]`, Cloudflare Pages `[CI Skip]` as a prefix, GitHub Actions `[skip ci]`. On Vercel, read the message in the [Ignored Build Step](https://vercel.com/docs/project-configuration/project-settings#ignored-build-step).

## The phrases

| Host | Phrase in the commit message | Source |
| --- | --- | --- |
| Netlify | `[skip ci]` or `[skip netlify]`, anywhere | [Netlify](https://docs.netlify.com/deploy/manage-deploys/manage-deploys-overview/) |
| Render | `[skip render]`, `[render skip]`, or the same with `deploy` or `cd` | [Render](https://render.com/docs/deploys) |
| Cloudflare Pages | `[CI Skip]`, `[CI-Skip]`, `[Skip CI]`, `[Skip-CI]` or `[CF-Pages-Skip]`, as a prefix | [Cloudflare](https://developers.cloudflare.com/pages/configuration/git-integration/github-integration/) |
| GitHub Actions | `[skip ci]`, `[ci skip]`, `[no ci]`, `[skip actions]` or `[actions skip]` | [GitHub](https://docs.github.com/en/actions/how-tos/manage-workflow-runs/skip-workflow-runs) |

## Vercel

Set the [Ignored Build Step](https://vercel.com/docs/project-configuration/project-settings#ignored-build-step) to a command that reads the message. Exit code `0` cancels the build, `1` builds:

```
if echo "$VERCEL_GIT_COMMIT_MESSAGE" | grep -qF '[skip ci]'; then exit 0; else exit 1; fi
```

The variable needs [system environment variables](https://vercel.com/docs/environment-variables/system-environment-variables) to be exposed to the project.

## What to watch

On GitHub, a required check of a skipped workflow stays pending and blocks the merge. On Netlify, the next commit without the phrase deploys the skipped changes too.

**Trade-offs.** Someone has to remember the phrase on every commit. If most pushes should not build, turn auto-deploy off instead and deploy by hand.

## Turn it back on

Leave the phrase out of the next commit. On Vercel, set the [Ignored Build Step](https://deploycenter.app/docs/glossary/#ignored-build-step) back to **Automatic**.

## Questions

### Does the phrase change the host's settings?

No. It only counts for that commit or push.

### Does a skipped commit reach production later?

Yes, with the next build of that branch, because it builds the current code.

### Do the phrases work in a pull request title?

On Render, preview phrases are read from the title. Netlify [skips a Deploy Preview](https://docs.netlify.com/deploy/manage-deploys/manage-deploys-overview/) when the phrase is in the pull request title. The deploy phrases above are read from the commit message.
