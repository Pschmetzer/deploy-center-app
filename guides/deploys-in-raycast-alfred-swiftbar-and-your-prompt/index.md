<!-- https://deploycenter.app/guides/deploys-in-raycast-alfred-swiftbar-and-your-prompt/ · 2026-12-30 · made by scripts/build-docs.py -->

# Deploys in Raycast, Alfred, SwiftBar and your shell prompt

Four small front ends read the same `deploys` CLI. The Raycast extension lists what waits and deploys, rolls back or stops a build after a confirmation. The Alfred workflow shows building, failed and waiting projects and copies a build error or release notes. The SwiftBar or xbar plugin and the prompt segment show `✗1 ⚙1 ⏳3`: failed, building, waiting. Only Raycast can start anything, and only when you confirm.

## 1. Raycast

```
cd deploy-center/integrations/raycast
npm ci && npm run dev              # loads it into Raycast
```

**Waiting Deploys** lists the projects with commits or pull requests not live yet, with the age of the oldest; Deploy asks first. **Deploy All Changed** starts nothing until you press ↵ and confirm a list that names every project. **Deploy Center Menu Bar** shows how many projects wait, red when a newest build failed. Further commands only read: Timeline, Is It Live?, Site Checks, Repo Checks, Costs, Search Journal and Rollback Preview, whose own rollback asks first.

## 2. Alfred

Add a Script Filter with the keyword `dc` that runs `integrations/alfred/deploys-filter.sh` (the README lists each step). Building comes first, then failed, then waiting with its age. ↵ shows the project in Deploy Center, ⌘↵ opens its site, ⌥↵ copies the first error of a failed build as a prompt for Claude Code or Cursor, ⌃↵ copies the release notes of a waiting project. Further filters show what the next deploy costs (`dcp`) and what a rollback would go back to (`dcr`). Alfred deploys nothing.

## 3. The menu bar and the prompt

```
cp integrations/swiftbar/deploys.5m.sh ~/SwiftBar/ && chmod +x ~/SwiftBar/deploys.5m.sh
cp integrations/prompt/deploys-prompt.sh ~/.local/bin/ && chmod +x ~/.local/bin/deploys-prompt.sh
# zsh, in ~/.zshrc
setopt PROMPT_SUBST
RPROMPT='$(~/.local/bin/deploys-prompt.sh)'
# tmux, in ~/.tmux.conf
set -g status-right '#(~/.local/bin/deploys-prompt.sh --tmux) %H:%M'
```

The SwiftBar or xbar plugin is for people who use the CLI without the Mac app: `✗1 ⚙1 ⏳3` in the menu bar, the projects in its menu, `✓` when everything is live. The `5m` in the file name is how often it runs. The prompt segment never makes the prompt wait: it prints what the last refresh found and starts a new refresh in the background when that is older than 5 minutes. Both need `jq`. On Linux, `deploys-prompt.sh --waybar` prints the JSON a Waybar custom module reads (the counts, a tooltip in words and a class to colour it), and Polybar or i3blocks take the plain segment. On the Mac, `sketchybar-deploys.sh` puts the same counts into a SketchyBar item, coloured by the worst of them and hidden while everything is live. Hammerspoon and Übersicht show them as a menu bar item or a desktop widget, and WezTerm, Zellij and Nushell in their status line or prompt; the snippets are on the [prompt add-on page](https://deploycenter.app/docs/integrations/prompt/). To pick a project instead of typing its name, [`deploys-fzf.sh`](https://deploycenter.app/docs/integrations/fzf/) lists them in fzf with `deploys why` in the preview; Enter prints `platform:name` for `deploys logs "$(deploys-fzf.sh)"`, and ctrl-d deploys only after a y/N question. On a Linux desktop, [`deploys-rofi.sh`](https://deploycenter.app/docs/integrations/rofi/) shows the same list in rofi, wofi, fuzzel or dmenu, with why, the site, the build log and a deploy behind a second menu that starts on No.

## Questions

### Can Alfred, SwiftBar or the prompt start a deploy?

No. They only read. A deploy stays in Raycast, the Mac app or the terminal, which ask first.

### Do they need the Mac app?

No. Each looks for `deploys` in the app first and then on `PATH`, so the CLI alone is enough; links that open the app do nothing without it.

### Do ignored and snoozed projects count as waiting?

No. Waiting comes from `deploys changed --json`, which leaves them out.
