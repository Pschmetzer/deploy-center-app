<!-- https://deploycenter.app/guides/github-repo-security-workflows-and-branch-protection/ · 2026-12-30 · made by scripts/build-docs.py -->

# Secure your GitHub repos: risky workflows and unprotected branches

Two read-only commands. `deploys actions-audit` reads the GitHub Actions workflows of each of your projects' repos and flags `permissions: write-all`, `pull_request_target` running pull request code, and event text put straight into a `run:` script. `deploys branch-protection` says whether the default branch, the one production deploys from, is protected. Neither changes anything on GitHub.

## 1. Run them

```
deploys actions-audit
deploys branch-protection
deploys actions-audit --repo acme/shop
deploys branch-protection --json
deploys repo-hygiene
deploys scan-alerts
deploys repo-check               # all seven repo checks in one run
```

Without `--repo` they check the GitHub repo of every project. With a problem, or an unprotected branch, they exit 1, so they fit a script; `--exit-zero` keeps 0.

## 2. Risky workflows

`deploys actions-audit` reads up to 30 files in `.github/workflows` per repo with `gh` and searches them line by line (made-up repos):

```
GitHub Actions workflows, most problems first: 2 problems, 3 warnings
  acme/shop  4 workflows, 2 problems, 2 warnings
    label.yml
      PROBLEM  pull_request_target checks out the pull request code: it runs with the repo secrets
      PROBLEM  untrusted ${{github.event.pull_request.title}} in a run: script (pass it through env:)
      warning  no permissions: block: the token gets the repo default (often write)
    deploy.yml
      warning  some-org/setup-tool@v2 is not pinned to a commit
  acme/docs  1 workflows, 0 problems, 1 warnings
```

- **write-all**: the workflow's token may write to everything in the repo. Ask for the permissions a job needs instead.
- **pull_request_target with a checkout of the pull request**, the "pwn request": code from a stranger's pull request runs with the repo's secrets.
- **Event text in a `run:` script**: an issue or pull request title, a branch name or a commit message is written by whoever opened it, and inside a script it can run shell commands. Pass it through `env:` and quote the variable.
- Warnings: a file with no `permissions:` (the token gets the repo default, often write), and third-party actions not pinned to a commit SHA. `actions/*` and `github/*` are left out.

The findings of a file are kept while its content is unchanged, so a second run is quick.

## 3. Unprotected branches

`deploys branch-protection` reads the classic branch protection and the rulesets that apply to the default branch:

```
Default branches of the repos, unprotected first:
  acme/docs  main  UNPROTECTED  (docs-site)
    https://github.com/acme/docs/settings/branches
  acme/api  main  protected  (api)
    note  no status check required
  acme/shop  main  protected: pull request and checks required  (shop-web)
```

**Unprotected** means anyone who can push can force-push or delete the branch production deploys from. A protected branch without a required pull request or status check is a note. Where only an admin may read the classic settings, the answer is "unknown", not a guess. On a free plan, private repos cannot protect branches.

Fix it on GitHub with a branch rule or a ruleset: require a pull request and the checks that must pass, block force pushes and deletion. A required check pairs well with [deploying only when CI is green](https://deploycenter.app/guides/deploy-only-when-ci-is-green/).

`deploys repo-hygiene` adds the files every repo should have: a README, CODEOWNERS (who reviews what), a Dependabot or Renovate config (dependencies that update themselves) and a .gitignore, and for public repos a LICENSE (without one nobody may use the code) and a SECURITY.md (where to report a hole). Archived repos are skipped; the repos missing most come first.

`deploys scan-alerts` lists the open secret-scanning and code-scanning alerts of each repo. For a leaked secret it keeps only the type, the date, whether GitHub still sees it as valid, and the link: the secret itself never reaches your terminal or a log. A leaked secret is a problem until it is rotated at its issuer, not only removed from the code, because the old value stays in the Git history. Code alerts come with rule, severity and file; critical and high ones make the command exit 1.

`deploys repo-check` runs all of these side by side with `deploys vulns`, `runtimes` and `bot-prs`, one line per check; `--markdown` gives a list to paste into an issue.

## 4. In the Mac app and for agents

In the Mac app, Settings → Repos & Vulnerabilities has a card for each, "GitHub Actions workflows", "Branch protection", "Repo hygiene" and "Scanning alerts", with a Check button and a link to the repo. The command palette has "Check the repos and copy the result (Markdown)". An AI agent with the [MCP server](https://deploycenter.app/docs/integrations/mcp/) asks with `deploys_repo_check`, `deploys_actions_audit`, `deploys_branch_protection`, `deploys_repo_hygiene` and `deploys_scan_alerts`.

## Questions

### Do these commands change my workflows or settings?

No. Both only read with `gh` and print. A fix is yours to make and review.

### What do they need?

The GitHub command line `gh`, logged in with access to the repos.

### Does actions-audit find everything?

No. It looks for a few well-known patterns line by line; it is not a full security review. A clean result means none of those patterns, not a safe workflow.

### Why is a branch "unknown"?

GitHub shows the classic protection settings only to admins of the repo. Rulesets can be read without admin rights, so they always count.
