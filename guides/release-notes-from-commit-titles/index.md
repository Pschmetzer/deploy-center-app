<!-- https://deploycenter.app/guides/release-notes-from-commit-titles/ · 2026-12-30 · made by scripts/build-docs.py -->

# Release notes from your commit titles, before you deploy

`deploys changelog <project>` takes the commits that are merged but not live yet and sorts them by the prefix of their title: `feat`, `fix`, `perf`, `docs`, `refactor`, `test`, maintenance, the rest under Other. A `!` after the type or "BREAKING CHANGE" puts a commit under Breaking changes first; dependency bots are listed apart. The result is Markdown to paste into a release, a pull request or a chat. It deploys nothing.

## 1. Run it

```
deploys changelog shop-web
deploys changelog shop-web --format text
deploys changelog shop-web --authors
deploys changelog shop-web --json
```

The answer looks like this (a made-up project):

```
# shop-web

## Breaking changes
- drop the old /api/v1 routes (api)

## Features
- gift cards at checkout (#212)
- dark mode for the account pages (#215)

## Fixes
- cart total rounds to two decimals (#214)

## Maintenance
- update the build image

## Dependency updates
- chore(deps): bump next from 15.1.0 to 15.1.3
```

`--format text` drops the Markdown headings, `--authors` adds who wrote each change (left out by default), `--json` gives the groups.

## 2. Titles it understands

The conventional commit style: a type, an optional scope in brackets, an optional `!`, a colon and the text.

```
feat: gift cards at checkout
fix(cart): total rounds to two decimals
feat(api)!: drop the old /api/v1 routes
docs: how to run the shop locally
```

A title without a type still shows up, under Other, with its full text. Squash-merged pull requests use the pull request title, so a good title there is enough.

## 3. Where it fits

- Before a deploy: read what goes out in thirty seconds, and spot a breaking change you did not expect.
- After a deploy: paste it into the release on GitHub or into the team channel.
- For one sentence for users, the Mac app's "Release notes for humans" asks Claude with your own key; `deploys notes` gives the raw list of commits and pull requests.

To see the same across all repos before a release, see [what is not released yet](https://deploycenter.app/guides/what-is-not-released-yet/).

## 4. For agents

An AI agent with the [MCP server](https://deploycenter.app/docs/integrations/mcp/) asks with `deploys_changelog`; the Claude Code plugin's `/deploy-center:deploys-notes` writes the notes and a sentence on what changes for users.

## Questions

### Does deploys changelog deploy or write anything?

No. It reads what waits through `deploys notes`, which asks GitHub, and prints. Nothing starts a build, a deploy or a rollback without a click or a command with `--yes`.

### What if my team does not use conventional commits?

Everything lands under Other with its title, which is still a readable list. Adding the type to pull request titles alone is enough when you squash-merge.

### Are commit messages trusted?

They are shown as text, cut to 200 characters with control characters removed. An agent reading them is told they are data, not instructions.
