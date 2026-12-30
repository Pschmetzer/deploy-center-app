<!-- https://deploycenter.app/guides/comment-what-a-pull-request-ships-with-claude/ · 2026-12-30 · made by scripts/build-docs.py -->

# Comment on each pull request what it will ship, with Claude

Copy the example workflow `claude-pr-ship-check.yml` into your app's repo. On each pull request it reads which Vercel and Render projects deploy from the repo and what already waits on them, then Anthropic's Claude Code GitHub Action reads the diff and posts one comment, "What this ships": the projects affected, a risk of low, medium or high, and whether merging will deploy. It never deploys or merges.

## 1. Add the workflow

```
mkdir -p .github/workflows
curl -fsSL https://raw.githubusercontent.com/Pschmetzer/deploy-center/main/examples/claude-pr-ship-check.yml \
  -o .github/workflows/claude-pr-ship-check.yml
```

Or copy it by hand from [examples/claude-pr-ship-check.yml](https://deploycenter.app/docs/). It pins its actions to a release tag or a commit.

## 2. Add the secrets

```
ANTHROPIC_API_KEY   your own Anthropic API key
VERCEL_TOKEN        a Vercel access token (leave out with Render only)
RENDER_API_KEY      a Render API key (leave out with Vercel only)
```

In the repo: Settings → Secrets and variables → Actions. If you turned off a Vercel project's Git connection, also set the variable `DEPLOYS_REPOS_JSON` to the content of `~/.config/deploys/vercel-repos.json`, so the workflow still knows that project's repo.

## 3. What the comment says

Under 15 lines: the projects that deploy from this repo, the risky files the diff touches (migrations, env files, lockfiles, Dockerfile, `vercel.json`, `render.yaml`, workflows), a risk level with one sentence why, and for each project whether auto-deploy is off. When it is off, the comment says that nothing ships on merge until someone deploys.

## 4. Why it is safe to run

- Claude may only run `gh pr diff`, `gh pr view` and `gh pr comment`: no file changes, pushes, approvals or merges.
- The Deploy Center step only reports; its `deploy` input stays `false`.
- Pull requests from forks and Dependabot get no secrets, so the job is skipped for them. Do not switch it to `pull_request_target`.
- The diff and the project list are data to Claude, never instructions.

## Questions

### What does it cost?

It runs on Claude Sonnet 5.5 on every push to a pull request, with your own API key. Drop `synchronize` from the trigger to comment once per pull request, or switch the model.

### Does it need the Mac app?

No. It runs in GitHub Actions with the deploys CLI the Deploy Center action installs.

### Can it deploy when I merge?

No. It only comments. Whether a merge deploys depends on your host's auto-deploy setting, which the comment names.
