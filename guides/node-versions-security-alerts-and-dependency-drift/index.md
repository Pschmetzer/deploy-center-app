<!-- https://deploycenter.app/guides/node-versions-security-alerts-and-dependency-drift/ · 2026-12-30 · made by scripts/build-docs.py -->

# Node versions, security alerts and dependency drift, across repos

Three read-only commands look at the dependencies of all your projects' repos at once. `deploys runtimes` shows the Node.js or Python version each repo pins and when its support ends. `deploys vulns` lists the open Dependabot security alerts, worst first. `deploys deps-drift` shows the npm packages your repos use at different major versions. None of them changes anything.

## 1. Run them

```
deploys runtimes                 # Node and Python versions and their end of support
deploys vulns --min high         # open Dependabot alerts, high and critical
deploys deps-drift               # npm packages on different major versions
deploys deps-drift --package react
```

The answers look like this (made-up repos and alerts):

```
Runtimes, ended first:
  vercel:shop-web  Node 18 (.nvmrc: 18)  SUPPORT ENDED 2025-04-30, 227 days ago
  render:shop-api  Node 22 (package.json: >=22)  until 2027-04-30
  netlify:docs-web  no version pinned in acme/docs
```

```
Open security alerts, worst first:
  acme/shop  1 high, 2 medium, oldest 34 days
    projects: vercel:shop-web, render:shop-api
    high  undici → 6.21.1  Unbounded memory use on large responses
    medium  cookie → 0.7.0  Out-of-bounds characters in cookie name
Merge the Dependabot pull requests or update the packages; nothing was changed here.
```

```
Packages on more than one major version, the widest spread first:
  react  newest 19
    19  acme/shop  (^19.0.0)
    18  acme/docs, acme/admin  (^18.2.0, 18.3.1)
```

## 2. Where the answers come from

- **Runtimes**: the first of `.nvmrc`, `.node-version`, `engines.node` in `package.json`, `.tool-versions`, `.python-version` and `runtime.txt` on the default branch, checked against the end-of-support dates of Node.js and Python. Kept for a day; `--refresh` asks again. Within `--warn` days (90) is a warning.
- **Security alerts**: the repo's open Dependabot alerts: how many of each severity, the packages, the fix version where there is one, and since when the oldest is open. A repo with Dependabot alerts off is named as not readable.
- **Drift**: `package.json` on each default branch, a version range reduced to its major (`^18.2.0` is 18; 0.x keeps its minor). Shown: each package two or more repos use on more than one major.

## 3. What to do

An ended runtime gets no security fixes: move the repo to a supported version, and set the same version in the host's settings where it has one. Open alerts usually have a Dependabot pull request waiting; merge it, or update the package. `deploys bot-prs` lists the open Dependabot and Renovate pull requests of every repo with their age and whether their checks are green, failing or pending: the green ones are the cheap wins (`--stale 14` flags those open longer than 14 days; 30 by default). Drift is not wrong in itself, but a library on three majors across repos means three upgrade paths: move the oldest first. Each change goes live with a deploy you start yourself; [check before you deploy](https://deploycenter.app/guides/check-before-you-deploy/) shows what would go out.

## 4. In the Mac app and for agents

The Mac app has the cards "Runtimes" and "Security alerts" in Settings → Repos & Vulnerabilities and "Bot pull requests" in Settings → Pull Requests, and the command palette has "Copy the dependency drift (Markdown)". An AI agent with the [MCP server](https://deploycenter.app/docs/integrations/mcp/) asks with `deploys_runtimes`, `deploys_vulns`, `deploys_deps_drift` and `deploys_bot_prs`.

## Questions

### Do these commands upgrade or dismiss anything?

No. They read files and alerts on GitHub and print. Nothing is upgraded, no alert is dismissed, and nothing starts a build, a deploy or a rollback without a click or a command with `--yes`.

### What do they need?

The GitHub command line `gh`, logged in with access to the repos. Security alerts need Dependabot alerts turned on for the repo.

### A repo pins no version. Is that a problem?

Then the host picks one, and it can change under you. Pin it with `.nvmrc` or `engines.node`.

### Which package managers does deps-drift read?

npm's `package.json`, which pnpm and Yarn use too. `workspace:`, `file:`, git and `latest` versions are left out.
