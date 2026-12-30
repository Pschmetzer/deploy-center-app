<!-- https://deploycenter.app/guides/stop-a-deploy-in-an-emergency/ · 2026-12-30 · made by scripts/build-docs.py -->

# How to stop a deploy in an emergency

Run `deploys cancel my-project` to stop the build that is running; what is live stays live. Then `deploys lock my-project "why"` so nobody starts a new one. If the bad version is already live, roll back with `deploys rollback my-project`.

`my-project` is a made-up name. Each command below says whether it changes something.

## 1. Cancel the running build

```
deploys cancel my-project
```

It asks first (`--yes` in a script), and it works on whichever platform the project is on. If the platform has no way to cancel a build, the command says so.

## 2. Lock the project

```
deploys lock my-project "checkout is broken" --for 2h
deploys lock list
```

A locked project refuses new starts until you run `deploys unlock my-project`, or until the time of `--for` is over. A start then needs `--force "why"`, and the journal says so. The lock is kept by Deploy Center: a push that builds through auto-deploy on the host is not stopped by it, so [turn auto-deploy off](https://deploycenter.app/docs/auto-deploy/).

## 3. Roll back, if it is already live

```
deploys rollback my-project --dry-run
deploys rollback my-project
```

`--dry-run` only says which deploy it would go back to. The second command changes production; it asks first.

## 4. Give your stand-in one page

```
deploys emergency my-project
```

It only reads and prints what runs where, how to roll back and whom to call.

**Trade-offs.** A lock also holds back the fix until someone unlocks or forces it. A rollback brings back the old code, not an old database: check migrations first.

## Undo it

Open the project again with `deploys unlock my-project`. Then deploy the fix the usual way.

## Questions

### Does cancelling a build take the live site down?

No. Cancel stops the build that is running. The deploy that is live stays live.

### Does a rollback undo a database migration?

No. It puts an earlier deploy of the code back. A migration stays applied.

### Can I close everything for the weekend instead of one project?

Yes, `deploys freeze add sat,sun 0 --reason "weekend"` adds closed times to the deploy window.
