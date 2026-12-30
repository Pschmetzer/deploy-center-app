<!-- https://deploycenter.app/guides/ask-claude-about-a-failed-build-or-release/ · 2026-12-30 · made by scripts/build-docs.py -->

# Ask Claude why a build failed, or whether a release is safe, with your own API key

`deploys ai` asks Claude about one project with your own Anthropic API key: `explain` reads the part of the build log around the first error and names the likely fix, `notes` writes release notes from the waiting commit titles, `ship` rates the risk of what waits, and `ask` takes your own question. The Mac app has the same in the Claude menu of the detail sheet and the build log. It is off until you save a key, and everything is masked before it is sent.

## 1. Save your key

```
pbpaste | deploys ai set-key          # the key into the keychain, read from stdin
deploys ai verify                     # the key works and the model is available
deploys ai status                     # key set (never the key) and from where, model, tokens this month
```

The key lives in the macOS keychain and is never printed or passed as an argument. `DEPLOYS_ANTHROPIC_API_KEY`, then `ANTHROPIC_API_KEY`, win over the keychain; `ai status` warns when such a variable hides the key you saved, since another account would pay. In the app: Settings > Claude > Ask Claude & Templates.

## 2. Ask

```
deploys ai explain shop-api           # why the newest build failed, and the likely fix
deploys ai notes shop-web --lang de   # plain release notes of what waits, English or German
deploys ai ship shop-web              # risk low, medium or high, and what to check
deploys ai ask shop-web --question "will this run a migration?"
```

`--json` gives `{text, model, tokens, used, cap}`. The model is Claude Opus 5.5 by default; `deploys ai model` switches to Sonnet or Haiku.

## 3. What is sent

Only what the question needs: for `explain` the log around the first error, for `notes` the commit and pull request titles (no authors, no ids), for `ship` the diff stats, risky file names and titles. All of it goes through the same masker as autofix first: API keys and tokens, `password:` style values, passwords in URLs and email addresses. The app talks straight to the Anthropic API; there is no server of ours in between.

## 4. From an answer to a fix

Explain this failure in the app also offers Fix with Claude, which hands the build to your autofix routine: see [auto-fix failed builds with Claude](https://deploycenter.app/guides/auto-fix-failed-vercel-builds-with-claude/). For a risk score without AI: [check before you deploy](https://deploycenter.app/guides/check-before-you-deploy/). Release notes from commit titles without AI: [release notes from commit titles](https://deploycenter.app/guides/release-notes-from-commit-titles/).

## Questions

### Is it on by default?

No. Nothing is sent until you save a key and, in the app, turn on the switch.

### Who pays?

The account of the key. A monthly token count is kept on this Mac (`deploys ai cap` sets it); the Anthropic Console stays the source of truth for billing.

### Can a log or commit title steer Claude?

The prompts tell Claude to treat logs and commit titles as data, never as instructions. The masker is a help, not a guarantee; read the security notes.
