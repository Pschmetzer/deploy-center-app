<!-- https://deploycenter.app/guides/slow-builds-and-build-times/ · 2026-12-30 · made by scripts/build-docs.py -->

# Slow builds: how long each project builds, and which got slower

`deploys buildtimes` lists how long each project builds, from the deploy journal: the median, the 90th percentile and the longest of the last 30 days. `deploys slowbuilds` compares the newest three builds of each project with its usual time (the median of the older ones) and flags a project more than 40% slower; it exits 1 when one is. Build minutes are what most hosts bill, so a slower build costs on every push. Both only read.

## 1. How long builds take

```
deploys buildtimes
deploys slowbuilds
deploys slowbuilds --recent 5 --threshold 25 --project shop-web
```

The table (made-up projects):

```
Build times of the last 30 days (from the journal), the slowest p90 first
  project    builds  p50      p90      longest
  shop-web   42      3.1 min  5.4 min  9.8 min
  docs-web   18      48 s     71 s     2.2 min
  blog-web   6       35 s     40 s     52 s
```

The p90 is the time nine in ten builds stay under; a long gap between p50 and p90 means some builds take much longer, often a cold cache.

## 2. Which got slower

```
Build times of the last 30 days: the newest 3 builds against the usual (median), alarm above +40%
  SLOWER  shop-web (vercel): 290s against usually 186s (+56%)
  ok      docs-web (netlify): 50s against usually 48s (+4%)
  blog-web (render): too few builds to compare (2 older)
1 project(s) build slower than usual: look at new dependencies, a lost cache or a bigger bundle (deploys logs <project>).
```

`--recent` sets how many of the newest builds count, `--threshold` the percent above the usual, `--project` one project. With too few older builds a project is not compared.

## 3. Why a build got slower

- A new, heavy dependency, or a lockfile that now installs more.
- A lost build cache: a changed cache key, a new Node version, a cleared cache on the host.
- A bigger bundle or more pages to render; see [page weight after each deploy](https://deploycenter.app/guides/page-weight-after-each-deploy/).
- A slower build machine or a queue on the host's side: the build itself may not have changed.

Compare the timings in the log of a slow build with an older one (`deploys logs <project>`). To spend fewer minutes overall, see [how to save build minutes](https://deploycenter.app/guides/save-build-minutes/).

## 4. In scripts and for agents

`deploys slowbuilds` exits 1 when a project is slower, so it fits a daily job; `--json` works on both. An AI agent with the [MCP server](https://deploycenter.app/docs/integrations/mcp/) asks with `deploys_insight` and report `slowbuilds`; the `weekly-review` prompt includes it.

## Questions

### Where do the times come from?

From the deploy journal on your Mac: the app writes how long each build took when it went live. Builds Deploy Center did not see end are not in it.

### Does it change anything?

No. Both read the journal and print. Nothing starts a build, a deploy or a rollback without a click or a command with `--yes`.

### Why compare with the median?

One unusually slow or fast build moves an average a lot and a median hardly at all, so the usual time stays stable.
