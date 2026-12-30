<!-- https://deploycenter.app/guides/auto-fix-failed-vercel-builds-with-claude/ · 2026-12-30 · made by scripts/build-docs.py -->

# How to auto-fix failed Vercel builds with Claude

Deploy Center's Autofix checks for failed Vercel and Render builds every 10 minutes and hands each one, with the build log and secrets masked, to Claude on your Mac (or, if you choose, a Claude Code routine in the cloud). Claude fixes the error and a pull request opens. By default you review and merge the PR. If the build is still red then, Deploy Center deploys exactly that commit itself.

1. Build fails
2. Claude fixes it
3. Fix PR
4. You merge
5. Fix deploys

## What you need

- [Deploy Center](https://deploycenter.app/) on a Mac, connected to Vercel and/or Render.
- The `claude` CLI and `gh`, both logged in.

## Set it up

By default Claude runs on your Mac: there is no routine and no token to set up.

```
deploys autofix --dry-run        # see what would be handed over
deploys autofix schedule on      # run every 10 minutes (launchd; off removes it)
```

`deploys autofix list` shows every hand-over. The full reference is in [docs/AUTOFIX.md](https://deploycenter.app/docs/autofix/).

### Optional: run the fix in the cloud

`deploys autofix engine cloud` hands failed builds to a Claude Code routine instead (`engine local` switches back):

1. **Create the routine** at claude.ai/code: **Routines → New**. Attach the repositories, pick an environment that can reach your package registries, and paste the prompt that `deploys autofix prompt` prints.
2. **Add an API trigger** in the routine: **Trigger → + → API → Generate token**. The token is shown once.
3. **Give both to Deploy Center**:

```
deploys autofix engine cloud
pbpaste | deploys autofix set-token      # token goes to the keychain
deploys autofix routine trig_XXXXXXXX
```

## What it does and does not do

- **Fires for** Vercel production deploys in `ERROR` and Render deploys in `build_failed`, `pre_deploy_failed` or `update_failed` (and failed deploys of other hosts whose logs can be read).
- **Autofix itself never merges.** A person merges, or the repo's GitHub auto-merge. If the build is still red then, Deploy Center deploys exactly that commit itself.
- **With auto-merge on, nobody reviews.** After `deploys prs set autoMerge on`, [pull request upkeep](https://deploycenter.app/guides/keep-pull-requests-free-of-conflicts-and-merged/) merges Autofix's pull requests too once they are ready (green checks, not a draft). If the build is still red, that commit then goes live without a review. To keep the review, leave autoMerge off, or take the repo out of the upkeep with `deploys prs deny owner/name`.
- **Caps:** 2 failed builds per project and 6 per account in 24 hours, changeable with `deploys autofix limits`. No new hand-over while a fix PR for that project is open.
- **It repeats until the build is green.** A run or fix that fails is followed by another. The same kind of error a third time, or `deploys autofix dismiss`, stops it.
- **Secrets are masked** in the log when recognized. Masking is a help, not a guarantee: if your build logs may print secrets, do not use Autofix.

## What it costs

- **Claude usage:** one run per hand-over, again while the build stays red.
- **Bisect:** from the second hand-over of a Vercel project, several preview builds (about log2 of the commits, plus one) look for the commit that broke it.
- **Previews of main** are on by default: at most one per project and run, plus one of a merged fix before it goes live. `deploys autofix main off` stops them; it does not stop bisect.
- **Caps:** `deploys autofix limits perDay 3` lowers them. They count failed builds, not repeats of one, and not preview builds.

## Honest limits

- A build can pass in Claude's run and still fail on Vercel: a cloud session lacks your platform's environment variables, and the run on your Mac by default only runs the tests of what it changed. Expect some PRs that do not fix the deploy.
- Causes outside the code, such as a missing secret, an expired key or a platform outage, cannot be fixed in a PR. Claude reports the cause instead.
- Detection runs while your Mac is awake.
- With the cloud engine: the routines API is a research preview and may change.

## Without Autofix: Copy for Claude

For a single failure, open the build log in Deploy Center and click **Copy for Claude**. It copies the project, commit and error lines as a fix request to paste into Claude Code.

## Questions

### How do I fix a failed Vercel build with AI?

Give the agent the error lines from the build log and the commit. Deploy Center does this for you: Copy for Claude for one failure, or Autofix, which hands failed builds to Claude and opens a fix PR.

### Does Autofix merge or deploy by itself?

Autofix itself never merges, but with pull request auto-merge switched on, Deploy Center merges the fix PR without a review. If its fix PR is merged and the build is still red, Deploy Center deploys exactly that commit itself.

### Is my build log sent anywhere?

To Claude under your own account, with recognized secrets masked: the claude CLI on your Mac, or your Claude Code routine if you chose the cloud. The log does not go to a server of ours.

### Does it work for Render?

Yes. Failed builds, failed pre-deploy commands and failed updates are handed over (build_failed, pre_deploy_failed, update_failed); cancelled deploys are not.
