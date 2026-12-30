<!-- https://deploycenter.app/guides/pick-and-deploy-a-project-with-fzf/ · 2026-12-30 · made by scripts/build-docs.py -->

# Pick and deploy a project with fzf: failed first, why in the preview, a deploy that asks

`deploys-fzf.sh` puts every project in an fzf list: failed first, then building, then waiting with its commit count, then live. The preview shows why the line you are on is not live and the command that clears it. Enter prints the project as `platform:name`, so the picker fits into other commands; one key opens the build log, the site, or asks before a deploy. No project names to type or remember.

## 1. Install the picker

```
brew install fzf jq        # or your Linux package manager
mkdir -p ~/.local/bin
cp integrations/fzf/deploys-fzf.sh ~/.local/bin/
chmod +x ~/.local/bin/deploys-fzf.sh
```

It finds the `deploys` CLI inside Deploy Center.app, then on PATH; `DEPLOYS` points it at another one. It works on macOS, Linux and WSL, wherever fzf runs.

## 2. Pick, read why, act

```
  ⏳ shop-web  vercel  4 commit(s) waiting     │ shop-api: the newest build failed. deploys logs shop-api
> ✗ shop-api  render  failed                   │
  enter: print  ctrl-l: log  ctrl-o: open  …   │
```

Type a few letters to narrow the list. **ctrl-l** opens the newest build log in your pager, keys masked by the CLI; **ctrl-o** opens the site; **ctrl-r** reads the projects again. **ctrl-d** asks "Deploy shop-web (vercel) to production now? [y/N]", and only `y` or `yes` runs the deploy; a freeze, observer mode or a missing approval still stops it with the CLI's own reason. Esc ends without printing anything.

## 3. Use it in other commands and a tmux popup

```
deploys logs "$(deploys-fzf.sh)"        # the build log of the one you pick
deploys diff "$(deploys-fzf.sh)"        # what is between live and the branch
# ~/.tmux.conf: prefix + D opens the picker in a popup (tmux 3.2 or newer)
bind-key D display-popup -E -w 80% -h 60% "~/.local/bin/deploys-fzf.sh"
```

Because Enter only prints `platform:name`, any command that takes a project takes the picker. `DEPLOYS_FZF_OPTS="--height 60% --reverse"` passes more options to fzf, and `DEPLOYS_LANG=de` gives the list, the header and the question in German.

## Questions

### Can it deploy by accident?

No. Only ctrl-d deploys, and only after you type y or yes; Enter, the preview, the log and the site only read.

### Does it need the Mac app?

No. It runs the deploys CLI, which runs on macOS, Linux and WSL. With the app installed it uses the CLI inside it.

### Is there a version for rofi or dmenu?

Yes: deploys-rofi.sh uses the same list in rofi, wofi, fuzzel, bemenu or dmenu, with a second menu before a deploy.
