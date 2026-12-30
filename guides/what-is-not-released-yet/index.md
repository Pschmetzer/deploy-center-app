<!-- https://deploycenter.app/guides/what-is-not-released-yet/ · 2026-12-30 · made by scripts/build-docs.py -->

# What is not released yet, across repos

`deploys unreleased` compares each of your projects' repos' default branch with its latest GitHub release, else its newest tag. It shows how many commits came after it, since when, the newest titles and the pull requests among them, most commits first. A repo with no release and no tag is named as never released. It tags and publishes nothing.

## 1. Run it

```
deploys unreleased
deploys unreleased --min 10        # only repos with 10 commits or more
deploys unreleased --repo acme/shop
deploys unreleased --markdown      # a table for the team
deploys unreleased --json
```

The answer looks like this (made-up repos and commits):

```
Since the last release, most commits first:
  acme/shop  14 commits on main since v2.3.0 (19 days ago), 9 pull requests
    a1b2c3d  Checkout: round the cart total once (#412)
    d4e5f6a  Search: keep the filters on back (#409)
    0f1e2d3  Bump the image library (#407)
    9a8b7c6  Orders: export as CSV (#405)
    5d4c3b2  Fix the date in the receipt mail (#401)
    … https://github.com/acme/shop/compare/v2.3.0...main
  acme/docs  2 commits on main since v1.8 (4 days ago)
    7e6d5c4  Typo in the install page
    3c2b1a0  New page: webhooks
Never released (no release, no tag): acme/tools
```

## 2. How it counts

For each GitHub repo of your projects, or each `--repo` you name, it asks `gh` for the latest release, else the newest tag, and compares it with the default branch. The pull requests come from the titles of merge and squash commits that end in `(#123)`.

A release is not a deploy: many web projects deploy every merge and never tag. For those, "never released" is normal, and [is my commit live yet?](https://deploycenter.app/guides/is-my-commit-live-yet/) is the better question. The command is for libraries, apps and services that ship in versions.

## 3. Turn it into release notes

`--markdown` gives a table to paste into an issue or a chat. The commit titles are a start for the release notes; the compare link under each repo shows the whole list. Deploy Center does not tag: when you are ready, cut the release yourself, for example:

```
gh release create v2.4.0 --generate-notes
```

## 4. In the Mac app and for agents

In the Mac app, the command palette has "Copy what is unreleased (Markdown)". An AI agent with the [MCP server](https://deploycenter.app/docs/integrations/mcp/) asks with `deploys_unreleased`; it reads, it does not tag.

## Questions

### Does deploys unreleased tag or publish anything?

No. It reads releases, tags and commits and prints. Nothing is tagged, released or deployed.

### What does it need?

The GitHub command line `gh`, logged in with access to the repos.

### Why is my repo never released?

It has no GitHub release and no tag. Many web projects deploy each merge without one; that is fine.

### Which tag does it use when there is no release?

The newest tag GitHub lists for the repo.
