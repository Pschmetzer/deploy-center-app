<!-- https://deploycenter.app/compare/ways-to-deploy-on-demand/ · 2026-12-30 · made by scripts/build-docs.py -->

# Deploy on demand: hook, CLI, Actions or Deploy Center

Once push builds are off you need a way to ship. A deploy hook is the smallest, the host's own button or CLI needs nothing extra, GitHub Actions adds triggers like a label, and Deploy Center adds a list of what waits, CI and window checks, and rollback.

## The four ways

|  | Deploy hook | Host button or CLI | GitHub Actions | Deploy Center |
| --- | --- | --- | --- | --- |
| Setup | Create a hook, call its URL | Nothing extra | A workflow file and secrets | Install the app or the CLI |
| Shows what waits | No | The host's own deploy list | Only what you build into it | Yes, per project, across hosts |
| CI gate | No | Your host's own CI setting, if it has one | You write it | `--when-green` |
| Deploy freeze | No | No | You write it | `window.json` |
| Rollback check | No | A manual rollback | You write it | `deploys verify` |
| Runs where | Anywhere that can call a URL | Your host's dashboard or your terminal | GitHub's runners | Your Mac, or the CLI on Linux and in CI |
| Secret to guard | The hook URL | Your host login or token | Repository secrets | Keys in the keychain or the environment |

## Deploy hook

A deploy hook is a URL that starts a build when you call it. It works on any host that has one, and needs no software. The URL is a secret: anyone who has it can start a build. It tells you nothing about what is waiting and has no checks of its own. See [deploy hooks for any host](https://deploycenter.app/guides/deploy-hooks/).

## The host's button or CLI

Render has Manual Deploy and Vercel has its CLI; each host has its own. This is the right choice for one or two projects on one host. With several projects on several hosts you visit several dashboards to find out what is behind.

## GitHub Actions

A workflow can call a hook when a pull request gets a label, or deploy once a day. It runs without your Mac and you can review it as code. You write the checks yourself, and scheduled workflows stop after 60 days without activity in the repository. See [Deploy to Vercel from GitHub Actions](https://deploycenter.app/guides/deploy-to-vercel-from-github-actions/).

## Deploy Center

Deploy Center lists the commits and pull requests waiting per project, deploys when you click or run a command with `--yes`, and offers the checks the other ways leave to you: [CI must be green](https://deploycenter.app/guides/deploy-only-when-ci-is-green/), a [deploy freeze](https://deploycenter.app/guides/deploy-freeze-friday/), an [automatic rollback](https://deploycenter.app/guides/automatic-rollback-after-deploy/). It is a Mac app and a bash CLI, so the app itself needs macOS 15 or later; the CLI also runs on Linux and in CI.

**You can mix them.** Deploy Center also calls deploy hooks for hosts that offer nothing else, and the CLI runs inside a GitHub Actions workflow.

## Questions

### Which is the smallest setup?

A deploy hook and curl. It has no checks and shows nothing about what waits.

### Can I use Deploy Center without a Mac?

The CLI is bash and runs on Linux, WSL and in CI. The app and the widgets need macOS.

### Is a deploy hook less safe?

It is the same as any secret URL: keep it out of the repository and logs, and rotate it if it leaks.

### Which should I pick for many projects?

A tool that lists what waits across all of them, since the cost of the other ways is looking at each project in turn.
