<!-- https://deploycenter.app/guides/best-time-to-deploy/ · 2026-12-30 · made by scripts/build-docs.py -->

# The best time to deploy, from your own deploy history

`deploys besttime` reads the deploy journal of the last 90 days and groups starts and failures by weekday and hour (UTC). It names the slots that went best without a failure, the ones that failed most often, and the next good slot in the coming 15 days that your deploy window does not close. `deploys after-hours` compares deploys outside working hours with the rest. Both are hints from your own history, not rules, and both only read.

## 1. The best and worst slots

```
deploys besttime                 # the last 90 days
deploys besttime --next          # only the next good slot
deploys besttime --days 180 --min 8
```

The answer (made-up numbers):

```
Best times for a deploy (UTC), from 214 starts and failures in the last 90 days; a slot needs 5 or more
  Went best:
    Tue 10:00  9 deploys, none failed
    Wed 14:00  7 deploys, none failed
  Failed most often:
    Fri 16:00  3 of 8 failed (38%)
  Next good slot: Wed 14:00 (2026-12-16T14:00:00Z), 1 earlier one(s) closed by the deploy window
  The deploy window (window.json) is taken into account; deploys lock and the shared window are not.
```

A slot needs five starts and failures to count (`--min`). `--next` prints only the next good slot, for a script or a reminder.

## 2. After hours

```
deploys after-hours                              # weekdays 08:00-18:00 are working hours
deploys after-hours --hours 09-17 --tz Europe/Berlin
```

The clock is this machine's, or `--tz`. It counts the last 30 days by default (`--days`), per project, and shows how often deploys failed inside working hours against outside them.

## 3. Act on it

Close the slots that fail most in the deploy window (`deploys freeze add`): see [a deploy freeze for Friday afternoon](https://deploycenter.app/guides/deploy-freeze-friday/). Plan a regular deploy into a good slot: [deploy once a day on a schedule](https://deploycenter.app/guides/scheduled-daily-deploy/). A slot that fails often may also just be when the big changes go out; [do big pull requests fail more?](https://deploycenter.app/guides/do-big-pull-requests-fail-more/) helps tell the two apart.

## 4. By weekday or hour alone

```
deploys when                      # by weekday, last 90 days
deploys when --by hour --days 180
deploys when --json
```

A made-up example with too little data:

```
Failure rate by weekday, last 90 days (UTC)
  Sat  50%     1 of 2  (too few to say)
  Sun  50%     1 of 2  (too few to say)
  No slot stands out.
```

- A slot with fewer than 5 deploys is marked **too few to say**.
- The times are UTC. Shift them to your zone before you pick a time.
- It is a hint from your own history, not a rule. A bad Friday can come from what you shipped on Fridays, not from Friday.

It adds up all deploys in the journal. For one project use `deploys streak --project web` or `deploys timeline --project web`.

An AI agent with the [MCP server](https://deploycenter.app/docs/integrations/mcp/) asks with `deploys_insight` and report `besttime`.

## Questions

### Does besttime start a deploy in the good slot?

No. It reads the journal and prints. Nothing starts a build, a deploy or a rollback without a click or a command with `--yes`; a scheduled deploy is a separate setting.

### Why UTC?

So a team in several time zones reads the same slots. The deploy window is read in its own clock when the next good slot is looked for.

### How much history does it need?

A few weeks of deploys. Until a slot has five starts and failures it is not rated, so a quiet project may show no best slot yet.
