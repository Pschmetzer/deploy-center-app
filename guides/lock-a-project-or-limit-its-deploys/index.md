<!-- https://deploycenter.app/guides/lock-a-project-or-limit-its-deploys/ · 2026-12-30 · made by scripts/build-docs.py -->

# Lock one project, or limit how often it is deployed

`deploys lock <project> "why"` closes one project for starts until someone runs `deploys unlock`: no time window, unlike a deploy freeze, which closes every project at set times. `deploys limit <project> 3/h` lets a project start at most that many production deploys an hour or a day, which brakes a loop of deploys from a script, a hook or a bot. Over either, a start is refused unless it carries `--force "why"`, and the reason goes into the journal.

## 1. Lock a project

```
deploys lock shop-api "migration running"   # closed until someone opens it again
deploys lock                                 # every locked project, since when, by whom, why
deploys unlock shop-api
```

A start of a locked project answers:

```
shop-api is locked: migration running. Starts are refused until: deploys unlock shop-api
```

The locks are in `project-locks.json` in the config folder, with the reason, when and by whom. A damaged file closes every project rather than opening them.

## 2. Limit the starts

```
deploys limit shop-web 3/h      # at most 3 production starts an hour
deploys limit '*' 20/d          # at most 20 a day, all projects together
deploys limit                   # every limit with the starts counted now
deploys limit shop-web off
```

```
  shop-web                     3/h, 3 now  (closed until older starts drop out)
  * (all projects)             20/d, 11 now
```

The starts are counted from the journal: each production start from the terminal (`deploy`, `deploy-changed`, autoship, `deploy-at`). Previews and rollbacks do not count, and neither do pushes your host builds by itself. With `'*'` a start is refused when either its own limit or the one for all is used up.

## 3. Deploy anyway

```
deploys deploy shop-api --yes --force "hotfix for the checkout"
```

A forced start goes to the journal with its reason, so the team sees later why the lock or the limit was passed. `deploys group run` asks every member's lock before the first one starts, so a group never stops halfway.

## 4. For every project at once

To close all projects at set times, use the deploy window: [a deploy freeze for Friday afternoon](https://deploycenter.app/guides/deploy-freeze-friday/), or [freezes in your calendar](https://deploycenter.app/guides/deploy-freezes-in-your-calendar/). A lock is for one project and has no end time.

## Questions

### Does a lock stop my host from building a push?

No. It closes the starts that go through the `deploys` command: `deploy`, `deploy-changed`, autoship and `group run`. A push your host builds by itself goes on; turn that off at the host if you need to.

### Who sees a lock?

Everyone who uses this config folder. In team mode the shared config has its own deploy window for everyone.

### Is there a limit by default?

No. Nothing is locked or limited until you set it, and `off` removes a limit again.
