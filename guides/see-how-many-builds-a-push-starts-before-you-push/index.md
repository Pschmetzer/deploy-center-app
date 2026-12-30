<!-- https://deploycenter.app/guides/see-how-many-builds-a-push-starts-before-you-push/ · 2026-12-30 · made by scripts/build-docs.py -->

# See how many builds a git push starts, before it does

The pre-push hook in `integrations/hooks` checks, before each push, which projects on that repo still deploy on push, and says how many builds the push would start: Vercel builds every branch you push (the production branch as production, any other as a preview), Render only the branch it is set to. By default it warns and pushes. With one `git config` line it stops the push instead.

## 1. Install the hook

```
integrations/hooks/install.sh ~/code/shop-web              # or run it inside the repo
integrations/hooks/install.sh ~/code/shop-web --uninstall  # take it out, put the old hook back
```

A `pre-push` hook the repo already has is kept as `pre-push.local` and runs first, with the same refs; when it says no, the push stops as before. A repo that runs its hooks from `core.hooksPath` (husky, lefthook, a shared folder) is left as it is, and the script prints the one line to add to that tool's `pre-push` hook.

## 2. What it says

```
deploys: this push starts 2 build(s), auto-deploy is still on for:
  vercel  shop-web  (production, branch main)
  render  shop-api  (production, branch main)
```

A project counts when its repo is the remote you push to and auto-deploy is still on for it. The check reads both platforms without calling GitHub, so it takes a few seconds; after `DEPLOYS_PREPUSH_TIMEOUT` seconds (20) it gives up and lets the push go. If `deploys` or `jq` is missing, the remote is not on GitHub or something fails, the push goes ahead without a word.

## 3. Warn, or stop the push

```
git config deploys.prepush.block true   # stop the push when it would start builds
git push --no-verify                     # push anyway, this once
git config deploys.prepush.skip true    # do not check in this repo
```

Warning is the default. With `deploys.prepush.block` the push stops when it would start builds, and `--no-verify` pushes anyway. `DEPLOYS_PREPUSH=off` in the environment skips the check for one push. The lasting fix is to turn auto-deploy off for those projects, so a push no longer builds at all.

## Questions

### Does the hook deploy or change anything?

No. It reads the platforms and prints a line; with the block setting it can only stop your own push.

### Will it replace my existing pre-push hook?

No. The old hook is kept as `pre-push.local` and runs first; `--uninstall` puts it back.

### Why does a preview branch count?

With Git connected, Vercel builds every branch you push, as a preview when it is not the production branch. Each of those builds counts.
