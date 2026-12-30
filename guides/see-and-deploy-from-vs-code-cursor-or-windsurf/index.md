<!-- https://deploycenter.app/guides/see-and-deploy-from-vs-code-cursor-or-windsurf/ · 2026-12-30 · made by scripts/build-docs.py -->

# See what waits and deploy from VS Code, Cursor or Windsurf

The Deploy Center extension for VS Code, Cursor and Windsurf puts `⏳ 7 commits waiting` in the status bar for the projects of the open folder's repo. A click offers Deploy (after a confirmation), Open site, Show log and Copy release notes. When a build fails, Copy Build Error for AI puts the first error block on the clipboard, with keys masked, ready to paste back into Claude Code or Cursor. Nothing builds unless you click Deploy and confirm.

## 1. Install it

```
git clone https://github.com/Pschmetzer/deploy-center-app
cd deploy-center/integrations/vscode
npm ci && npm run package          # deploy-center-<version>.vsix
# then in the editor: Extensions: Install from VSIX…
```

The extension calls the `deploys` CLI that comes with the Mac app: it looks in the setting `deployCenter.cliPath`, then in the app in `/Applications` or `~/Applications`, then on `PATH`. Without it the status bar says `deploys not found`. In an SSH, WSL or Dev Container window it runs on your own machine, where the app and your logins are, and shows every project.

## 2. See what waits, and deploy it

The status bar counts the commits that are merged but not live, plus failed and building projects. The Explorer gets two views: **Waiting Commits**, each waiting project with its newest commit and pull requests, and **Deploy Center**, every project with its state. **Deploy Waiting for This Repo** deploys every waiting project of this repo after one confirmation. Before the question the extension reads `deploys preview`, so the dialog also names the risk, a closed deploy window, a hold rule, the budget and your checklist. A deploy takes the same one-minute start lock as the app, so a double click cannot start two builds.

## 3. When a build fails

**Show Build Log** opens the log as a read-only document. **Copy Build Error for AI** copies the first error and the lines around it, with tokens and keys masked. **Why Is It Not Live?** says what holds a project back (a snooze, a lock, the deploy window, a failed build, a hold rule) with the command that clears it, and runs none of them. **Preview a Rollback** shows what a rollback would go back to; **Roll Back Production** and **Stop a Running Build** act only after a confirmation, on the platforms that can do them.

## Questions

### Does the extension deploy on its own?

No. It reads every few minutes while the window has focus; a deploy, rollback or stop starts only after your click and a confirmation.

### Does it send anything?

No telemetry. It runs `deploys` with an argument list, never a shell, and the CLI talks to your hosts and GitHub with your own keys.

### Which hosts does it cover?

Every platform `deploys` knows. What each can do (previews, rollback, stopping a build) comes from `deploys providers --json`.
