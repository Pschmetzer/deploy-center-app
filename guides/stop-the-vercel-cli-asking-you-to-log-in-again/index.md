<!-- https://deploycenter.app/guides/stop-the-vercel-cli-asking-you-to-log-in-again/ · 2026-12-30 · made by scripts/build-docs.py -->

# Stop the Vercel CLI asking you to log in again

The Vercel CLI's own login expires, and then a plain `vercel` opens the "Authorize Device" page again. The shim in `integrations/vercel-shim` is a small `vercel` that sits in front of the real one in your `PATH`: it reads the token Deploy Center keeps in the macOS keychain and hands it to every run, in the environment, never on the command line. It runs exactly the command you typed and deploys nothing on its own.

## 1. Store a token and install the shim

```
pbpaste | deploys vercel set-key        # a Vercel token in the keychain (read from stdin)
install -m 755 integrations/vercel-shim/vercel ~/.local/bin/vercel
command -v vercel                       # ~/.local/bin/vercel: the shim comes first
```

Make a token in Vercel's account settings, ideally for one team and with an end date, and pipe it in, so it never stands on a command line or in your shell history. `~/.local/bin` must come before the real CLI in your `PATH`.

## 2. Use vercel as before

```
vercel ls                               # runs the real CLI with the token from the keychain
VERCEL_TOKEN=… vercel ls                # an explicit token wins; the keychain is not read
VERCEL_REAL_BIN=/opt/homebrew/bin/vercel vercel ls   # when the search finds the wrong CLI
```

The shim finds the next `vercel` in `PATH` that is not itself and runs it with your arguments, unchanged. The token goes in as `VERCEL_TOKEN`, so `ps` does not show it. `vercel login`, `logout`, `help` and `--version` pass through without reading the keychain. Without a keychain entry, or on Linux, the CLI runs as it is.

## 3. When something is off

"the real vercel CLI was not found": install the CLI (`npm i -g vercel`) or point `VERCEL_REAL_BIN` at it. A shim that meets itself again, through a second copy or a symlink, stops with exit 127 and a message instead of calling itself forever. To go back, delete `~/.local/bin/vercel`; the keychain entry is the service `deploy-center-vercel`, which the uninstall guide shows how to remove.

## Questions

### Does the shim deploy anything?

No. It runs exactly the `vercel` command you typed, with the token added to its environment.

### Where is the token kept?

In the macOS keychain, under the service `deploy-center-vercel`, the same entry Deploy Center uses instead of the CLI login.

### Does it work on Linux?

It runs, but there is no keychain to read, so the CLI runs as it is; set `VERCEL_TOKEN` yourself there.
