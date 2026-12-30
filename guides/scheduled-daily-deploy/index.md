<!-- https://deploycenter.app/guides/scheduled-daily-deploy/ · 2026-12-30 · made by scripts/build-docs.py -->

# Deploy once a day on a schedule

Run `deploys schedule daily 09:00 --when-green` on your Mac. It sets up a job (launchd, or a cron line) that runs `deploy-changed --yes` once a day. Without a Mac, a GitHub Actions workflow does the same from a runner.

## 1. Look before you schedule

```
deploys changed                       # what would go live
deploys deploy-changed --when-green   # the list, with CI verdicts; starts nothing
```

Run these a few days by hand. If the list is what you expect, schedule it.

## 2. On your Mac

```
deploys schedule daily 09:00 --when-green   # once a day at 09:00, only green commits
deploys schedule status                     # is it set up, and with which arguments
deploys schedule off                        # remove it
```

The job runs `deploys deploy-changed --yes` with the options you gave, through launchd, or prints the cron line. The same rules apply as for a deploy by hand: the [deploy window](https://deploycenter.app/guides/deploy-freeze-friday/) can refuse it, your `pre-deploy` and `post-deploy` hooks run around it, and a budget set with `deploys budget set` stops it before going over.

The job lives on that Mac. For a schedule that does not depend on one machine, use a workflow.

## 3. From GitHub Actions

The repository's `examples/daily-deploy.yml` runs every weekday and deploys everything with commits that are not live. Started by hand it only shows the list. It needs `gh` logged in through `GH_TOKEN`, your host's token (for example `VERCEL_TOKEN` or `RENDER_API_KEY`) and the CLI release tarball. Run it once by hand and read the log before you trust it. See [Deploy from CI](https://deploycenter.app/docs/ci/) and [the GitHub Actions guide](https://deploycenter.app/guides/deploy-to-vercel-from-github-actions/).

**Scheduled workflows stop after 60 days.** GitHub switches a `schedule:` workflow off when the repository has had no activity for 60 days. A repository that nobody pushes to is exactly that, so the workflow tells you when it fails and you should check it now and then.

## 4. Keep a daily deploy safe

1. Add `--when-green`, so a red commit waits for tomorrow: [deploy only when CI is green](https://deploycenter.app/guides/deploy-only-when-ci-is-green/).
2. Add a health check that rolls back: [automatic rollback](https://deploycenter.app/guides/automatic-rollback-after-deploy/).
3. Turn off auto-deploy on the host, or pushes deploy on their own as well. `deploys triggers` lists builds nobody started from here.

## 5. Get it ready instead of starting it

Want the morning list without a deploy that starts on its own? `deploys prepare` runs at a set time, checks its conditions and saves what would go live. It starts nothing, unless the entry was saved with `--yes`; then it goes on to `deploy-changed --yes` with the same filters.

```
deploys prepare on 08:30 --weekdays --when-green --no-freeze   # check each weekday morning, start nothing
deploys prepare show                                          # what it got ready, and the command that starts it
deploys prepare status
deploys prepare off
```

With `--no-freeze` a run inside a closed deploy window does nothing and never uses `--force`. With `--when-green` only commits whose CI passed count. `deploys agenda` shows the next runs: [everything planned](https://deploycenter.app/guides/planned-deploys-and-time-zones/).

## Questions

### Does Deploy Center deploy on a schedule by default?

No. It deploys when you press Deploy or run a `deploys` command. The daily reminder in Settings is only a notification, and only when something waits. A scheduled deploy is something you set up yourself.

### Can I deploy only on weekdays?

A deploy window can deny weekends, see the freeze guide. The GitHub Actions example runs on weekdays.

### What happens if a deploy is refused by the window?

The job does not start production deploys inside a closed window, unless it was given `--force` with a reason.

### How do I stop it?

`deploys schedule off` removes the job.
