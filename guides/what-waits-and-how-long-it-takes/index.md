<!-- https://deploycenter.app/guides/what-waits-and-how-long-it-takes/ · 2026-12-30 · made by scripts/build-docs.py -->

# What waits to go live, and how long the deploys will take

`deploys now` answers in five lines: how many projects and commits wait, what fails, whether speed mode is on, the free disk, and the next command to run. `deploys eta` estimates how long the waiting deploys take, from the median build time of each project in the journal: one after the other, and all at once as `deploy-changed` starts them. Both only read.

## 1. One look

```
deploys now
deploys now --json
```

The answer (made-up names):

```
Waiting: 3 projects, 7 commits (shop-web, docs-web, shop-api)
Failing: 0
Speed:   off
Disk:    84 GB free
Next:    deploys changed --why
```

When something fails, the next command is `deploys logs` for it; when only something waits, `deploys changed --why` says why each project waits.

## 2. How long it takes

```
deploys eta                      # what deploys changed lists
deploys eta shop-web shop-api    # only these, offline
deploys eta --days 30
```

```
Deploying 3 project(s):
  vercel/shop-web  ≈ 2.4 min  (median of 31 builds)
  vercel/docs-web  ≈ 48 s  (median of 12 builds)
  render/shop-api  ≈ 4.1 min  (median of 9 builds)
One after the other ≈ 7.3 min; all at once ≈ 4.1 min (a host may queue builds past its parallel limit).
```

Without names it takes what `deploys changed` lists, which asks your hosts and GitHub; with names it stays offline. A project without a timed build counts with the median of the others and is marked.

## 3. Two times, not one

All at once is the slowest build, because `deploy-changed` starts them together. Your host may still queue builds past its limit of parallel builds, so the real time lies between the two. Build times come from the journal, which the Mac app writes as deploys end.

## 4. Then

Start them: `deploys deploy-changed` shows the list and starts nothing without `--yes`. Why a project is not live: [why is my project not live?](https://deploycenter.app/guides/why-is-my-project-not-live/) Builds that got slower: [slow builds and build times](https://deploycenter.app/guides/slow-builds-and-build-times/).

## Questions

### Does now or eta start a deploy?

No. Both only read. Nothing starts without a click or a command with `--yes`.

### How accurate is the estimate?

It is the median of the last 90 days (`--days`) per project, so one slow build does not skew it. A big change can still take longer.

### Can a script use it?

Yes. Both answer with `--json`; `now` is also a quick line for a status bar or a prompt.
