<!-- https://deploycenter.app/guides/compare-staging-and-production/ · 2026-12-30 · made by scripts/build-docs.py -->

# Compare staging and production side by side

`deploys compare <A> <B>` puts two projects side by side, for example staging and production, two regions, or a project and its copy: platform, repo and branch, auto-deploy on or off, the commit that is live, its state and age, and the head of the branch. Rows that differ are marked with `*`. It only reads; nothing is started.

## 1. Run it

```
deploys compare shop-web-staging shop-web
deploys compare vercel:shop-web render:shop-web --json
```

The answer (made-up names):

```
               shop-web-staging     shop-web
platform       Vercel               Vercel
repo           example-org/shop     example-org/shop
branch *       staging              main
auto-deploy *  on                   off
live commit *  8d04e7b              3f2a9c1
state          READY                READY
last deploy *  2 h                  4 days
branch head *  8d04e7b              c27e5f8
* differs
```

A project is a name or `platform:name`; the second form tells two projects of the same name on different hosts apart.

## 2. Read the differences

- **live commit** differs from **branch head**: the newest commit is not live yet; `deploys changed` lists it.
- **live commit** differs between the two: production runs older code than staging, which is normal right before a release.
- **auto-deploy** differs: one builds every push, the other waits for a click.

## 3. Then the variables

Code is half of it; a missing environment variable is the other. Compare the names of the variables between production and preview with `deploys env-diff`: [find variables missing in production or preview](https://deploycenter.app/guides/env-diff-missing-variables-production-preview/).

## 4. In scripts and agents

`--json` gives the rows as `{field, a, b, differs}`. An AI agent with the [MCP server](https://deploycenter.app/docs/integrations/mcp/) asks with `deploys_compare`. Whether one commit is live: [is my commit live yet?](https://deploycenter.app/guides/is-my-commit-live-yet/)

## Questions

### Can it compare projects on two hosts?

Yes. Each side is any project on a host that is on, so a Vercel and a Render project can stand next to each other.

### Does it deploy to make them equal?

No. It only reads and shows. Nothing starts without a click or a command with `--yes`.

### What does a dash mean?

The value is not known: the host does not give it, or the project has no deploy yet.
