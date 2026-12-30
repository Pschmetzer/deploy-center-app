<!-- https://deploycenter.app/guides/weekly-deploy-digest/ · 2026-12-30 · made by scripts/build-docs.py -->

# A weekly digest of your deploys

`deploys digest` sums up the last 7 days from the journal: deploys, failures, rollbacks, forced starts, the busiest day, deploys per project and the latest failures. It adds an estimate of the build cost you saved. It starts nothing.

## 1. Run it

```
deploys digest                    # last 7 days
deploys digest --days 30
deploys digest --no-savings       # skip the saving (no network)
deploys digest --json
```

A made-up example:

```
Digest of the last 7 days (2026-11-16 to 2026-11-23)
  2 deploys, 2 failed (50%), 1 rolled back, 1 forced
  Busiest day: 2026-11-21 (1)
  Projects:
    web (Vercel): 2 deploys, 1 failed
    api (Render): 0 deploys, 1 failed
  Latest failures:
    2026-11-22 02:04 api: Deploy failed
    2026-11-21 06:04 web: Build failed: exit 1
```

## 2. The saving is an estimate

The saving comes from `deploys ledger`: builds that did not run because auto-deploy is off, times an average build price. It is an estimate, not an invoice, and it needs the network. `--no-savings` leaves it out, and the rest then works offline. See [how to save build minutes](https://deploycenter.app/guides/save-build-minutes/) for the arithmetic.

## 3. Send it somewhere

The text is plain, so it fits a chat message or an email. Run it once a week from a scheduler of your choice and post the output:

```
deploys digest --no-savings > /tmp/digest.txt
```

The integrations send a daily summary to Slack, Discord, Telegram or ntfy on their own. The digest is the weekly view of the same journal.

## 4. How to read it

- A failure rate above a few percent over many deploys is worth a look at `deploys timeline`.
- Many forced starts mean the window is wrong for how you work.
- A project with failures and no deploys is an open outage, see [recovery time](https://deploycenter.app/guides/how-long-do-failed-deploys-last/).

## 5. A report for a week or a month

```
deploys report                   # the last 7 days
deploys report --month           # the last 30 days
deploys report --month --csv > december.csv
deploys report --no-savings      # offline, without the savings estimate
```

The answer (made-up names and numbers):

```
Report of the last week (2026-12-07 to 2026-12-14)
  Deploys: 41 (+6 against the 7 days before)
  Failures: 3 (7%) (-2 against the 7 days before)
  Build minutes: 96 (88 before)
  Rolled back: 1
  Slowest builds:
    6m 12s  shop-api (render) 2026-12-10 14:02
  Projects:
    shop-web (vercel): 22 deploys, 1 failed, 51 build minutes
    shop-api (render): 9 deploys, 2 failed, 38 build minutes
```

Build minutes come from the build time the Mac app writes when a deploy goes live. Unless `--no-savings`, the report adds the builds saved by auto-deploy off, from `deploys ledger`, which needs the network.

## 6. CSV for a spreadsheet

```
project,platform,deploys,failures,build_minutes
"shop-web","vercel",22,1,51
"shop-api","render",9,2,38
```

Every cell is quoted, and a name that starts with `=`, `+`, `-` or `@` is defused, so a spreadsheet does not read it as a formula. `--json` gives everything, including the period before. In the Mac app the same report is **View → Report …** (⌥⌘R), exported as CSV or PDF.

## 7. Per host

```
deploys by-platform              # the last 30 days
deploys by-platform --days 90 --json
```

```
Deploys per platform, the last 30 days (from the journal)
  platform  projects  deploys  failures  failed  median build
  vercel    6         142      5         4%      2.1 min
  render    2         31       4         13%     4.4 min
```

Lines the CLI writes for itself, such as notes and refusals, are left out. The build time is the median, so one slow build does not skew it.

## 8. Is it getting better, and where does it fail

```
deploys weeks --days 7
deploys streak --days 90
```

`weeks` sets the last days against the same number before: deploys, failure rate, typical recovery and open failures. `streak` shows deploys in a row without a failure, now and longest, per project.

```
deploys when --days 90 --by weekday
deploys recovery --days 30
```

`when` says on which weekday or hour deploys failed more often (UTC); a slot needs five tries to count. `recovery` shows how long each failure lasted until the next deploy, and which are still open. If one weekday stands out, that is a candidate for a [deploy window](https://deploycenter.app/blog/deploy-windows-beyond-friday/).

```
deploys journal verify
```

The journal is a hash chain, and `journal verify` says whether it is intact.

A monthly report as Markdown comes from `deploys journal report`. The journal is a local file that these commands do not send anywhere; `deploys export --format csv` writes it together with the Vercel costs, and `deploys note <project> "text"` adds a line of your own.

## Questions

### Does the digest start a deploy?

No. It reads the journal and prints. Nothing starts a build, a deploy or a rollback without a click or a command with `--yes`.

### Why does it need the network?

Only for the saving, which asks the platforms what they would have built. With `--no-savings` it does not touch the network.

### Can I get it as JSON?

Yes. `deploys digest --json` has the same numbers for a script.

### What is the difference to the agent digest?

The agent digest is a different feature: once a day, what coding agents pushed. This one sums up your deploys from the journal.
