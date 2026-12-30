<!-- https://deploycenter.app/blog/agents-push-often-deploy-once/ · 2026-12-30 · made by scripts/build-docs.py -->

# Agents push often. Deploy once.

An agent that pushes 30 to 50 times a day is only expensive when each push builds. Turn auto-deploy off and the pushes pile up as commits; `deploy-changed` turns the pile into one build per project when you say so.

## Let the pushes pile up

The code is safe on GitHub after every push. Nothing needs to be live. What waits is a list per project, and `deploys changed` shows it: commits and pull requests merged and not yet live, with `--min-age 1d` to keep only what has waited a day.

## Turn the pile into one deploy

```
deploys plan
deploys deploy-changed --yes
```

`plan` shows the same list with an estimate per build and the sum, and starts nothing. `deploy-changed` without `--yes` only shows what it would do. With `--yes` it starts one deploy per project with changes, however many commits are in it.

## Four checks around that deploy

- `--when-green`: only commits whose checks passed (red is skipped, pending is waited for).
- `--skip-failed`: leave out a project whose newest build already failed at that commit.
- `verify`: ask the site afterwards and roll back on a 5xx.
- A deploy window and the risk light for migrations and big diffs.

See [Safe deploys](https://deploycenter.app/docs/safe-deploy/) for how each behaves.

## Who presses the button

You, or a job you set up. Nothing in Deploy Center deploys by itself: it deploys on a click or on a command with `--yes`. If an agent should run the command, see the [MCP workflow](https://deploycenter.app/blog/claude-code-and-mcp-deploy-workflow/).

## Questions

### Does one deploy include every commit?

It deploys the branch head, or with `--when-green` the commit whose CI passed, so commits up to that one go live together.

### What about previews?

They are a separate setting. See Previews are for people.

### What if a push lands during the wait?

With `--when-green` the checked commit is what deploys, so the later push goes out in the next run, not unchecked in this one.
