<!-- https://deploycenter.app/blog/deploy-only-what-is-green/ · 2026-12-30 · made by scripts/build-docs.py -->

# Deploy only what is green

If you deploy by hand, you can deploy the commit that passed CI instead of whatever the branch head is now. The check treats green and no checks as go, waits for pending and skips red, and it deploys exactly the commit it checked.

## What each state does

- **Green** (passed, skipped or neutral): deployed, at exactly that commit.
- **No checks at all:** deployed, since there is nothing to wait for.
- **Pending:** asked again after 10 s, 20 s, 40 s, at most 2 minutes apart, up to `--wait` (default 30 minutes).
- **Red** (failure, timeout, cancel, action required): skipped, with the failed checks named.
- **GitHub not reachable:** treated like pending.

## Run it

```
deploys deploy-changed --when-green --wait 45m --yes
deploys ci owner/repo main
```

The second command checks one commit or branch and exits 0 for green or no checks, 1 for red and 2 for pending or unreachable. With `--json` the exit code is always 0 and the verdict is in the answer.

## A young commit has no checks yet

A commit younger than `DEPLOYS_CI_GRACE` (90 seconds by default) with no check yet counts as pending, not as no checks. Raise it for slow runners. `DEPLOYS_CI_IGNORE` takes a regex for an optional check that is always red.

## In the app it works differently

In the app a red CI does not hold a deploy back. The row says "CI is red" with the failed checks, and Deploy starts anyway. The switch "Only when checks are green" was removed. Use the CLI where the rule must hold.

## Questions

### What if a push lands while it waits?

The checked commit is what deploys, so the new push goes out in the next run.

### Does one slow CI hold up the others?

No. Projects are checked in rounds and each starts as soon as its own commit is green.

### What does the exit code of deploy-changed say?

With `--strict` it is 2 when a project was skipped for red or pending CI.
