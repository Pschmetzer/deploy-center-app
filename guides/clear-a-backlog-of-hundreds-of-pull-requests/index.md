<!-- https://deploycenter.app/guides/clear-a-backlog-of-hundreds-of-pull-requests/ · 2026-12-30 · made by scripts/build-docs.py -->

# Clear a backlog of hundreds of pull requests: the speed mode

`deploys speed on` (or the bolt in the main window's header) replaces the pull request pass every 5 minutes with rounds without a pause. GitHub is read once per round, and every repo with work gets its own worker, as many at once as the Mac has cores. After a round that merged something it runs `deploy-changed --yes --skip-failed` only if you set `speed set deploy on`. The speed mode is off by default, and `prs set autoMerge` and `autoResolve` still decide what a worker may do.

## 1. Start it

```
deploys prs                          # how many are open and what blocks them
deploys speed set deploy off         # optional: going live stays your call
deploys speed on                     # rounds without a pause, one worker per CPU core
deploys speed status                 # merges per minute, deploys, the load
```

Workers take no caps and may merge several pull requests into the same base; a merge that fails is tried again in the next round. Autofix also hands failed builds over without caps; `speed set autofix off` leaves that out.

## 2. Keep the Mac usable

```
deploys speed set workers 4          # fewer parallel workers (0 = one per core)
deploys speed set loadguard on       # a quarter of the workers while the Mac is overloaded
deploys speed focus on --yes         # quit Claude and terminal sessions until the backlog is done
deploys speed focus off              # open them again now
```

A round waits while memory or swap is tight; high CPU load alone never stops merging. With the load guard on, conflicts leave this Mac (to the Claude routine if it is set up, else they wait) until `deploys perf` says green again. `focus` gives busy sessions up to 3 minutes to finish their turn; transcripts and files stay, and `claude --resume` continues them.

## 3. Let it switch itself on and off

```
deploys speed auto on --threshold 50 # on by itself from 50 mergeable pull requests
deploys speed log --follow           # what each round does
deploys speed off                    # back to one pass every 5 minutes
```

The auto mode turns speed off again below half the threshold. `speed status --json` carries the state, and the Mac app shows it as the bolt. Focus opens the apps again once the backlog is 0. More detail is in the [pull request docs](https://deploycenter.app/docs/prs/).

## Questions

### Does the speed mode deploy?

Only if you turn it on with `deploys speed set deploy on` (off by default). Then, after a round that merged something, it uses `deploy-changed --yes --skip-failed`, so a project whose newest build failed stays out.

### Will it merge pull requests I did not allow?

No. It only does what `prs set autoMerge` and `autoResolve` allow, in the repos `prs allow` and `prs deny` leave in.

### What happens to the normal pass?

The round holds the global lock, so the 5-minute pass waits. `deploys speed off` removes the launchd job and the normal pass takes over.
