<!-- https://deploycenter.app/de/anleitungen/deploys-in-raycast-alfred-swiftbar-und-im-prompt/ · 2026-12-30 · made by scripts/build-docs.py -->

# Deploys in Raycast, Alfred, SwiftBar und im Shell-Prompt

Vier kleine Oberflächen lesen dieselbe `deploys`-CLI. Die Raycast-Erweiterung listet, was wartet, und deployt, rollt zurück oder bricht einen Build ab, nach einer Rückfrage. Der Alfred-Workflow zeigt bauende, fehlgeschlagene und wartende Projekte und kopiert einen Build-Fehler oder Release Notes. Das SwiftBar- oder xbar-Plugin und das Prompt-Segment zeigen `✗1 ⚙1 ⏳3`: fehlgeschlagen, baut, wartet. Nur Raycast kann etwas starten, und nur, wenn du bestätigst.

## 1. Raycast

```
cd deploy-center/integrations/raycast
npm ci && npm run dev              # lädt sie in Raycast
```

**Waiting Deploys** listet die Projekte mit Commits oder Pull Requests, die noch nicht live sind, mit dem Alter des ältesten; Deploy fragt vorher. **Deploy All Changed** startet nichts, bevor du ↵ drückst und eine Liste bestätigst, die jedes Projekt nennt. **Deploy Center Menu Bar** zeigt, wie viele Projekte warten, rot, wenn ein neuester Build fehlschlug. Weitere Befehle lesen nur: Timeline, Is It Live?, Site Checks, Repo Checks, Costs, Search Journal und Rollback Preview, dessen eigener Rollback vorher fragt.

## 2. Alfred

Leg einen Script Filter mit dem Schlüsselwort `dc` an, der `integrations/alfred/deploys-filter.sh` ausführt (die README nennt jeden Schritt). Bauende Projekte kommen zuerst, dann fehlgeschlagene, dann wartende mit ihrem Alter. ↵ zeigt das Projekt in Deploy Center, ⌘↵ öffnet seine Seite, ⌥↵ kopiert den ersten Fehler eines fehlgeschlagenen Builds als Prompt für Claude Code oder Cursor, ⌃↵ kopiert die Release Notes eines wartenden Projekts. Weitere Filter zeigen, was der nächste Deploy kostet (`dcp`) und wohin ein Rollback zurückginge (`dcr`). Alfred deployt nichts.

## 3. Die Menüleiste und der Prompt

```
cp integrations/swiftbar/deploys.5m.sh ~/SwiftBar/ && chmod +x ~/SwiftBar/deploys.5m.sh
cp integrations/prompt/deploys-prompt.sh ~/.local/bin/ && chmod +x ~/.local/bin/deploys-prompt.sh
# zsh, in ~/.zshrc
setopt PROMPT_SUBST
RPROMPT='$(~/.local/bin/deploys-prompt.sh)'
# tmux, in ~/.tmux.conf
set -g status-right '#(~/.local/bin/deploys-prompt.sh --tmux) %H:%M'
```

Das SwiftBar- oder xbar-Plugin ist für alle, die die CLI ohne die Mac-App nutzen: `✗1 ⚙1 ⏳3` in der Menüleiste, die Projekte in seinem Menü, `✓`, wenn alles live ist. Das `5m` im Dateinamen sagt, wie oft es läuft. Das Prompt-Segment lässt den Prompt nie warten: Es gibt aus, was die letzte Aktualisierung fand, und startet im Hintergrund eine neue, wenn die älter als 5 Minuten ist. Beide brauchen `jq`. Unter Linux gibt `deploys-prompt.sh --waybar` das JSON aus, das ein Waybar-Modul liest (die Zahlen, einen Tooltip in Worten und eine Klasse zum Einfärben), und Polybar oder i3blocks nehmen den einfachen Baustein. Auf dem Mac setzt `sketchybar-deploys.sh` dieselben Zahlen in einen SketchyBar-Eintrag, gefärbt nach dem schlimmsten Zustand und ausgeblendet, solange alles live ist. Hammerspoon und Übersicht zeigen sie als Menüleisten-Eintrag oder Schreibtisch-Widget, WezTerm, Zellij und Nushell in ihrer Statuszeile oder im Prompt; die Schnipsel stehen auf der [Seite der Prompt-Erweiterung](https://deploycenter.app/de/docs/integrations/prompt/). Wer ein Projekt lieber auswählt, als den Namen zu tippen: [`deploys-fzf.sh`](https://deploycenter.app/de/docs/integrations/fzf/) listet sie in fzf auf, mit `deploys why` in der Vorschau; Enter gibt `plattform:name` für `deploys logs "$(deploys-fzf.sh)"` aus, und Strg-D deployt erst nach einer j/N-Frage. Auf einem Linux-Desktop zeigt [`deploys-rofi.sh`](https://deploycenter.app/de/docs/integrations/rofi/) dieselbe Liste in rofi, wofi, fuzzel oder dmenu, mit Warum, der Seite, dem Build-Log und einem Deploy hinter einem zweiten Menü, das auf Nein steht.

## Fragen

### Können Alfred, SwiftBar oder der Prompt einen Deploy starten?

Nein. Sie lesen nur. Ein Deploy bleibt in Raycast, der Mac-App oder dem Terminal, die vorher fragen.

### Brauchen sie die Mac-App?

Nein. Jedes sucht `deploys` zuerst in der App und dann im `PATH`, die CLI allein reicht also; Links, die die App öffnen, tun ohne sie nichts.

### Zählen ignorierte und zurückgestellte Projekte als wartend?

Nein. Wartend kommt aus `deploys changed --json`, das sie auslässt.
