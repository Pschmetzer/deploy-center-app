<!-- https://deploycenter.app/compare/deploy-center-vs-github-actions-gating/ · 2026-12-30 · made by scripts/build-docs.py -->

# Gating deploys: GitHub Actions or Deploy Center

A workflow is code you write and review, and it runs on GitHub's runners. Deploy Center ships the checks ready-made and runs on your Mac or as a CLI in CI. The gates are the same ideas, so the choice is who writes and keeps them.

## The gates side by side

|  | GitHub Actions workflow | Deploy Center |
| --- | --- | --- |
| CI must be green | You write it with `needs` or a check query | `--when-green`: green or no checks go, pending is waited for, red is skipped |
| Deploy freeze | You write it | `window.json`; `--force` with a reason is journaled |
| Cost brake | You write it | `deploys budget set 50` stops `deploy-changed --yes` over the budget |
| Risk | You write it | `deploys risk`: migrations, lockfiles, config, size |
| Rollback check | You write it | `deploys verify`: 5xx on all three tries rolls back |
| Shows what waits | Only what you build in | `deploys changed` across hosts |
| Runs where | GitHub's runners | Your Mac, or the CLI on Linux and in CI |
| Secrets | Repository secrets | Keychain or environment |

## They combine

The repository ships a GitHub Action, `integrations/action`, that runs `deploys changed` in a workflow. It deploys only when the workflow sets `deploy: true`, and it takes the gates as inputs: `when-green`, `max-cost`, `fail-on-risk` and `dry-run`. So a workflow can keep the trigger (a label, a schedule) and use Deploy Center's checks.

## What to watch in a workflow

- Scheduled workflows stop after 60 days without repository activity.
- With `deploy: true` the action refuses `pull_request_target`, `workflow_run` and `issue_comment` unless you allow it, since they run with secrets for events anyone can start.
- Pin the action to a tag or a full commit SHA, not to `main`.

## How to pick

One host, one pipeline you already review as code: a workflow. Several hosts and a Mac you work on: Deploy Center. Both: the action. See [Deploy on demand compared](https://deploycenter.app/compare/ways-to-deploy-on-demand/) for the other ways to start a deploy.

## Questions

### Does the action deploy by default?

No. `deploy` defaults to false. It reports until a workflow sets it.

### Can I try it without deploying?

Yes. `dry-run: true` writes the plan to the job summary and starts nothing.

### Does the app block on red CI?

No. In the app a red CI shows "CI is red" and Deploy starts anyway; use the CLI where the rule must hold.
