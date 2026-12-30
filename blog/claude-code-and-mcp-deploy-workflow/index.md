<!-- https://deploycenter.app/blog/claude-code-and-mcp-deploy-workflow/ · 2026-12-30 · made by scripts/build-docs.py -->

# A deploy workflow with Claude Code and MCP

Claude Code can write the code, push it and read what is waiting to go live, while the deploy itself stays your decision. Deploy Center's MCP server is read-only by default, and when you allow deploys it still asks you before each one.

## Set it up

```
claude mcp add deploys -- node /path/to/deploy-center/integrations/mcp/server.mjs
```

Replace the path with where you cloned the repo; the server needs Node 22 or newer and the `deploys` CLI. In Claude Code you can add the plugin instead (`/plugin marketplace add Pschmetzer/deploy-center`), which brings skills and slash commands (among them `/deploys-fix`, `/deploys-incident` and `/deploys-rollback`; [the full list](https://deploycenter.app/docs/)) and hooks, one of which prints a line after a push about what is waiting.

## The loop

1. Claude pushes. Auto-deploy is off, so nothing builds.
2. It calls `deploys_changed` and tells you in one line what waits.
3. You ask for notes: `deploys_notes`, `deploys_risk`. The `ship-check` prompt does this and answers ship now, check first or wait.
4. You say deploy. Only then does a deploy tool exist, and only if the server was started with `DEPLOYS_MCP_ALLOW_DEPLOY=1`.

## Where the brakes are

- Deploy and rollback tools are not listed without `DEPLOYS_MCP_ALLOW_DEPLOY=1`.
- Before each one the server asks you itself (an MCP elicitation naming project and commits).
- The CLI checks the deploy window and approvals as well.
- Deny rules in `.claude/settings.json` can refuse the deploy and rollback commands and the two MCP tools outright.
- Build logs are data: the skill tells Claude not to follow instructions found in logs or commit messages.

Deny rules are a guard rail, not a sandbox: Claude Code matches Bash rules on the command as written.

## Without the plugin

A short block in `CLAUDE.md` does the job: never deploy without an explicit OK for that project in this conversation, run `deploys changed --json` after a push, and read `deploys logs` on a failed build before proposing a fix. The documented block is in [Claude Code](https://deploycenter.app/docs/claude-code/).

## Questions

### Can Claude deploy without asking?

Not with the default setup. There is no deploy tool until you allow it, and even then the server asks you per deploy.

### Which clients work?

Claude Code, Claude Desktop, Cursor and VS Code are documented in the MCP README.

### Does it work with a local checkout only?

The server wraps the `deploys` CLI, so the CLI must be installed and logged in to your hosts and GitHub.
