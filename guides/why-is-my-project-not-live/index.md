<!-- https://deploycenter.app/guides/why-is-my-project-not-live/ · 2026-12-30 · made by scripts/build-docs.py -->

# Why is my project not live? One answer, with the fix

`deploys why <project>` asks everything that can hold a project back and lists each check: observer mode, ignore, snooze, a lock or a limit, a closed deploy window, a failed newest deploy, a hold rule, and whether the platform and GitHub have anything new at all. Each check that holds comes with the command that clears it. It starts nothing.

## 1. Ask

```
deploys why shop-web
deploys why shop-web --offline
deploys why shop-web --json
```

The answer looks like this (a made-up project):

```
Why vercel:shop-web is not live:
  ✓ this Mac may deploy
  ✓ not ignored
  ✗ snoozed until Tue 18:00  → deploys snooze shop-web --undo
  ✓ not locked, under its limit
  ✗ the deploy window is closed: Friday afternoon  → deploys window next (or --force "why" once)
  ✓ its newest deploy did not fail
  ✓ there is something new to deploy (3 commits)
2 thing(s) hold it back.
```

✗ holds the project back, ✓ does not. With `--offline` only what this Mac knows is asked, no platform and no GitHub. The command always exits 0.

## 2. What it checks

- **Observer mode**: this Mac only watches (`deploys readonly`).
- **Ignore and snooze**: the project is left out for good, or until a time.
- **Lock and limit**: someone locked it, or it reached its deploy limit.
- **Deploy window**: your window, or the shared one in `deploy-center.json`, is closed.
- **Failed**: the newest deploy failed, and how long ago.
- **Hold rule**: a rule of `deploys rules` says hold.
- **Something new**: whether there is anything to deploy at all, asked of the platform and GitHub (not with `--offline`).

A deploy planned with `deploy-at` and a claim by someone else are shown, but do not count as holding it back.

## 3. Clear it

Each ✗ line ends with the command that clears it: `deploys snooze shop-web --undo`, `deploys window next`, `deploys logs shop-web` for a failure. Run the one you mean; `deploys why` runs none of them. When nothing holds, it says so, and `deploys deploy shop-web` starts it.

For every waiting project at once, `deploys changed --why` names the first thing in the way of each.

## 4. In the Mac app and for agents

In the Mac app, a project's details show "Why it is not live" with each reason and a Copy button for the command that clears it. An AI agent with the [MCP server](https://deploycenter.app/docs/integrations/mcp/) asks with `deploys_why_not_live`.

## Questions

### Does deploys why change anything?

No. It reads and prints. Nothing starts a build, a deploy or a rollback without a click or a command with `--yes`.

### Why does it say nothing holds it back, but the project is still not live?

Then nobody started a deploy yet. Deploy Center deploys only when you click or run a command; nothing deploys by itself unless you turned on an automation (a schedule, autoship, speed mode with deploy on, or Autofix).

### What is the difference to deploys explain?

`deploys explain` says why a project counts as changed: which commits and files are not live. `deploys why` says what stands between those changes and production.

### Why does a project never show waiting commits?

It may have no Git source at your host, so Deploy Center cannot tell which commits wait. `deploys repo-match <project>` names the three GitHub repos it most likely deploys from, by name, and the command that links one (`deploys vercel map`, or "Link repo" in the app). It links nothing by itself.
