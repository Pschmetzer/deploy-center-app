<!-- https://deploycenter.app/guides/read-only-deploy-reports-on-a-server-with-docker/ · 2026-12-30 · made by scripts/build-docs.py -->

# Read-only deploy reports, badges and a status page on a server with Docker

`integrations/docker` has two images. The CLI image holds `deploys` and what it needs on Linux, so any read works in a container: `deploys changed --json`, `deploys digest`. The cron image adds a small scheduler that runs read-only jobs from `jobs.conf`, such as the status page, badges, the weekly report and the daily summary. It cannot deploy: a line with `--yes`, `deploy` or `rollback` is refused before any job runs.

## 1. Build the CLI image and read

```
docker build -f integrations/docker/Dockerfile -t deploys .     # from the repo root
docker run --rm -e VERCEL_TOKEN -e RENDER_API_KEY -e GH_TOKEN \
  -v "$PWD/deploys-config:/config" deploys changed --json
```

Keys come from the environment and are never written into the image. `/config` is the config folder: put your `vercel-repos.json` there. The image runs as an unprivileged user; a mounted folder keeps its owner from the host, so add `--user "$(id -u):$(id -g)"` when a command must write there. Without Vercel, `--build-arg WITH_VERCEL=0` leaves its CLI out: 567 MB instead of 1.09 GB.

## 2. Write the schedule

```
every 30m out=/data/changed.json deploys changed --json
every 6h  statuspage --config /config/statuspage.json --out /data/status
daily 06:10 badge-stats /data/badges --days 30
weekly mon 07:30 report --out /data/reports --period week
```

A line starts with `every 30m|6h|1d`, `daily HH:MM` or `weekly mon HH:MM` (UTC), then an optional `out=FILE`, then the job. Jobs are `deploys` reads such as `changed`, `status`, `plan`, `digest` or `costs`, and `statuspage`, `badges`, `badge-stats`, `report` and `notify`. Each runs with `DEPLOYS_READONLY=1`.

## 3. Run it and keep it healthy

```
docker build -f integrations/docker/Dockerfile.cron -t deploys-cron .
cp integrations/docker/jobs.example.conf deploys-config/jobs.conf   # then edit it
docker run --rm -v "$PWD/deploys-config:/config" deploys-cron --check   # the plan; runs nothing
docker run -d --name deploys-cron -e VERCEL_TOKEN -e RENDER_API_KEY -e GH_TOKEN \
  -v "$PWD/deploys-config:/config" -v "$PWD/deploys-data:/data" deploys-cron
```

`--check` prints the plan, `--once` runs every job now and exits. A failed job is logged and tried again at its next time; one that runs past `DEPLOYS_JOB_TIMEOUT` (600 s) is stopped. The scheduler writes a heartbeat, and the image's healthcheck says unhealthy when it is more than 5 minutes old; it never asks the network, so a host that is down does not restart the container. `DEPLOYS_PING_URL` is asked after every job that worked, for a dead man's switch. `compose.example.yml` runs it with a read-only root file system and no capabilities.

## Questions

### Can the cron image start a deploy?

No. Only read jobs are allowed, each with `DEPLOYS_READONLY=1`; a line with `--yes`, `deploy`, `rollback` or a flag that changes something is refused when the file is read.

### Where do the keys go?

Into the container's environment, passed by name from your shell. None are written into the image or the log.

### Does a daily job run twice after a restart?

No. `daily` and `weekly` jobs keep the day of their last run in the config folder.
