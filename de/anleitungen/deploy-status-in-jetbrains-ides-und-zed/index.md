<!-- https://deploycenter.app/de/anleitungen/deploy-status-in-jetbrains-ides-und-zed/ · 2026-12-30 · made by scripts/build-docs.py -->

# Deploy-Status in JetBrains-IDEs und Zed: was wartet, warum es nicht live ist, und ist HEAD schon live

Deploy Center kommt als Satz External Tools in die JetBrains-IDEs und als Tasks nach Zed. Beide rufen `deploys-ide.sh` auf, eine kleine Hülle um die `deploys`-CLI, die das Projekt des offenen Ordners findet. Du siehst, was baut, fehlschlug und wartet, warum ein Projekt nicht live ist, sein neuestes Build-Log und ob HEAD schon live ist, im Run-Fenster der IDE oder im Terminal von Zed. Es liest nur: Nichts hier startet einen Build, einen Deploy oder einen Rollback.

## 1. Die Hülle auf den Rechner legen

```
mkdir -p ~/.local/bin
cp integrations/ide/deploys-ide.sh ~/.local/bin/
chmod +x ~/.local/bin/deploys-ide.sh
```

Sie sucht die CLI in Deploy Center.app, dann `deploys` im PATH; `DEPLOYS` zeigt auf eine andere. Ohne Projektnamen nehmen `why` und `logs` das eine Projekt, dessen Repo zu den Git-Remotes des Ordners passt (`owner/name` bei GitHub und Anbieter wie `gitlab.com/group/name`; ein Remote namens `upstream` zählt nicht).

## 2. JetBrains: den Werkzeugsatz einfügen

```
# macOS (Linux: ~/.config/JetBrains/<produkt><version>/tools/)
cp integrations/ide/jetbrains/deploy-center.xml \
   ~/Library/Application\ Support/JetBrains/WebStorm2026.3/tools/
```

Beende vorher die IDE und leg den Ordner `tools` an, wenn er fehlt. Nach dem Neustart stehen unter **Tools → External Tools → Deploy Center** und in **Find Action** Status, Why not live, Build log und Is HEAD live. Die beiden, die ein Projekt brauchen, fragen nach dem Namen; lass ihn leer für das Projekt dieses Repos. Ein Tastenkürzel für eins davon: **Settings → Keymap → External Tools**.

## 3. Zed: die Tasks einfügen

```
$ DEPLOYS_LANG=de deploys-ide.sh why
Mehrere Projekte deployen aus diesem Repo; nenne eins:
  vercel:shop-web
  render:shop-api
$ deploys-ide.sh why shop-web
$ deploys-ide.sh is-live '#42'
```

Übernimm `integrations/ide/zed/tasks.json` in `~/.config/zed/tasks.json` oder in `.zed/tasks.json` eines Projekts. **task: spawn** bietet dann Status, warum es nicht live ist, das Build-Log, ist HEAD live und ist der markierte Commit live. Sie rufen `deploys-ide.sh` beim Namen auf, also muss `~/.local/bin` im PATH deiner Shell liegen. Deployen mehrere Projekte aus dem Repo, listet die Hülle sie wie oben auf, und du nennst eins.

## 4. Sublime Text: das Build-System einfügen

Kopiere `integrations/ide/sublime/deploy-center.sublime-build` nach `Packages/User` (**Preferences → Browse Packages…**) und wähle **Tools → Build System → deploy-center**. **Build** zeigt den Status; **Build With…** bietet warum es nicht live ist, das Build-Log und ist HEAD live, für den ersten Ordner des Fensters. Es ruft `~/.local/bin/deploys-ide.sh` auf und hängt so nicht vom PATH von Sublime ab.

## 5. Helix: vier Tasten belegen

Helix kennt keine Plugins, aber `:sh` führt einen Befehl aus und zeigt die Ausgabe in einem Popup. In `~/.config/helix/config.toml`:

```
[keys.normal."\\"]
s = ":sh ~/.local/bin/deploys-ide.sh status"
w = ":sh ~/.local/bin/deploys-ide.sh why"
l = ":sh ~/.local/bin/deploys-ide.sh logs"
h = ":sh ~/.local/bin/deploys-ide.sh is-live"
```

Dann zeigt `\ s` den Stand, `\ w` warum es nicht live ist, `\ l` das Build-Log und `\ h`, ob HEAD live ist, für den Ordner, in dem du Helix gestartet hast. Der Backslash ist in der Grundeinstellung frei; nimm eine andere Taste, wenn du ihn belegt hast.

## Fragen

### Kann ich aus der IDE deployen?

Mit diesen Werkzeugen nicht: Sie lesen nur. Deploye mit der CLI und --yes, mit der Mac-App oder mit der VS-Code-Erweiterung und ihrer Rückfrage.

### Welche JetBrains-IDEs gehen?

Jede IDE mit External Tools: IntelliJ IDEA, WebStorm, PyCharm, GoLand, PhpStorm, RubyMine, Rider und CLion.

### Geht es in anderen Editoren?

Alles, was einen Befehl im Projektordner ausführt, kann die Hülle aufrufen: eine Taste in tmux, ein Vim- oder Emacs-Befehl oder ein eigener Task-Runner.
