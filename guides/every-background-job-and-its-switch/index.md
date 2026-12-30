<!-- https://deploycenter.app/guides/every-background-job-and-its-switch/ · 2026-12-30 · made by scripts/build-docs.py -->

# Every background job of Deploy Center in one list, each with its switch

Deploy Center can run jobs on your Mac while you are away, and you should know which of them are on. `deploys jobs` lists them in one table and switches each one on or off.

The table has the scheduled deploy, prepare, autoship, speed mode, the pull request rounds, autofix, the guard, the nightly check, the morning and evening reports, the Codex scan, the repo upkeep, the perf agent and more. Each row says:

- whether the job is on
- whether it can deploy or merge
- when it last ran
- what it does

`deploys jobs <name> on|off` switches one. All jobs are off until someone turns them on.

## 1. See them all

```
deploys jobs                     # every job: on or off, what it can do, last run, what it does
deploys jobs morning on          # the same as deploys morning schedule on
deploys jobs prs off
deploys jobs --json
```

The answer (shortened):

```
JOB            STATE  CAN      LAST    WHAT
deploy-every   off                     deploy-changed --yes every 15 min to 24 h (deploys schedule every)
deploy-daily   on     deploys  14 h    deploy-changed --yes once a day (deploys schedule daily)
prs            on     merges   3 min   resolves conflicts and merges your pull requests every 5 minutes (as prs.json allows)
guard          on              22 min  checks every 30 minutes that auto-deploy stays off on the hosts
morning        on              23 h    the morning report: what was deployed, failed and merged overnight
...
All are off until turned on. Switch one: deploys jobs <name> on|off
```

The column CAN says which jobs can start a deploy or merge a pull request; those are the ones to know about. A job that is on and failed shows its last error under the table, masked.

## 2. Switch one

`on` and `off` run the job's own command, so its checks, questions and defaults stay where they are. `deploys jobs nightly on` is the same as `deploys nightly schedule on`. For the perf agent and the disk job, which need `--yes` on their own, naming the job and `on` is the explicit choice.

## 3. In the Mac app

Settings > Background Jobs has the same list with a switch per job, and the automatic deploy (off, every 15, 30 or 60 minutes, or daily at a time) above it. The app only calls the script, so the terminal and the app always agree.

## 4. The jobs that deploy

A job that deploys still follows the deploy window and the locks. What each one would do in the next days: [everything planned](https://deploycenter.app/guides/planned-deploys-and-time-zones/). The daily deploy: [deploy once a day on a schedule](https://deploycenter.app/guides/scheduled-daily-deploy/). The reports: [morning and evening report](https://deploycenter.app/guides/morning-and-evening-deploy-report/).

## Questions

### Is any job on after installing?

No. All jobs are off until you turn them on, here or in the Mac app.

### How are the jobs run?

Most are launchd jobs on your Mac; a few are switches in a settings file that the perf agent reads. `deploys jobs` hides the difference.

### Can a script read the list?

Yes. `--json` gives each job with its state, what it can do, its last output and last error.
