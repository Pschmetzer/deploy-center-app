<!-- https://deploycenter.app/guides/keep-an-eye-on-claude-code-sessions/ · 2026-12-30 · made by scripts/build-docs.py -->

# Keep an eye on many Claude Code sessions at once

Twenty or thirty Claude Code sessions at once are fine; the hard part is knowing which one needs you. Three commands of Deploy Center tell you, and none of them closes a session on its own.

- `deploys sessions` reads GitHub for your cloud sessions: merged, open, waiting on a pull request, stuck or pushed without one
- `deploys control list` shows the sessions on this Mac that are stuck, wait for you after a turn or ask a permission question
- `deploys local-sessions` finds twins and idle ones

## 1. Cloud sessions

```
deploys sessions add example-org/shop   # watch the claude/ branches of a repo
deploys sessions                       # merged, open, waiting, stuck, pushed: the last 6 hours
deploys sessions --summary             # today: started, with a pull request, merged, live
```

A session counts as waiting when its pull request has been open for a few minutes, and as stuck when its branch did not change for a while; both times are settings (`deploys sessions set wait|idle`). The watched repos and settings are in `sessions.json`.

## 2. Sessions on this Mac

```
deploys control list                   # sessions on this Mac: stuck, waiting for you, asking (?)
deploys control watch --every 5        # the same list again every few seconds
deploys control alert --waiting-min 30 # one notification when a finished turn waits for you
```

A session that waits for your answer to a permission question is marked with `?`; Deploy Center never answers it for you. `deploys control send` leaves a message for a session's next step.

## 3. Twins and idle ones

```
deploys local-sessions                 # every session: idle time, CPU, RAM, twins, tasks started together
deploys local-sessions stop 4242       # what ending that session would do
deploys desktop-sessions today         # the desktop sessions that finished today, with their pull requests
```

Two sessions with the same title are most likely the same task started twice; many tasks started at the same moment on one repo could have been one session working them in turn. Ending one needs `--yes`, and its transcript stays.

## 4. In the app and for agents

The Mac app shows the desktop sessions that finished today in the "Done today" bar at the top of the main window. An AI agent with the [MCP server](https://deploycenter.app/docs/integrations/mcp/) reads them with `deploys_sessions`, `deploys_control_list` and `deploys_local_sessions`. More in the [session counter docs](https://deploycenter.app/docs/local-sessions/).

## Questions

### Does Deploy Center limit how many sessions I run?

No. It counts and names what needs you; how many sessions run is up to you.

### Does it answer permission questions for me?

Never. It marks them and can send one notification when a question has been open for a while (`--asking-min`).

### What does the cloud view need?

The GitHub CLI, signed in, and the repos added with `deploys sessions add`. It reads branches and pull requests only.
