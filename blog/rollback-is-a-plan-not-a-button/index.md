<!-- https://deploycenter.app/blog/rollback-is-a-plan-not-a-button/ · 2026-12-30 · made by scripts/build-docs.py -->

# A rollback is a plan, not a button

A host's rollback points production at a build that already exists, so it is fast. It does not undo a migration or an environment change, and it does not tell you which deploy to go back to. Write those answers down before you need them.

## What a rollback does and does not do

It rebuilds nothing, so it takes seconds. It leaves database migrations and changed environment variables exactly as they are. On Render with auto-deploy on, the next push deploys again and replaces the rollback; on Vercel, check the dashboard after a rollback, because production domains may need a promotion before new deployments are assigned again.

## Know what you are going back to

```
deploys history web 5
deploys risk web
deploys diff web
```

`history` shows the last deploys with time, state, commit and source: read it before a rollback, not during. `risk` gives green, yellow or red for what waits (migrations, lockfiles, config, size), and `diff` shows the commits and files between what is live and the branch.

## Decide who, and when it happens by itself

```
deploys verify web --path /health
```

`verify` asks the site after a deploy. The check fails only when all three answers are 5xx or nothing at all; then it counts down 10 seconds and rolls back unless you press Ctrl-C or passed `--no-rollback`. Exit 0 is healthy, 1 rolled back, 2 failed and not rolled back, 3 nothing was checked. Decide which projects roll back by themselves and which ask a person first.

## Afterwards

Check the site, not the dashboard: the home page, a path that touches the database and your health route. Then write one line in the journal with `deploys note web "rolled back, migration 42 still applied"`, so the next person sees it in `timeline`.

## Questions

### Does a rollback undo a database migration?

No. Plan the migration to work with the old build as well, or handle it separately.

### Do deploy windows block a rollback?

No. Rollbacks, previews and verify still run inside a closed window.

### Can an agent roll back?

Only if you allow it. The MCP server lists a rollback tool only when started with `DEPLOYS_MCP_ALLOW_DEPLOY=1`, and it asks you before each one.
