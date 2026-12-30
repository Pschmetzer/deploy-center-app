<!-- https://deploycenter.app/guides/is-my-commit-live-yet/ · 2026-12-30 · made by scripts/build-docs.py -->

# Is my commit live yet? Check every project at once

`deploys is-live '#42'` says, for every project whose repo holds the change, whether the live deploy already contains it and since when. It takes a commit or a pull request number, and exits with `1` while a project still waits for it.

## 1. Ask for a commit or a pull request

```
deploys is-live 3f9c2a1                 # a commit, 7 to 40 characters
deploys is-live '#42'                   # the merge commit of pull request 42
deploys is-live '#42' --repo acme/shop  # projects in more than one repo
deploys is-live 3f9c2a1 --project shop-web
```

Put `#42` in quotes: the shell reads an unquoted `#` as the start of a comment. The answer looks like this (made-up projects):

```
#42, commit 3f9c2a1:
  shop-web (vercel)  LIVE since 2026-12-12 14:03 UTC
  shop-api (render)  not live yet — waits: deploys deploy render:shop-api
```

## 2. How it knows

For each project whose repo holds the commit, it asks GitHub to compare the commit with the commit that is live on the host. When the live one contains it, the project is **LIVE**, and the deploy journal on your Mac names the first deploy after the commit ("since"). When it does not, the project **waits**, and the answer names the command that would take it live. You run that yourself; `is-live` starts nothing.

A pull request that is not merged yet has nothing live, and says so. GitHub answers are kept for five minutes, so asking again is cheap.

## 3. Use the exit code

The exit code is `0` when every project that holds the change has it live, and `1` while one waits. That fits a release note, a script or a chat bot:

```
deploys is-live '#42' && echo "#42 is live everywhere"
deploys is-live '#42' --json            # for a script
deploys is-live '#42' --exit-zero       # always 0, read the answer instead
```

## 4. In the Mac app and for agents

In the Mac app, type the commit or `#42` into the command palette (⌘K) and choose "Is … live yet?". An AI agent with the [MCP server](https://deploycenter.app/docs/integrations/mcp/) asks with `deploys_is_live`. For the whole way of a pull request, opened, merged and live with the waits between, use `deploys pr-lead '#42'`.

## Questions

### Does deploys is-live start a deploy?

No. It compares commits on GitHub and reads the journal. Nothing starts a build, a deploy or a rollback without a click or a command with `--yes`.

### What does it need?

The GitHub command line `gh`, logged in, and projects whose repo is on GitHub. Hosts that report the live commit work: Vercel, Render and the others Deploy Center lists with a commit.

### Why does a project say unknown?

The host reported no live commit, or GitHub did not answer. It is not counted as live.

### Why is there no "since"?

The deploy that took it live did not go through Deploy Center, so the journal does not know when it happened.
