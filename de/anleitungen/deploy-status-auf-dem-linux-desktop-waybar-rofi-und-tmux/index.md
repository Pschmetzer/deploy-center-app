<!-- https://deploycenter.app/de/anleitungen/deploy-status-auf-dem-linux-desktop-waybar-rofi-und-tmux/ · 2026-12-30 · made by scripts/build-docs.py -->

# Deploy-Status auf dem Linux-Desktop: eine Zahl in Waybar, Projekte in rofi, und tmux

Die Deploy-Center-App gibt es für macOS, aber die `deploys`-CLI ist bash und läuft auf Linux. Drei kleine Skripte aus dem Repo bringen sie auf den Linux-Desktop: eine Zahl in Waybar, Polybar, i3blocks oder im Xfce-Panel, die rot wird, wenn ein Deploy fehlschlug, alle Projekte in einem Menü mit rofi, wofi, fuzzel oder dmenu, und dieselbe Zahl in der Statuszeile von tmux oder im Shell-Prompt. Leiste und Prompt lesen nur; das Menü deployt erst nach einem zweiten „Ja“.

## 1. Die CLI installieren und ihr die Keys geben

Die CLI `deploys` kommt mit der Mac-App: [Deploy Center laden](https://github.com/Pschmetzer/deploy-center-app/releases/latest).

Sie braucht bash, `curl` und `jq`. Linux hat keinen macOS-Schlüsselbund, also kommt jeder Key aus seiner Variable oder aus einem Befehl, der ihn ausgibt: `RENDER_API_KEY_CMD='pass show render/api-key'` oder `secret-tool lookup service render` hält ihn aus deinen Shell-Dateien heraus. Vercel nutzt die Anmeldung der `vercel`-CLI. `deploys creds` zeigt, woher jeder Key kommt, ohne ihn zu zeigen.

## 2. Eine Zahl in Waybar, Polybar oder i3blocks

```
"custom/deploys": {
  "exec": "~/.local/bin/deploys-prompt.sh --waybar",
  "return-type": "json",
  "interval": 60
}
```

Kopiere `integrations/prompt/deploys-prompt.sh` nach `~/.local/bin/` und mach es ausführbar. Das Modul zeigt `✗1 ⚙1 ⏳3` (fehlgeschlagen, baut, wartende Commits), einen Tooltip in Worten und eine Klasse zum Einfärben: `#custom-deploys.failed { color: #e5534b; }`. Solange alles live ist, blendet es sich aus. Es gibt aus einem kleinen Cache aus und frischt ihn im Hintergrund auf, wenn er älter als 5 Minuten ist, die Leiste wartet also nie. Polybar (`type = custom/script`) und i3blocks nehmen das einfache Segment ohne `--waybar`, der Generic Monitor im Xfce-Panel nimmt `--genmon`, rot, wenn etwas fehlschlug, und `DEPLOYS_GENMON_CLICK` öffnet bei einem Klick das Menü unten; `DEPLOYS_LANG=de` gibt den Tooltip auf Deutsch.

## 3. Alle Projekte in rofi, wofi oder dmenu

```
cp integrations/rofi/deploys-rofi.sh integrations/fzf/deploys-fzf.sh ~/.local/bin/
# ~/.config/sway/config oder ~/.config/i3/config
bindsym $mod+Shift+d exec rofi -show deploys -modes "deploys:~/.local/bin/deploys-rofi.sh"
# wofi, fuzzel, bemenu oder dmenu statt rofi
DEPLOYS_MENU="wofi --dmenu" deploys-rofi.sh --menu
```

Die Liste zeigt fehlgeschlagene Projekte zuerst, dann bauende, dann wartende mit der Zahl ihrer Commits, dann live. Wähle eines, dann warum es nicht live ist, die Seite öffnen, das neueste Build-Log in einem Terminal (`DEPLOYS_TERMINAL=foot`) oder in Produktion deployen. Deployen öffnet ein zweites Menü, das auf „Nein, nicht deployen“ steht; nur die Ja-Zeile startet den Deploy, und `notify-send` sagt, ob er begann.

## 4. Dieselbe Zahl in tmux und im Prompt

```
# ~/.tmux.conf
set -g status-right '#(~/.local/bin/deploys-prompt.sh --tmux) %H:%M'
set -g status-interval 60
# ~/.bashrc
PS1='$(~/.local/bin/deploys-prompt.sh) '"$PS1"
```

Dasselbe Skript und derselbe Cache: rot in tmux, wenn etwas fehlschlug, nichts, wenn alles live ist. zsh, fish und Starship gehen auch; das Nachschlagen listet die Zeilen.

## Fragen

### Gibt es eine Deploy-Center-App für Linux?

Nein, die App gibt es nur für macOS. Die deploys-CLI, das Leisten-Modul, das Menü und die Editor-Erweiterungen laufen auf Linux und WSL.

### Deployt die Leiste oder der Prompt etwas?

Nein. Sie lesen nur deploys status und deploys changed. Das rofi-Menü deployt, und nur nach einem zweiten Menü, in dem Nein zuerst steht.

### Geht es unter Xfce, GNOME oder KDE?

Das Menü läuft überall, wo rofi oder ein anderes Menü im dmenu-Stil läuft, unter X11 oder Wayland. Im Xfce-Panel ruft ein Generic Monitor deploys-prompt.sh --genmon auf. Unter GNOME kann eine Erweiterung wie Executor und unter KDE das Widget Command Output das einfache Segment zeigen.
