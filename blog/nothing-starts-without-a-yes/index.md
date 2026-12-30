<!-- https://deploycenter.app/blog/nothing-starts-without-a-yes/ · 2026-12-30 · made by scripts/build-docs.py -->

# Nothing starts without a yes

Deploy Center exists so that a push no longer starts a build. That only works if Deploy Center itself never starts one on its own. Every deploy, rollback and cancel waits for a person: a click, a command with `--yes`, Face ID, or a schedule you set up.

## Why this is the rule

The whole point of turning auto-deploy off is that a push no longer starts a build. A tool that then starts builds on its own judgment would bring the bill and the surprise back. So every action that costs money or changes what is live needs a yes from a person: a click, a command with `--yes`, Face ID on the phone, or a schedule you set up yourself.

## In the terminal: the list first

```
deploys deploy-changed              # the list: what would go live, and why
deploys deploy-changed --yes        # now it starts
deploys rollback shop-web --dry-run # what a rollback would go back to
deploys rollback shop-web           # asks [y/N] first
```

`deploy-changed` without `--yes` shows what would go and starts nothing. A plain `deploys deploy shop-web` or `deploys rollback shop-web` names one project and asks [y/N] in a terminal; `--dry-run` shows a rollback's target first. Without a terminal, as in a script, nothing starts unless the command says `--yes`.

## Schedules are a yes you give once

```
deploys schedule daily 09:00 --when-green   # you chose this, once
deploys prepare on 08:30                    # checks and saves the list; starts nothing
deploys speed set deploy off                # the speed mode merges, you deploy
```

A daily deploy runs `deploy-changed --yes` because you set it up, and it is off until you do. `prepare` checks CI and the deploy window in the morning and saves what would go live, but starts nothing unless `--yes` is stored in the entry. The pull request upkeep and its speed mode are off by default; the speed mode deploys after a round only if you turn that on with its own switch.

## Agents and the phone

Claude, through the [MCP server](https://deploycenter.app/docs/integrations/mcp/), reads everything but deploys, rolls back or cancels only when `DEPLOYS_MCP_ALLOW_DEPLOY=1` is set, and then the server itself asks you before each one, with a "Yes, do it" box naming the project, even when the agent's tool calls are auto-approved. [Autofix](https://deploycenter.app/docs/autofix/) opens a pull request with a fix and never merges it. If that PR is merged and the build is still red, Deploy Center deploys exactly that commit itself. On the iPhone, a deploy, a rollback or a cancel waits for Face ID.

## What it is not

It is not a cap or a gate on your own decisions: once you say yes, it goes, also many projects at once. And it is no protection against other tools. A Vercel deploy hook, a GitHub workflow or a teammate's dashboard click still builds; `deploys triggers` lists the hooks and workflows it can see.

## Questions

### Does deploys rollback ask before it starts?

Yes. In a terminal it asks [y/N]; without a terminal (a script, cron, CI) it stops unless you pass `--yes`. Run it with `--dry-run` first to see the deploy it would go back to.

### Can Claude deploy without me?

Only if you set `DEPLOYS_MCP_ALLOW_DEPLOY=1`, and then the server itself asks you before each deploy or rollback; an agent cannot answer for you.

### Is a daily schedule an exception?

No. It is the yes you gave once when you set it up. `deploys schedule daily` is off until you turn it on, and `schedule skip-next` skips one run.
