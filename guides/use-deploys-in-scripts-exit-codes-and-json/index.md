<!-- https://deploycenter.app/guides/use-deploys-in-scripts-exit-codes-and-json/ · 2026-12-30 · made by scripts/build-docs.py -->

# Use deploys in scripts: exit codes and --json

Every deploys command ends with `0` when it is done, `2` on a wrong call and `1` on an error. A few say more: `watch` and `deploy --wait` give `1` for failed, `3` when the deploy could not be followed and `4` when `--timeout` passed. `ci` gives `2` while checks are pending, and `window` `1` while it is closed. `--json` is on every command that lists something.

## 1. Branch on the result

```
deploys window || { echo "window closed"; exit 0; }
deploys ci example-org/shop-web || exit 1      # 0 green, 1 red, 2 pending
deploys deploy shop-web --wait --yes
case $? in
  0) echo "live" ;;
  1) echo "failed or canceled" ;;
  3) echo "could not be followed" ;;
  *) echo "something else" ;;
esac
```

`deploy` and `rollback` ask `[y/N]` in a terminal before they change anything. Without one (cron, CI) they change nothing and end with `1` unless you pass `--yes`.

A project whose state could not be read is named and counts as an error (`1`), never as current. "Nothing to deploy" is `0`.

## 2. Read the details with --json

```
deploys watch shop-web --timeout 20m --json | jq -r '.phase'   # ready, failed, canceled, timeout, unreachable
deploys certs --days 14 --json | jq '.'
deploys ci example-org/shop-web --json --exit-code     # JSON and the exit code
```

`watch --json` prints one line at the end with `project`, `id`, `phase`, `state` and `url`. With `--json`, `ci` and `window` end with `0` (`ci --exit-code` keeps its codes), so the script reads the verdict from the JSON.

## 3. Checks that fail on purpose

```
deploys certs --days 14 || echo "a certificate ends soon"
deploys creds || echo "a key is not accepted"
deploys journal verify || echo "the journal chain is broken"
deploys doctor --text --strict || echo "a line says FIX"
```

These end with `1` when they find something, which suits cron and CI. `doctor` only does so with `--strict`. A GitHub, GitLab or Vercel CLI call that gives no answer in time ends with `124`. The full table is in the [CLI reference](https://deploycenter.app/docs/cli/).

## Questions

### Does a script start deploys on its own?

Only the commands you write. `deploy` asks before it starts one, and without a terminal (cron, CI) it needs `--yes`; `deploy-changed` only shows the list until you add `--yes`.

### What does exit code 4 mean?

`--timeout` passed before the deploy finished. It may still go live, so check again with `deploys watch`.

### Can I change how long a host CLI may take?

Set `DEPLOYS_CLI_TIMEOUT` in seconds for the host CLIs; a call that passes it ends with `124`.
