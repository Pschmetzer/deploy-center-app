<!-- https://deploycenter.app/de/anleitungen/deploy-center-auf-einen-neuen-mac-umziehen/ · 2026-12-30 · made by scripts/build-docs.py -->

# Deploy Center auf einen neuen Mac umziehen: Einstellungen, Journal und Schlüssel

`deploys settings export` schreibt die Einstellungen dieses Macs (Regeln, Deploy-Fenster, Budget, Gruppen, Preise, ausgeblendete Projekte, die gemerkten Vercel-Repos, Aufgaben, den Wächter und mehr) in eine JSON-Datei, ohne Schlüssel, Tokens, Webhook-URLs oder Journal. Auf dem neuen Mac schreibt `deploys settings import` erst mit `--yes`. Das Journal zieht mit `journal backup` und `restore` um; Schlüssel richtest du aus dem Schlüsselbund oder per Anmeldung neu ein.

## 1. Auf dem alten Mac

```
deploys settings export --out ~/Desktop/deploys-settings.json   # Einstellungen, ohne Schlüssel, ohne Journal
deploys journal backup --dir /Volumes/Backup/deploys             # eine geprüfte Kopie des Journals
```

Der Export enthält keine Schlüssel, die Datei lässt sich also gefahrlos kopieren. `deploys settings list` nennt die Dateien, die mitreisen. Nicht mit reisen [Deploy-Hooks](https://deploycenter.app/de/docs/glossary/#deploy-hook-plattform), Webhook-URLs, eigene Anmeldeseiten, Guthaben-Konten, Claude-Konten, Team-Repos und das Journal.

## 2. Auf dem neuen Mac

```
deploys settings diff ~/Desktop/deploys-settings.json          # Feld für Feld, was sich ändern würde
deploys settings import ~/Desktop/deploys-settings.json --yes   # schreiben (die alten Dateien bleiben als .bak)
deploys journal restore /Volumes/Backup/deploys/<file>          # was sich ändern würde; --yes setzt sie ein
```

Eine Datei, in der etwas wie ein Schlüssel oder Token aussieht, wird ausgelassen oder abgelehnt. Bei einer Journal-Kopie wird die Kette geprüft; das vorhandene Journal wird gesichert, bevor es ersetzt wird.

## 3. Neu anmelden

```
deploys where              # Konfig-Ordner, Version, wer wo angemeldet ist
deploys doctor --text      # was fehlt, mit der Lösung für jedes
pbpaste | deploys vercel set-key   # ein Schlüssel in den Schlüsselbund, von stdin gelesen
```

Schlüssel bleiben im Schlüsselbund jedes Macs, also meld dich bei den Anbieter-CLIs neu an (`vercel login`, `gh auth login`) oder speichere jeden Schlüssel mit seinem `set-key`-Befehl. In der Mac-App macht Einstellungen → Plattformen & Konten dasselbe. Schlüssel kommen nie auf eine Befehlszeile.

## 4. Was sonst neu zu machen ist

- Hintergrund-Jobs gelten je Mac: Schalt die wieder ein, die du genutzt hast, etwa `deploys guard schedule on` oder `deploys tasks schedule on`.
- Die iPhone-App: unter Einstellungen → iPhone neu verbinden.
- Im Team trägt die gemeinsame `deploy-center.json` im Repo die Regeln schon; siehe [Team-Modus](https://deploycenter.app/de/docs/team/).

## Fragen

### Enthält der Export meine Schlüssel?

Nein. Schlüssel liegen im Schlüsselbund und werden nie in die Datei geschrieben; eine Datei, die etwas enthält, das wie einer aussieht, bleibt draußen.

### Ist das Journal im Export?

Nein. Zieh es mit `deploys journal backup` und `deploys journal restore` um, das seine Kette prüft.

### Kann ich einen Import rückgängig machen?

Ja. Jede Datei, die er ersetzt, bleibt daneben als `.bak`-Kopie. `deploys settings backup` hält außerdem datierte Kopien.
