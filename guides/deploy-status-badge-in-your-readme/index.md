<!-- https://deploycenter.app/guides/deploy-status-badge-in-your-readme/ · 2026-12-30 · made by scripts/build-docs.py -->

# A deploy status badge in your README

`integrations/badge/badge.sh` writes one SVG per project, for example `deployed | 2027-01-05 · 4 commits waiting`: green when the project is up to date, yellow when commits wait, red when the newest build failed, blue while one builds. Next to each SVG goes a shields.io endpoint JSON, so a README shows the badge live. `stats.sh` adds three badges for all projects: failure rate, estimated saving and last deploy. There is no server and nothing is deployed.

## 1. Write the badges

```
integrations/badge/badge.sh badges/            # one SVG and one JSON per project
integrations/badge/badge.sh --lang de badges/  # German texts
ls badges/                                     # shop-web.svg  shop-web.json  docs-web.svg …
```

Without a list the script reads both platform lists through `deploys`, so a project that is up to date gets a badge too. The date is that of the live deploy, in UTC, because the file is read long after it was written. A name on two platforms gets the platform in its file name (`vercel-web.svg`). Projects left out with `deploys ignore` still get a badge; filter the list first if you want none for them.

## 2. Show it in a README

```
![shop-web](https://img.shields.io/endpoint?url=https://status.example.com/badges/shop-web.json)
![shop-web](https://status.example.com/badges/shop-web.svg)
```

Serve the folder from any static host. The first line asks shields.io to draw the badge from the JSON (`schemaVersion` 1: label, message, colour), so it follows shields.io's style and cache; the second shows your own SVG. The colours keep 4.5:1 contrast with white text.

## 3. Badges for all projects, kept current

```
integrations/badge/stats.sh badges/              # failure-rate, savings, last-deploy (last 30 days)
integrations/badge/stats.sh badges/ --days 7     # another period
# crontab: refresh every hour into the folder you serve
0 * * * * $HOME/deploy-center/integrations/badge/badge.sh $HOME/status/badges && $HOME/deploy-center/integrations/badge/stats.sh $HOME/status/badges
```

The failure rate is failed / (deploys + failed) from `deploys digest`: green up to 5 %, yellow up to 15 %, red above. The saving is the estimate of `deploys ledger` (`--no-savings` leaves it out). If the CLI gives no digest, nothing is written and the script ends with `1`. Copy the folder with whatever you already use for static files. If that host builds on every push, an hourly commit is an hourly build: use a host or bucket that serves files without one.

## Questions

### Does it need a server?

No. The badges are files: commit them, put them on any static host, or open them locally.

### Why a date and not "3 days ago"?

An SVG is read long after it was written, so a relative age would be wrong by then. The date is in UTC.

### Can the badge deploy anything?

No. The scripts only read `deploys` and write files.
