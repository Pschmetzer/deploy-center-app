<!-- https://deploycenter.app/guides/planned-deploys-and-time-zones/ · 2026-12-30 · made by scripts/build-docs.py -->

# Everything planned, and the deploy window in your team's time zones

`deploys agenda` lists everything planned for the next days, soonest first: the daily deploy, the morning prepare job, one-off deploys (`deploy-at`), the nightly check and the evening report. A run that would deploy while the deploy window is closed is marked, so you see before it happens that it would be refused. `deploys zones` shows the closed times of the window side by side in your team's time zones, so "Friday from 15:00" reads right in New York and Tokyo too. Both only read.

## 1. Everything planned

```
deploys agenda                   # the next 7 days
deploys agenda --days 14 --zones America/New_York
```

The answer (made-up names):

```
Planned for the next 7 day(s):
  Mon 2026-12-14 03:00  nightly    security check of every repo
  Mon 2026-12-14 20:00  evening    evening report
  Fri 2026-12-18 16:00  deploy-at  vercel:shop-web   CLOSED: Friday afternoon (it would be refused)
```

Times are this machine's. Only runs that can deploy are checked against the window; the nightly check and the evening report do not deploy.

## 2. The window in every zone

```
deploys zones --zones Europe/Berlin,America/New_York,Asia/Tokyo
deploys zones --at 18:00         # 18:00 here: what time for the others, window open?
```

```
Closed times of the deploy window, next 7 days (window.json read in Europe/Berlin):
  Europe/Berlin            America/New_York         Asia/Tokyo               reason
  Fri 12-18 15:00 - 24:00  Fri 12-18 09:00 - 18:00  Fri 12-18 23:00 - Sat 12-19 08:00  Friday afternoon
```

The window is read in its own `tz`, or this machine's zone, as `deploys window` reads it; a rule over midnight belongs to the day it starts.

## 3. Save the team's zones

Without `--zones` the list comes from `zones.json` in the config folder, at most six zones, else this machine's zone and UTC:

```
{"zones": ["Europe/Berlin", "America/New_York", "Asia/Tokyo"]}
```

`deploys agenda --zones` without names then adds each time in those zones too.

## 4. Set up what is planned

A daily deploy: [deploy once a day on a schedule](https://deploycenter.app/guides/scheduled-daily-deploy/). The closed times: [a deploy freeze for Friday afternoon](https://deploycenter.app/guides/deploy-freeze-friday/) and [freezes in your calendar](https://deploycenter.app/guides/deploy-freezes-in-your-calendar/). A slot that went well before: [the best time to deploy](https://deploycenter.app/guides/best-time-to-deploy/).

## Questions

### Does agenda start anything?

No. It reads the saved plans and the window and prints. A planned deploy runs only as you set it up, with its own `--yes`.

### What if a plan falls into a closed window?

Agenda marks it as "it would be refused". Move the plan or the window; a deploy only passes a closed window with `--force "why"`.

### Does it handle daylight saving time?

Yes. Every time is worked out for its own date in each zone, so a week that crosses a clock change shows the right hours.
