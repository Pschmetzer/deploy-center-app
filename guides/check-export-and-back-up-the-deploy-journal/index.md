<!-- https://deploycenter.app/guides/check-export-and-back-up-the-deploy-journal/ · 2026-12-30 · made by scripts/build-docs.py -->

# Check, export and back up your deploy journal

Deploy Center writes every deploy, rollback and cancel it starts to a journal on your Mac, one line each, with error texts masked; it never leaves the Mac. Each line holds the SHA-256 of the line before, so `deploys journal verify` finds a changed or removed line. `deploys journal-check` checks each line for what the other commands read. `journal export` gives a CSV, `journal report` a monthly summary, and `journal backup` and `restore` keep copies.

## 1. Check it

```
deploys journal verify           # is the hash chain intact? exit 1 when not
deploys journal-check            # every line checked on itself, with its line number
```

The first line is not checked by `verify`, because the app shortens the file from the front. `journal-check` finds lines that are no JSON, lack a time, project or result, lie in the future, are out of order or were written twice; it changes nothing and exits with 1 when there is a problem.

## 2. Export it

```
deploys journal export > journal.csv
deploys journal export --since 2026-11-01 --project shop-web > shop-web.csv
deploys journal report --month 2026-11     # Markdown: results and projects of a month
```

The CSV has the columns `at,platform,name,result,detail`. Text that a spreadsheet could read as a formula gets a `'` in front, so opening the file never runs anything.

## 3. Back it up and restore

```
deploys journal backup                     # a copy in backups/, the 30 newest are kept
deploys journal backup --keep 90 --dir /Volumes/Backup/deploys
deploys journal restore latest             # says what would change, changes nothing
deploys journal restore latest --yes       # backs up the journal now, then puts the copy back
```

The chain is checked before each copy. A broken chain is copied all the same, as evidence, with `-broken` in the file name. `deploys doctor --text` says how old the newest copy is and calls it a fix after 14 days.

## 4. Read it

The commands that read the journal: [a weekly or monthly report](https://deploycenter.app/guides/weekly-deploy-digest/#report), [trend, heatmap and storms](https://deploycenter.app/guides/deploy-history-trend-heatmap-and-storms/) and [DORA metrics](https://deploycenter.app/guides/dora-metrics-from-your-deploys/). Everything about the file is in the [journal docs](https://deploycenter.app/docs/journal/).

## Questions

### Where is the journal?

In the app's journal file on your Mac (on Linux, in the config folder). `DEPLOYS_JOURNAL` points the CLI at another file.

### Does a restore lose anything?

Not without a word: without `--yes` it only says how many lines the copy has, how many the journal has now and how many would be gone. With `--yes` it backs up the journal first.

### Who ran a deploy?

Lines written by `deploys` say who ran the command; in team mode that is how you see who deployed what.
