<!-- https://deploycenter.app/guides/deploys-and-costs-in-a-spreadsheet/ · 2026-12-30 · made by scripts/build-docs.py -->

# Deploys and Vercel costs in a spreadsheet: deploys export

`deploys export` writes the deploy journal of the last 30 days as CSV with the columns `at`, `platform`, `name`, `result` and `detail`. `--what costs` gives Vercel costs per day, `--what all` both, `--format json` one JSON document. Keys in the details are masked, files written with `--out` get mode 0600, and the columns only ever grow at the end.

## 1. One CSV for the spreadsheet

```
deploys export --out ~/Desktop/deploys.csv                     # the journal, last 30 days
deploys export --days 90 --project shop-web --out shop-web.csv  # one project, longer
deploys export --what costs --days 60 --out costs.csv          # Vercel costs per day
```

`--days` takes 1 to 3650 days, `--project` one project. Open the file in Numbers or Excel; times are UTC.

## 2. Journal and costs together

```
deploys export --what all --out ~/Desktop/deploys-2026-12      # journal.csv and costs.csv in that folder
deploys export --what all --format json | jq '.journal | length'   # one JSON document
```

As CSV, `--what all` is two files, so `--out` names a folder. Costs come from Vercel billing and cover 90 days at most. Without Vercel the cost rows stay empty, and the JSON says why in `costs.reason`.

## 3. What the columns hold

```
at,platform,name,result,detail
2026-12-01T09:14:02Z,vercel,shop-web,live,dpl_abc123
2026-12-01T11:40:57Z,render,shop-api,failed,build exited 1
```

A cell that starts with `=`, `+`, `-` or `@` gets a `'` in front, so a spreadsheet never runs it as a formula. Keys and tokens in `detail` are masked like in a log. If perl is missing, nothing is exported rather than secrets left in. The full schema is in the [CLI reference](https://deploycenter.app/docs/cli/).

## Questions

### How is this different from deploys journal export?

`journal export` writes the raw journal for a backup. `deploys export` has a fixed schema with masked details, adds the Vercel costs, and can write JSON.

### Will a new version break my sheet?

No. Columns keep their order, and new ones are only added at the end. The JSON carries `schema: 1`.

### Does it change anything at a host?

No. It reads the local journal and, for costs, Vercel billing; it never starts a build or a deploy.
