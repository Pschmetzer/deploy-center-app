<!-- https://deploycenter.app/guides/pin-a-known-good-commit/ · 2026-12-30 · made by scripts/build-docs.py -->

# Pin a known-good commit, and go back to it in one step

`deploys pin <project> --live` remembers the commit of the newest production deploy that worked as known good, with a note. When a later deploy goes wrong, `deploys pin restore <project> --yes` goes back to it: a rollback to that deploy when the journal knows its id, else a new build of that commit. Without `--yes` it only says what it would do.

## 1. Pin before a risky change

```
deploys pin shop-web --live "before the checkout rework"   # the newest production deploy that worked
deploys pin shop-api 3f2a9c1                              # or a commit you name
deploys pin --all --live                                  # every project the journal saw live
deploys pin                                               # every pin, newest first
```

```
Pinned 3f2a9c1 as known good for shop-web. Back to it later: deploys pin restore shop-web --yes
```

A commit is 7 to 40 hex characters. The pins live in `pins.json` in the config folder; `deploys pin shop-web --remove` forgets one.

## 2. Go back to it

```
deploys pin restore shop-web          # says what it would do, starts nothing
deploys pin restore shop-web --yes    # goes back to the pin
```

```
deploys pin restore shop-web --yes would roll production back to deploy dpl_8xQ2 (commit 3f2a9c1); nothing builds.
Nothing was started.
```

A rollback to the pinned deploy builds nothing. When the journal has no deploy id for it, the commit is built again and put live, which costs one build; the dry run says which of the two it will be.

## 3. Where the pin shows up

`deploys rollback --dry-run` and the Mac app's rollback question name the pin, so the known-good commit is in front of you when you decide. See [roll back a Vercel or Render deployment](https://deploycenter.app/guides/roll-back-vercel-render-deployment/).

## 4. Make it a habit

Pin every project after a good release with `deploys pin --all --live`, for example from the same script that runs your [check after each deploy](https://deploycenter.app/guides/automatic-rollback-after-deploy/). A pin is only a note in a file until you restore it.

## Questions

### Does pinning stop new deploys?

No. A pin only remembers a commit. Deploys go on as before; to close a project for starts, use [deploys lock](https://deploycenter.app/guides/lock-a-project-or-limit-its-deploys/).

### What if the pinned deploy is gone at my host?

Then the restore builds that commit again with `deploy --sha`, which costs one build. The commit must still be in the repository.

### Does restore start without asking?

Never. Without `--yes` it prints what it would do and starts nothing.
