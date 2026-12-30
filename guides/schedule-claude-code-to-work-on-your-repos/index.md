<!-- https://deploycenter.app/guides/schedule-claude-code-to-work-on-your-repos/ · 2026-12-30 · made by scripts/build-docs.py -->

# Schedule Claude Code to work on your repos overnight

A task is one repo, one or more prompt blocks and a schedule. When it is due, Deploy Center sends it to a Claude Code routine of yours in the cloud; the routine works in that repo and opens a few pull requests. Nothing goes out until you turn the schedule on, and Deploy Center never deploys, merges or force-pushes for a task.

## 1. Make a routine, once per account

At claude.ai/code: Routines → New. Attach every repo a task should work in, pick Sonnet and a cloud environment that reaches your package registries, and paste the prompt that `deploys tasks prompt` prints. Then add an API trigger and generate its token.

```
deploys tasks routine trig_XXXXXXXX --label "Work"
pbpaste | deploys tasks set-token --routine trig_XXXXXXXX   # the token, read from stdin
```

The token goes into the keychain and to curl on stdin, never onto a command line. In the Mac app all of this is in Settings → Claude → Scheduled Tasks.

## 2. Add a task

A block is a prompt with a name: four come with it (ideas and improvements, fix bugs, fix UI/UX, tests and docs), and `deploys tasks templates` has more, such as dependency updates, flaky tests or accessibility. A preset is a few templates with a time and a model.

```
deploys tasks add example-org/shop-web --preset maintenance --at 04:00
deploys tasks add example-org/shop-api --blocks bugs --every daily --at 02:00
deploys tasks run shop-web --dry-run        # what would go out; sends nothing
```

## 3. Turn it on

A task is off until you enable it, and nothing is sent until the schedule is on.

```
deploys tasks enable shop-web
deploys tasks schedule on                  # every 10 minutes: send what is due
deploys tasks                              # the tasks and how the last send went
```

Each slot goes out once. A Mac that slept sends it when it wakes, up to 6 hours late on the same day; after that the slot is skipped. Every send carries fixed rules: work only in that repo, read the open pull requests first, never deploy, never force-push, no secrets.

## 4. Review what came back

Each send is a line in the journal with the link to its cloud session. The routine's pull requests are yours to review. [Pull request upkeep](https://deploycenter.app/docs/prs/) (`deploys prs`) can merge them, but only if you turned that on; a deploy still needs your click.

## Questions

### Can it deploy or merge by itself?

No. A task only opens pull requests. Deploy Center never deploys, merges or force-pushes for one.

### What if I use several Claude accounts?

Each account gets its own routine and token. A task goes to the routine of the account signed in now, or to the one it names with `--account`.

### Is there a limit on sends?

None by default. You can set one per day for all tasks, or one per task, in `tasks.json`.

### Where are my prompts kept?

Only on this Mac, in `~/.config/deploys/tasks.json`. `deploys tasks export` shares a task without its account, routine or token.
