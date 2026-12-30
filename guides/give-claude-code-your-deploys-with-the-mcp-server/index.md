<!-- https://deploycenter.app/guides/give-claude-code-your-deploys-with-the-mcp-server/ · 2026-12-30 · made by scripts/build-docs.py -->

# Give Claude Code your deploys through the MCP server

Run `claude mcp add deploys -- deploys mcp`. Claude Code can then ask what waits to go live and read build logs. It is read-only: the deploy and rollback tools only exist when you start the server with `DEPLOYS_MCP_ALLOW_DEPLOY=1`, and even then the server asks you before each start.

You need Node 22 or newer and the `deploys` command, which comes with Deploy Center.

## 1. Add the server

```
claude mcp add deploys -- deploys mcp
claude mcp list
```

Add `--scope user` to have it in every project. Then ask Claude Code what is waiting to go live. Nothing is started by asking.

## 2. Allow deploys, if you want to

```
claude mcp add deploys -e DEPLOYS_MCP_ALLOW_DEPLOY=1 -- deploys mcp
```

Before each deploy or rollback the server puts a question in your client that names the project and what would go live. No tick, nothing starts. A client that cannot ask is refused. One server process starts at most 3 deploys and rollbacks unless you change the limit.

## 3. Narrow it with a rule file

```
deploys mcp-policy
deploys mcp-policy set writes preview
deploys mcp-policy set projects web,vercel:api
```

The file holds for every client. It can only narrow what the client's environment allows: `writes` is `off`, `preview` or `on`; `projects`, `max-deploys` and `max-per-hour` limit which and how many.

**Trade-offs.** An agent that may deploy spends build money when you say yes. Commit messages and build logs are written by others: the server marks them as data, but read the question before you tick it.

## Undo it

```
claude mcp remove deploys
```

To keep the server but stop it from starting anything, run `deploys mcp-policy set writes off`.

## Questions

### Can the agent deploy without asking me?

Not by default. The server asks you itself before each deploy or rollback. Only if you set `DEPLOYS_MCP_CONFIRM=client` is your client's tool approval the only yes.

### Does the server turn auto-deploy back on?

No. Nothing in it turns auto-deploy on.

### Does it work with other agents?

Yes. It is a standard MCP server over stdio; Cursor, Codex, Gemini CLI and VS Code take the same command.
