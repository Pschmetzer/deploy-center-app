<!-- https://deploycenter.app/guides/deploy-status-in-jetbrains-ides-and-zed/ · 2026-12-30 · made by scripts/build-docs.py -->

# Deploy status in JetBrains IDEs and Zed: what waits, why it is not live, and is HEAD live yet

Deploy Center comes to JetBrains IDEs as a set of External Tools and to Zed as tasks. Both run `deploys-ide.sh`, a small wrapper around the `deploys` CLI that finds the project of the folder you have open. You get what builds, failed and waits, why a project is not live, its newest build log and whether HEAD is live yet, in the IDE's Run window or Zed's terminal. It only reads: nothing here starts a build, a deploy or a rollback.

## 1. Put the wrapper on your machine

```
mkdir -p ~/.local/bin
cp integrations/ide/deploys-ide.sh ~/.local/bin/
chmod +x ~/.local/bin/deploys-ide.sh
```

It finds the CLI inside Deploy Center.app, then `deploys` on PATH; `DEPLOYS` points it at another one. Without a project name, `why` and `logs` take the one project whose repo matches the folder's git remotes (GitHub `owner/name` and hosts such as `gitlab.com/group/name`; a remote called `upstream` does not count).

## 2. JetBrains: add the tool set

```
# macOS (Linux: ~/.config/JetBrains/<product><version>/tools/)
cp integrations/ide/jetbrains/deploy-center.xml \
   ~/Library/Application\ Support/JetBrains/WebStorm2026.3/tools/
```

Quit the IDE first and create the `tools` folder if it is missing. After a restart, **Tools → External Tools → Deploy Center** and **Find Action** list Status, Why not live, Build log and Is HEAD live. The two that need a project ask for its name; leave it empty for this repo's project. A shortcut for one of them: **Settings → Keymap → External Tools**.

## 3. Zed: add the tasks

```
$ deploys-ide.sh why
Several projects deploy from this repo; name one:
  vercel:shop-web
  render:shop-api
$ deploys-ide.sh why shop-web
$ deploys-ide.sh is-live '#42'
```

Merge `integrations/ide/zed/tasks.json` into `~/.config/zed/tasks.json` or a project's `.zed/tasks.json`. **task: spawn** then offers status, why it is not live, the build log, is HEAD live, and is the selected commit live. They call `deploys-ide.sh` by name, so `~/.local/bin` has to be on your shell's PATH. When several projects deploy from the repo, the wrapper lists them, as above, and you name one.

## 4. Sublime Text: add the build system

Copy `integrations/ide/sublime/deploy-center.sublime-build` into `Packages/User` (**Preferences → Browse Packages…**) and pick **Tools → Build System → deploy-center**. **Build** shows the status; **Build With…** offers why it is not live, the build log and is HEAD live, for the window's first folder. It calls `~/.local/bin/deploys-ide.sh`, so it does not depend on Sublime's PATH.

## 5. Helix: bind four keys

Helix has no plugins, but `:sh` runs a command and shows its output in a popup. In `~/.config/helix/config.toml`:

```
[keys.normal."\\"]
s = ":sh ~/.local/bin/deploys-ide.sh status"
w = ":sh ~/.local/bin/deploys-ide.sh why"
l = ":sh ~/.local/bin/deploys-ide.sh logs"
h = ":sh ~/.local/bin/deploys-ide.sh is-live"
```

Then `\ s` shows the status, `\ w` why it is not live, `\ l` the build log and `\ h` whether HEAD is live, for the folder you started Helix in. Backslash is free in a default setup; pick another key if you use it.

## Questions

### Can I deploy from the IDE?

Not with these tools: they only read. Deploy with the CLI and --yes, the Mac app, or the VS Code extension with its confirmation.

### Which JetBrains IDEs work?

Every IDE with External Tools: IntelliJ IDEA, WebStorm, PyCharm, GoLand, PhpStorm, RubyMine, Rider and CLion.

### Does it work in other editors?

Anything that runs a command in the project folder can call the wrapper: a key in tmux, a Vim or Emacs command, or a task runner of your own.
