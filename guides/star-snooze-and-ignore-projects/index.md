<!-- https://deploycenter.app/guides/star-snooze-and-ignore-projects/ · 2026-12-30 · made by scripts/build-docs.py -->

# Many projects? Star the ones that matter, snooze or ignore the rest

With dozens of projects, three commands keep the list short. `deploys star` puts favourites first in `changed`, `plan` and `deploy-changed`, and the Mac app pins them to the top. `deploys snooze` leaves a project out of `changed` and `deploy-changed` for hours or days, and it comes back by itself. `deploys ignore` leaves it out for good. None of them starts or stops a build.

## 1. Star the ones that matter

```
deploys star shop-web shop-api           # first in changed, plan and deploy-changed
deploys star vercel:docs-web            # one platform only
deploys changed --starred               # only the starred ones
deploys star shop-api --off
deploys star                            # every star
```

Starred projects come first in the order they had otherwise, and `--json` marks them `"starred": true`. `--starred` on `changed`, `plan` and `deploy-changed` looks at only them. Pinning a project in the Mac app stars it too.

## 2. Snooze one for a while

```
deploys snooze old-landing 2d           # out of changed for two days, back by itself
deploys snooze old-landing --until 2026-12-21
deploys snooze --list
deploys snooze old-landing --undo
```

A snooze lasts 30 minutes to 30 days. A name the list has never shown is refused, so a typo is not snoozed in silence.

## 3. Ignore one for good

```
deploys ignore playground               # out of changed and deploy-changed for good
deploys ignore playground --undo
deploys why playground                  # names the ignore, the snooze or the lock
```

An ignored project is also left out of `deploys failing`, unless `--all` asks for it. `deploys why` names the reason a project does not show up and the command that undoes it.

## 4. Tidy up

Projects that nobody deploys any more: [find them](https://deploycenter.app/guides/find-projects-nobody-deploys/) and pause or delete them at your host. Projects that always go together: [deploy them in order](https://deploycenter.app/guides/deploy-projects-in-order/). Who looks after which: [an owner for each project](https://deploycenter.app/guides/project-owners-and-digest-per-owner/).

## Questions

### Does a star deploy a project sooner?

No. A star only changes the order of the list. It starts nothing and changes no order of builds on its own.

### Does ignore turn off builds at my host?

No. It only leaves the project out of Deploy Center's lists. A push your host builds by itself still builds.

### Where are they kept?

In the config folder: `stars.json` and `snoozed.json`, next to the list of ignored projects. They are plain files you can back up.
