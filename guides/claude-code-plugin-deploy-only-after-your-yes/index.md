<!-- https://deploycenter.app/guides/claude-code-plugin-deploy-only-after-your-yes/ · 2026-12-30 · made by scripts/build-docs.py -->

# The Claude Code plugin: Claude says what waits, fixes failed builds and deploys only after your yes

The Deploy Center plugin for Claude Code teaches Claude how the `deploys` CLI fits into your work. After Claude pushes, one line says what waits to go live. On a failed build Claude reads the log and fixes the cause. Before Claude runs a deploy or a rollback, a hook makes Claude Code ask you, with the risk and the deploy window in the question. Nothing in it turns auto-deploy back on.

## 1. Install it

```
/plugin marketplace add Pschmetzer/deploy-center
/plugin install deploy-center@deploy-center
```

Type both lines in a Claude Code session; newer versions also take `/plugin install deploy-center --marketplace Pschmetzer/deploy-center` in one line. You need the `deploys` CLI, which comes with the Mac app; the plugin finds it inside the app, so no `PATH` entry is needed.

## 2. What Claude does with it

```
3 commits waiting on shop-web: deploy when ready (deploys changed)
/deploy-center:deploys-precheck shop-web    # ship now, check first or wait; never deploys
/deploy-center:deploys-diagnose shop-web    # the first error and its likely cause; changes nothing
/deploy-center:deploys-ship shop-web        # asks "Deploy shop-web now? (yes/no)", deploys only on yes
```

The first line is what you see after Claude pushes to a branch a project deploys from; a push to a feature branch says nothing. The commands carry the plugin's name, so type `/deploys` and pick from the menu; only you start them. Others show the weekly summary, the release notes, the site and repo checks, and a rollback that asks first. When Claude is about to run `deploys deploy`, `deploy-changed --yes`, `rollback` or another command that changes something, the hook answers ask: Claude Code shows its permission question, and the hook never allows or denies on its own.

## 3. Turn parts off

```
DEPLOYS_PUSH_REMINDER=off     # no line after a push
DEPLOYS_SESSION_HINT=off      # no line at session start (the option is off by default)
DEPLOYS_DEPLOY_GATE=off       # no extra question before a deploy
DEPLOYS_FAILURE_HINT=off      # no line after a failed deploy
```

Each part has a plugin option too (`/plugin` > Installed > deploy-center > Configure options): `push_reminder`, `session_hint`, `deploy_gate`, `failure_hint` and `session_control`, the last one off by default. The hooks only read, give up after a few seconds and stay silent when the CLI does not answer, so they never block a push. A deploy you start yourself in the terminal is not asked about: the hooks see only what Claude runs.

## Questions

### Can Claude deploy without asking me?

Not through the plugin's rules: the skill says never deploy without your OK, and the hook makes Claude Code ask before every deploy or rollback it sees.

### Does it need the MCP server?

No. The plugin works with the CLI alone; the MCP server is an optional, separate setup.

### Does the plugin turn auto-deploy back on?

No. It reads what waits and deploys only what you approve, by hand.
