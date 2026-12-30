<!-- https://deploycenter.app/guides/emergency-switches-maintenance-attack-mode-purge-promote/ · 2026-12-30 · made by scripts/build-docs.py -->

# Emergency switches: maintenance mode, attack mode, cache purge and promote

A live site has a problem and you need one switch, not a new commit. Deploy Center has five for that in the CLI, and each one asks before it changes anything.

All of these act on production. Without a terminal they need `--yes`, so a script cannot flip them by accident. For going back to an earlier deploy, see the rollback guide under Related.

| Problem | Command | Where |
| --- | --- | --- |
| The service must not answer while you repair it | `deploys maintenance` | Render web services |
| A flood of requests or bots | `deploys attack-mode` | Vercel |
| Visitors see old content | `deploys purge` | Vercel |
| A finished build is not live yet | `deploys vercel promote` | Vercel |
| The live build needs to run again | `deploys redeploy` | Hosts that can build a given commit |

## Maintenance mode (Render)

```
deploys maintenance example-api                 # on or off, and which page
deploys maintenance example-api on              # visitors see the maintenance page
deploys maintenance example-api on --url https://status.example.com
deploys maintenance example-api off
```

Without `--url` the page set at Render stays. Switching it off is the undo.

## Attack Challenge Mode (Vercel)

```
deploys attack-mode example-web on --hours 2    # visitors get a challenge page first
deploys attack-mode example-web status
deploys attack-mode example-web off
```

It always has an end: one hour unless you say otherwise, a week at most. Then Vercel switches it off by itself.

## Empty the cache (Vercel)

```
deploys purge example-web                       # CDN, Runtime and Data cache
deploys purge example-web --type cdn
```

There is no undo: the cache fills up again with the next requests, which are slower. Vercel notes that on some plans a shared cache is emptied for every project of the team. The command needs the Vercel CLI and starts no deploy.

## Promote a finished build (Vercel)

```
deploys vercel promote example-web --dry-run    # shows which build would go live
deploys vercel promote example-web
```

This puts a build that is finished but not live into production. A deploy freeze or window applies, as for a deploy. To undo it, roll back.

## Build the live commit again

```
deploys redeploy example-web --dry-run
deploys redeploy example-web
deploys redeploy example-api --no-cache         # Render and Coolify only
```

This **starts a build**, which your host may bill. The freeze, the team rules and the journal apply as for every start. Hosts that can only build the newest commit are refused.

## Run one command on a Render service

```
deploys render-job example-api "npm run repair-index"
```

Render runs the command once in the service's image and bills the job. A job cannot be undone by Deploy Center, so read the command twice. Never put a password or key into it.

## Questions

### Do these switches start a build?

Only `deploys redeploy` does. Maintenance mode, attack mode, the cache purge and promote start none; a Render job runs your command in the existing image.

### Can a script or an agent flip them by mistake?

Without a terminal every one of them refuses unless the command carries `--yes`. At a terminal it asks first.

### Are they in the journal?

Attack mode and Render jobs are written to the deploy journal. The command of a job is left out, because it can hold a secret.
