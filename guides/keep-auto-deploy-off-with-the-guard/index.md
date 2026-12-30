<!-- https://deploycenter.app/guides/keep-auto-deploy-off-with-the-guard/ · 2026-12-30 · made by scripts/build-docs.py -->

# How to keep auto-deploy off with the guard

Run `deploys guard --dry-run` to see where auto-deploy is on, `deploys guard` to turn it off, and `deploys guard schedule on` to check every 30 minutes. When you want pushes to build for a while, give an allowance: `deploys autodeploy allow vercel my-project 4`.

Auto-deploy can come back on by itself: someone reconnects Git in the dashboard, a Render Blueprint sync sets the trigger back, or a teammate flips it.

## 1. Look first

```
deploys guard --dry-run
```

It only reads and says what it would turn off.

## 2. Run it, then on a schedule

```
deploys guard
deploys guard schedule on
deploys guard status
```

`schedule on` uses launchd on the Mac and checks every 30 minutes; `--every 10`, `15` or `60` changes that. The first scheduled run is a dry run that only notifies. It runs while the Mac is awake.

## 3. Allow auto-deploy for some hours

```
deploys autodeploy allow vercel my-project 4
deploys autodeploy allowed
deploys autodeploy revoke vercel my-project
```

Allow turns auto-deploy on, the guard leaves it on until the time is over and then turns it off. `once` instead of hours ends after one build.

## 4. See how often it stepped in

```
deploys guard report --days 30
```

**Trade-offs.** While auto-deploy is allowed, every push builds and costs money, and a merged fix pull request deploys too. The guard does not watch hosts that have no auto-deploy switch.

## Undo it

```
deploys guard schedule off
```

That stops the checks. To turn auto-deploy on again, see [turn auto-deploy back on](https://deploycenter.app/guides/turn-auto-deploy-back-on/).

## Questions

### Does the guard start a build?

No. It only switches auto-deploy off and reads the state back. An allowance turns auto-deploy on because you asked for it.

### What if a platform cannot be read?

That is an error with a notification, never a silent "nothing is on". The other platforms are still checked.

### Do I learn who switched auto-deploy on?

No. The guard does not know that. Look at the activity log of the host.
