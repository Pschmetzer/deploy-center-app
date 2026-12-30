<!-- https://deploycenter.app/guides/health-score-for-each-project/ · 2026-12-30 · made by scripts/build-docs.py -->

# A health score from 0 to 100 for each of your projects

`deploys health` gives each project a score from 0 to 100 from four parts: how often deploys failed, how fast a failure was fixed, how old the last deploy is, and the CI of the branch head. The worst project comes first; 80 or more is good, 50 or more watch, below that poor. `deploys weeks` puts the last week against the one before. Both read the deploy journal and start nothing.

## 1. Run it

```
deploys health                   # every project, the last 30 days, worst first
deploys health --no-ci           # offline, without the CI part
deploys health --project shop-api --json
```

The answer (made-up names):

```
Health of your projects, last 30 days (0-100, worst first)
   41  shop-api (Render)  poor: 9 deploys, 4 failed, a failure is still open, last deploy 2 d ago, CI failure
   78  docs-web (Vercel)  watch: 6 deploys, 1 failed, last deploy 9 d ago, CI success
   97  shop-web (Vercel)  good: 22 deploys, 0 failed, last deploy 0 d ago, CI success
  Average 72.
```

Projects with no deploy or failure in the last 365 days are not listed. The Mac app shows the average and the weakest projects in Settings > Builds & Cleanup.

## 2. How the score is made

| Part | Points | How |
| --- | --- | --- |
| Failures | 40 | 0% failed earns all 40, 50% or more earns 0 |
| Recovery | 25 | no failure 25; an open one 0; else 1 hour or less 25, 72 hours or more 0 |
| Freshness | 20 | last deploy 7 days ago or less 20, 90 days or more 0 |
| CI | 15 | green or none 15, pending 10, red 0 |

A part without data, such as no deploy in the window or CI that cannot be read, is left out and the others are scaled to 100, so a missing fact never counts as good or bad.

## 3. This week against the last

```
deploys weeks                    # the last 7 days against the 7 before
deploys weeks --days 30 --by-project
```

Deploys, failure rate, typical recovery and open failures, each against the same number of days before.

## 4. Raise a low score

Many failures: [find flaky builds](https://deploycenter.app/guides/find-flaky-deploy-builds/). Slow recovery: [how long failed deploys last](https://deploycenter.app/guides/how-long-do-failed-deploys-last/). Stale projects: [projects nobody deploys](https://deploycenter.app/guides/find-projects-nobody-deploys/). A goal for the success rate: [a deploy success rate goal](https://deploycenter.app/guides/deploy-success-rate-goal/).

## Questions

### Does it need the internet?

Only for the CI part, which asks GitHub or GitLab. `--no-ci` stays offline and leaves that part out.

### Why is a project without CI not marked down?

No CI counts as green, and CI that cannot be read is left out. The score is about how deploys go, not about which tools a project uses.

### Can a script use it?

Yes. `--json` gives every project with its score, rating and parts.
