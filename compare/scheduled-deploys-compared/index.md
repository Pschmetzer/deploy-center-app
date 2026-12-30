<!-- https://deploycenter.app/compare/scheduled-deploys-compared/ · 2026-12-30 · made by scripts/build-docs.py -->

# Scheduled deploys: cron, GitHub Actions or deploys schedule

Cron with a deploy hook is the smallest and checks nothing. A GitHub Actions schedule runs without your Mac but stops after 60 days without activity. `deploys schedule` runs on your Mac and applies CI, window and budget rules, but only while that Mac does the job.

## Side by side

|  | Cron and a deploy hook | GitHub Actions `schedule:` | `deploys schedule` |
| --- | --- | --- | --- |
| Runs where | Any machine with cron | GitHub's runners | Your Mac (launchd, or a cron line) |
| What it deploys | Whatever the hook builds | What your workflow does, for example `deploy-changed --yes` | What changed: `deploy-changed --yes` |
| Only when CI is green | No | You add `--when-green` | `--when-green` |
| Deploy freeze | No | The window file is not part of the runner unless you add it | `window.json` applies |
| Budget stop | No | You write it | `deploys budget set` applies |
| When it stops | When the machine is off | After 60 days without repository activity, GitHub switches it off | When the Mac is off or the job is removed |
| Secret to guard | The hook URL | Repository secrets | Keys in the keychain or the environment |

## Which to pick

- **One project, one host, no checks:** cron and a hook is enough.
- **No Mac in the loop, a team repository:** a workflow. Run it once by hand and read the log. Keep an eye on it, since GitHub stops scheduled workflows in quiet repositories.
- **Your own Mac, with rules:** `deploys schedule daily 09:00 --when-green`. Set it up with the guide on [a daily deploy](https://deploycenter.app/guides/scheduled-daily-deploy/).

**Whichever you pick, turn push builds off on the host.** Otherwise pushes deploy on their own as well, and the schedule is just one more deploy. `deploys triggers` lists builds nobody started from here.

## Questions

### Does Deploy Center deploy on a schedule by default?

No. A schedule is something you set up with `deploys schedule` or a workflow.

### Which has the most checks built in?

`deploys schedule`, since the CI gate, the deploy window, hooks and the budget are part of `deploy-changed`. In a workflow you add them yourself.

### Which survives my laptop being closed?

A workflow or cron on a server. The `deploys schedule` job lives on the Mac that set it up.

### Can I combine them?

Yes. The CLI runs inside a GitHub Actions workflow, so you get a runner-based schedule with the same `--when-green` rule.
