<!-- https://deploycenter.app/guides/find-flaky-deploy-builds/ · 2026-12-30 · made by scripts/build-docs.py -->

# Find flaky deploy builds: the projects where a retry helped

`deploys flaky` reads the deploy journal for the last 30 days and counts quick retries: a failed build followed by a new start of the same project within 30 minutes. When both journal lines name their commit and it changed, a fix went out and that is no retry; a retry at the very same commit is counted apart, as the surest sign. A project with two or more is listed, the most first. It only reads.

## 1. Run it

```
deploys flaky
deploys flaky --days 90 --within 1h
deploys flaky --min 1 --json
```

The answer looks like this (made-up projects):

```
Quick retries, the last 30 days: a failure and a start of the same project within 30 minutes (at least 2)
  shop-web  5 quick retries of 7 failures (4 at the same commit)
  docs-web  2 quick retries of 2 failures
  A hint that a retry helped (a flaky test, a slow registry), not a verdict. A new commit in between is no retry.
```

`--within` takes minutes or hours (`45m`, `2h`), `--min` how many retries a project needs to be listed, `--json` gives `retries`, `failures` and `sameCommit` per project.

## 2. What it tells you

A build that fails and then passes at the same commit did not fail because of your code. The usual causes:

- a test that depends on time, order or the network;
- a package registry or a container registry that timed out;
- a build that runs out of memory now and then;
- a cache that was cold or half written.

Open the failed build's log (`deploys logs <project>`) and look for a timeout or a test name that comes back. Each retry is a paid build, so a project with many is worth an hour.

## 3. Fix it, then check again

Pin the flaky test or give it a retry inside the test runner, cache dependencies, raise the memory limit of the build. Run `deploys flaky` again after a few weeks: the count should drop. For the time a failure stays open until the next good deploy, see [how long failed deploys last](https://deploycenter.app/guides/how-long-do-failed-deploys-last/); for GitHub Actions workflows that fail and pass, see [flaky and red workflows](https://deploycenter.app/guides/flaky-and-red-github-actions-workflows/).

## 4. For agents and the weekly review

An AI agent with the [MCP server](https://deploycenter.app/docs/integrations/mcp/) asks with `deploys_flaky`; the `weekly-review` prompt and the plugin's `/deploy-center:deploys-weekly` include it.

## Questions

### Does deploys flaky retry or change anything?

No. It reads the journal on your Mac and prints. Nothing starts a build, a deploy or a rollback without a click or a command with `--yes`.

### Why does a new commit not count?

A new commit after a failure is usually the fix. Only when the commit stayed the same, or the journal does not say, is it counted as a retry.

### What journal does it read?

The local journal Deploy Center writes of every deploy, failure, rollback and forced start. Deploys started outside Deploy Center are only in it when the app or the CLI saw them end.
