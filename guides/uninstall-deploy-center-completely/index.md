<!-- https://deploycenter.app/guides/uninstall-deploy-center-completely/ · 2026-12-30 · made by scripts/build-docs.py -->

# Uninstall Deploy Center completely, and leave nothing behind

Uninstalling does not turn auto-deploy back on: projects stay manual until you reconnect them, so do that first while `vercel-repos.json` still knows each repo. Then stop the background jobs (`deploys jobs` lists them), disconnect Claude and the editor add-ons, remove the app and the CLI, and delete the keys and `~/.config/deploys`. Deploy Center has no account of its own to close.

## 1. Decide about auto-deploy first

```
deploys vercel autodeploy-on --all     # only if you want every push to deploy again
deploys render autodeploy-on --all
```

Leave this out to keep deploying by hand. The remembered repos are the only record of where a disconnected Vercel project deployed from, so do it before you delete the config folder.

## 2. Stop what runs on its own

```
deploys jobs                           # every background job and whether it is on
deploys guard schedule off             # for example; each line names its own off command
```

Turn off Settings → Startup & Menu Bar → Open at login, cancel planned one-off deploys (`deploys deploy-at list`), remove the pre-push hook where you installed it (`deploys hooks uninstall <folder>`), and turn off Settings → iPhone, which removes the keys from your iCloud Keychain on every device.

## 3. Disconnect Claude and the add-ons

Disconnect Claude Desktop and Claude Code in Settings → Claude → Connection & Approvals, or run `claude mcp remove deploy-center --scope user`. Uninstall the Claude Code plugin, the VS Code and Raycast extensions and the widgets where you added them.

## 4. Remove the app and the CLI

```
brew uninstall --zap --cask deploy-center   # the app, its settings, error log and browser sign-ins
curl -fsSL https://deploycenter.app/install.sh | sh -s -- --uninstall   # the CLI, if installed with the script
```

Installed by hand: move Deploy Center to the Trash. The CLI from Homebrew: `brew uninstall deploys`.

## 5. Remove the keys and the data

```
deploys ai forget-key                  # each key you saved, before the CLI is gone
security delete-generic-password -a "$USER" -s deploy-center-render
rm -rf ~/.config/deploys               # remembered repos, journal, state
```

Every keychain item starts with `deploy-center-`; the [uninstall page](https://deploycenter.app/docs/uninstall/) lists each one with its command, and the caches and preferences in `~/Library`. To revoke access as well, delete the tokens you made at each host.

## Questions

### Does uninstalling turn auto-deploy back on?

No. Projects stay manual until you reconnect them with `autodeploy-on` or in each host's dashboard.

### Is there an account to delete?

No. Deploy Center never had one. It used your own host tokens and CLI logins, which you can revoke at each host.

### Does Homebrew's zap remove everything?

It removes the app's settings, error log and the sign-ins of its built-in browsers, but keeps `~/.config/deploys` and the keychain items.
