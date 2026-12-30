<!-- https://deploycenter.app/guides/deploys-in-a-row-without-failure/ · 2026-12-30 · made by scripts/build-docs.py -->

# Deploys in a row without a failure: your streak

`deploys streak` counts, per project, how many deploys in a row went live without a failure: the streak now and the longest one. It also shows the number of deploys, failures and the date of the last failure. It reads the journal only.

## 1. Run it

```
deploys streak                       # last 90 days
deploys streak --days 30 --project web
deploys streak --json
```

A made-up example:

```
Deploys in a row without a failure, last 90 days
  web (Vercel): 2 now, longest 2 (2 deploys, 1 failed, last failure 2026-11-21)
  api (Render): 0 now, longest 0 (0 deploys, 1 failed, last failure 2026-11-22)
```

## 2. How it counts

- **now**: deploys since the last failure of that project. A failure sets it back to 0.
- **longest**: the best run inside the period.
- A project with a failure and no deploy after it, like `api` above, shows 0.

A long streak is only as good as the deploys behind it. Three deploys in a row is a small number, 40 is not.

## 3. Use it

- As a quick health check on Monday: which project broke last?
- As a number for a README, a status page or a report. `--json` has it per project, see [the status page guide](https://deploycenter.app/guides/deploy-status-page/).
- Next to [recovery time](https://deploycenter.app/guides/how-long-do-failed-deploys-last/): how often it breaks, and how long it takes to fix.

Every number comes from the journal on your Mac. No network, no platform call, nothing is started.

## When was it last green?

Run `deploys timeline` for the project. Find the newest `deploy` line whose text does **not** begin with `Started`: that deploy went live. `FAILED` lines above it are what broke since.

A line that begins with `Started` only says that a build was started from the terminal. It may still be running, or have failed. `deploys history web` asks the host and shows its state.

```
deploys timeline --project web --days 30
```

A made-up example:

```
Timeline of the last 30 days for web (UTC)
  2026-12-25
    08:12  deploy   web (Vercel): Started from the terminal (dpl_demo1)
  2026-12-24
    06:46  FAILED   web (Vercel): Deploy failed
  2026-12-23
    10:46  deploy   web (Vercel): ok
```

The command prints 50 lines at most. If the last live deploy is older, raise `--limit` or `--days`.

In a team, remember that each Mac has its own journal. It knows the deploys that were started or recorded on that Mac, not those of your colleagues.

## Questions

### What counts as a failure?

A deploy that ended in the result `failed` in the journal. A rollback or a forced start is not a failure by itself.

### Why is the streak 0 for a project that works?

Its last journal entry in the period is a failure, or there is no deploy after the last failure. Deploy again and it counts.

### Does a longer period change the result?

Yes. `--days 365` looks back further, so the longest streak can be bigger. The streak **now** stays the same.

### Does it work without the network?

Yes. It reads the local journal.
