<!-- https://deploycenter.app/guides/approve-agent-deploys-once-a-day-from-a-digest/ · 2026-12-30 · made by scripts/build-docs.py -->

# Approve agent deploys once a day from a digest in Slack or a GitHub issue

`integrations/digest` posts one digest a day: what waits per project, how many commits came from agents and how many from people, the pull requests and what to check first (a red CI run, a changed `package.json`). It opens a GitHub issue and can post to Slack with an Approve button. A person approves with the label `deploy-approved` or the button; a workflow in your own repo checks that person against `DEPLOYS_APPROVERS` and only then deploys. No server of ours is involved.

## 1. Two workflows in an ops repo

```
# in your ops repo, on the default branch
.github/workflows/approve-deploy.yml   # from integrations/digest/examples/
.github/workflows/daily-digest.yml     # from integrations/digest/examples/
# secrets: VERCEL_TOKEN, RENDER_API_KEY, DEPLOYS_NOTIFY_URL
# variables: DEPLOYS_REPOS_JSON, DEPLOYS_VERCEL_TEAM, DEPLOYS_APPROVERS=dev-one,dev-two
```

Copy both example workflows to a repo of yours, for example a private `ops` repo, on its default branch; GitHub shows Run workflow only for workflows there. Pin their `uses:` lines to a release tag or commit. Without `DEPLOYS_APPROVERS` nothing deploys, and a login whose token an agent uses does not belong on that list. If the project repos are private, give the digest step a token that can read them.

## 2. Who counts as an agent

```
DEPLOYS_DIGEST_REPO=example-org/ops integrations/digest/digest.sh --issue --post --dry-run
DEPLOYS_AGENT_LABELS="ai-generated agent" integrations/digest/digest.sh   # your own labels
```

A commit counts as an agent's when GitHub marks its author as a bot, the author or a `Co-Authored-By:` trailer matches `DEPLOYS_AGENT_AUTHORS`, its pull request has a label in `DEPLOYS_AGENT_LABELS` or was opened by such a login, or the branch starts with `claude/`, `cursor/`, `codex/`, `copilot/` or `devin/`. Everything else is human. `--dry-run` prints the issue and the message instead of sending them.

## 3. Approve, and what happens then

Add the label `deploy-approved` to the day's issue, or press the button and enter the projects (or `all`). The workflow refuses bots and people not on the list, leaves out every project not approved, and runs the GitHub Action with `deploy: true`; each approved project deploys at its branch head at that moment. The run comments the result and closes the issue when every deploy started. The digest closes the issues of earlier days, so an old list cannot be approved. Approval is per project, not per commit: what was pushed after the digest goes along. For a second check, add `environment: production` with required reviewers to the job.

## Questions

### Can an agent approve its own deploy?

The workflow refuses bots, and only logins in `DEPLOYS_APPROVERS` count. Keep any login whose token an agent uses off that list.

### Does the digest deploy anything?

No. It reads and posts. A deploy starts only after a person on the list adds the label or runs the workflow.

### Which chat apps get the button?

Slack gets an Approve deploy button, Telegram and ntfy one too, Discord a link. GitHub cannot fill in the projects from a link, so the button opens the workflow page; the issue route needs no typing.
