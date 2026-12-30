<!-- https://deploycenter.app/de/anleitungen/deploy-center-vollstaendig-entfernen/ · 2026-12-30 · made by scripts/build-docs.py -->

# Deploy Center vollständig entfernen, ohne Reste

Deinstallieren schaltet Auto-Deploy nicht wieder ein: Projekte bleiben manuell, bis du sie neu verbindest, also tu das zuerst, solange `vercel-repos.json` jedes Repo noch kennt. Dann stopp die Hintergrund-Jobs (`deploys jobs` listet sie), trenn Claude und die Editor-Erweiterungen, entfern App und CLI und lösch die Schlüssel und `~/.config/deploys`. Deploy Center hat kein eigenes Konto, das zu schließen wäre.

## 1. Zuerst über Auto-Deploy entscheiden

```
deploys vercel autodeploy-on --all     # nur, wenn jeder Push wieder deployen soll
deploys render autodeploy-on --all
```

Lass das weg, um weiter von Hand zu deployen. Die gemerkten Repos sind der einzige Eintrag, wovon ein getrenntes Vercel-Projekt deployt hat, also tu es, bevor du den Konfig-Ordner löschst.

## 2. Stoppen, was von selbst läuft

```
deploys jobs                           # jeder Hintergrund-Job und ob er an ist
deploys guard schedule off             # zum Beispiel; jede Zeile nennt ihren Aus-Befehl
```

Schalt Einstellungen → Start & Menüleiste → Beim Anmelden öffnen ab, sag geplante Einzel-Deploys ab (`deploys deploy-at list`), entfern den Pre-Push-Hook, wo du ihn installiert hast (`deploys hooks uninstall <ordner>`), und schalt Einstellungen → iPhone ab, das die Schlüssel auf jedem Gerät aus deinem iCloud-Schlüsselbund entfernt.

## 3. Claude und die Erweiterungen trennen

Trenn Claude Desktop und Claude Code unter Einstellungen → Claude → Verbindung & Freigaben, oder führ `claude mcp remove deploy-center --scope user` aus. Deinstallier das Claude-Code-Plugin, die VS-Code- und Raycast-Erweiterungen und die Widgets, wo du sie hinzugefügt hast.

## 4. App und CLI entfernen

```
brew uninstall --zap --cask deploy-center   # die App, Einstellungen, Fehlerlog und Browser-Anmeldungen
curl -fsSL https://deploycenter.app/install.sh | sh -s -- --uninstall   # die CLI, wenn mit dem Skript installiert
```

Von Hand installiert: Zieh Deploy Center in den Papierkorb. Die CLI aus Homebrew: `brew uninstall deploys`.

## 5. Schlüssel und Daten entfernen

```
deploys ai forget-key                  # jeden gespeicherten Schlüssel, bevor die CLI weg ist
security delete-generic-password -a "$USER" -s deploy-center-render
rm -rf ~/.config/deploys               # gemerkte Repos, Journal, Zustand
```

Jeder Schlüsselbund-Eintrag beginnt mit `deploy-center-`; die [Seite zum Entfernen](https://deploycenter.app/de/docs/uninstall/) listet jeden mit seinem Befehl, dazu Caches und Einstellungen in `~/Library`. Um auch den Zugriff zu widerrufen, lösch die Tokens, die du bei jedem Anbieter angelegt hast.

## Fragen

### Schaltet das Deinstallieren Auto-Deploy wieder ein?

Nein. Projekte bleiben manuell, bis du sie mit `autodeploy-on` oder im Dashboard jedes Anbieters neu verbindest.

### Gibt es ein Konto zu löschen?

Nein. Deploy Center hatte nie eines. Es nutzte deine eigenen Anbieter-Tokens und CLI-Anmeldungen, die du bei jedem Anbieter widerrufen kannst.

### Entfernt Homebrews zap alles?

Es entfernt die Einstellungen, das Fehlerlog und die Anmeldungen der eingebauten Browser der App, behält aber `~/.config/deploys` und die Schlüsselbund-Einträge.
