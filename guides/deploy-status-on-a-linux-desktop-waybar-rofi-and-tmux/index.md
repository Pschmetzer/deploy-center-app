<!-- https://deploycenter.app/guides/deploy-status-on-a-linux-desktop-waybar-rofi-and-tmux/ · 2026-12-30 · made by scripts/build-docs.py -->

# Deploy status on a Linux desktop: a count in Waybar, projects in rofi, and tmux

The Deploy Center app is for macOS, but the `deploys` CLI is bash and runs on Linux. Three small scripts from the repo bring it to a Linux desktop: a count in Waybar, Polybar, i3blocks or the Xfce panel that turns red when a deploy failed, every project in a rofi, wofi, fuzzel or dmenu menu, and the same count in the tmux status line or your shell prompt. The bar and the prompt only read; the menu deploys only after a second "yes".

## 1. Install the CLI and give it your keys

The `deploys` CLI comes with the Mac app: [download Deploy Center](https://github.com/Pschmetzer/deploy-center-app/releases/latest).

It needs bash, `curl` and `jq`. There is no macOS keychain on Linux, so each key comes from its variable, or from a command that prints it: `RENDER_API_KEY_CMD='pass show render/api-key'` or `secret-tool lookup service render` keeps it out of your shell files. Vercel uses the login of the `vercel` CLI. `deploys creds` shows where each key comes from without showing the key.

## 2. A count in Waybar, Polybar or i3blocks

```
"custom/deploys": {
  "exec": "~/.local/bin/deploys-prompt.sh --waybar",
  "return-type": "json",
  "interval": 60
}
```

Copy `integrations/prompt/deploys-prompt.sh` to `~/.local/bin/` and make it executable. The module shows `✗1 ⚙1 ⏳3` (failed, building, commits waiting), a tooltip in words and a class to colour it: `#custom-deploys.failed { color: #e5534b; }`. It hides itself while everything is live. It prints from a small cache and refreshes it in the background when it is older than 5 minutes, so the bar never waits. Polybar (`type = custom/script`) and i3blocks take the plain segment without `--waybar`; the Xfce panel's Generic Monitor takes `--genmon`, red when something failed, and `DEPLOYS_GENMON_CLICK` can open the menu below on a click.

## 3. Every project in rofi, wofi or dmenu

```
cp integrations/rofi/deploys-rofi.sh integrations/fzf/deploys-fzf.sh ~/.local/bin/
# ~/.config/sway/config or ~/.config/i3/config
bindsym $mod+Shift+d exec rofi -show deploys -modes "deploys:~/.local/bin/deploys-rofi.sh"
# wofi, fuzzel, bemenu or dmenu instead of rofi
DEPLOYS_MENU="wofi --dmenu" deploys-rofi.sh --menu
```

The list puts failed projects first, then building, then waiting with its commit count, then live. Pick one, then why it is not live, open the site, the newest build log in a terminal (`DEPLOYS_TERMINAL=foot`), or deploy to production. Deploy opens a second menu that starts on "No, do not deploy"; only the yes row runs the deploy, and `notify-send` tells whether it started.

## 4. The same count in tmux and your prompt

```
# ~/.tmux.conf
set -g status-right '#(~/.local/bin/deploys-prompt.sh --tmux) %H:%M'
set -g status-interval 60
# ~/.bashrc
PS1='$(~/.local/bin/deploys-prompt.sh) '"$PS1"
```

The same script and the same cache: red in tmux when something failed, nothing when everything is live. zsh, fish and Starship work too; the reference lists the lines.

## Questions

### Is there a Deploy Center app for Linux?

No, the app is macOS only. The deploys CLI, the bar module, the menu and the editor add-ons run on Linux and WSL.

### Does the bar or the prompt deploy anything?

No. They only read deploys status and deploys changed. The rofi menu deploys, and only after a second menu where No comes first.

### Does it work on Xfce, GNOME or KDE?

The menu runs anywhere rofi or another dmenu-style menu runs, X11 or Wayland. In the Xfce panel, a Generic Monitor runs deploys-prompt.sh --genmon. On GNOME an extension such as Executor, and on KDE the Command Output widget, can show the plain segment.
