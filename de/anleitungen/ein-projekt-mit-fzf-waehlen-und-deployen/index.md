<!-- https://deploycenter.app/de/anleitungen/ein-projekt-mit-fzf-waehlen-und-deployen/ · 2026-12-30 · made by scripts/build-docs.py -->

# Ein Projekt mit fzf wählen und deployen: Fehlgeschlagenes zuerst, der Grund in der Vorschau, ein Deploy mit Rückfrage

`deploys-fzf.sh` zeigt alle Projekte in einer fzf-Liste: Fehlgeschlagenes zuerst, dann Bauendes, dann Wartendes mit der Zahl seiner Commits, dann Live. Die Vorschau zeigt, warum die Zeile, auf der du stehst, nicht live ist, und den Befehl, der es behebt. Enter gibt das Projekt als `platform:name` aus, so passt die Auswahl in andere Befehle; je eine Taste öffnet das Build-Log, die Seite oder fragt vor einem Deploy nach. Keine Projektnamen zum Tippen oder Merken.

## 1. Die Auswahl installieren

```
brew install fzf jq        # oder der Paketmanager deines Linux
mkdir -p ~/.local/bin
cp integrations/fzf/deploys-fzf.sh ~/.local/bin/
chmod +x ~/.local/bin/deploys-fzf.sh
```

Sie findet die `deploys`-CLI in Deploy Center.app, dann im PATH; `DEPLOYS` zeigt auf eine andere. Sie läuft auf macOS, Linux und WSL, überall, wo fzf läuft.

## 2. Wählen, den Grund lesen, handeln

```
  ⏳ shop-web  vercel  4 Commit(s) warten      │ shop-api: der neueste Build schlug fehl. deploys logs shop-api
> ✗ shop-api  render  fehlgeschlagen           │
  Enter: ausgeben  Strg-L: Log  Strg-O: öffnen │
```

Tippe ein paar Buchstaben, um die Liste einzugrenzen. **Strg-L** öffnet das neueste Build-Log in deinem Pager, Keys maskiert die CLI; **Strg-O** öffnet die Seite; **Strg-R** liest die Projekte neu. **Strg-D** fragt „shop-web (vercel) jetzt in Produktion deployen? [j/N]“, und nur ein Ja startet den Deploy; ein Freeze, der Beobachtermodus oder eine fehlende Freigabe halten ihn trotzdem mit dem Grund der CLI auf. Esc beendet, ohne etwas auszugeben.

## 3. In anderen Befehlen und einem tmux-Popup nutzen

```
deploys logs "$(deploys-fzf.sh)"        # das Build-Log des gewählten Projekts
deploys diff "$(deploys-fzf.sh)"        # was zwischen live und dem Branch liegt
# ~/.tmux.conf: Präfix + D öffnet die Auswahl in einem Popup (tmux 3.2 oder neuer)
bind-key D display-popup -E -w 80% -h 60% "~/.local/bin/deploys-fzf.sh"
```

Weil Enter nur `platform:name` ausgibt, nimmt jeder Befehl, der ein Projekt erwartet, die Auswahl. `DEPLOYS_FZF_OPTS="--height 60% --reverse"` gibt fzf weitere Optionen mit, und `DEPLOYS_LANG=de` zeigt Liste, Kopfzeile und Frage auf Deutsch.

## Fragen

### Kann sie aus Versehen deployen?

Nein. Nur Strg-D deployt, und erst nach einem Ja; Enter, die Vorschau, das Log und die Seite lesen nur.

### Braucht sie die Mac-App?

Nein. Sie ruft die deploys-CLI auf, die auf macOS, Linux und WSL läuft. Ist die App installiert, nimmt sie die CLI darin.

### Gibt es das auch für rofi oder dmenu?

Ja: deploys-rofi.sh zeigt dieselbe Liste in rofi, wofi, fuzzel, bemenu oder dmenu, mit einem zweiten Menü vor einem Deploy.
