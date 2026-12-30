<!-- https://deploycenter.app/de/anleitungen/azure-static-web-apps-nur-von-hand-deployen/ · 2026-12-30 · made by scripts/build-docs.py -->

# Azure Static Web Apps nicht mehr bei jedem Push deployen

Azure Static Web Apps deployt über eine Workflow-Datei in deinem Repository. Ersetze die Auslöser `push` und `pull_request` durch `workflow_dispatch` und ändere die `if`-Zeile des Jobs, sonst wird der Lauf von Hand übersprungen.

Die Datei liegt in `.github/workflows/` und heißt etwa `azure-static-web-apps-<name>.yml`.

## 1. Auslöser ändern

```
on:
  workflow_dispatch:
```

## 2. Job-Bedingung ändern

Der erzeugte Job läuft nur bei Pushes und Pull Requests:

```
if: github.event_name == 'push' || (github.event_name == 'pull_request' && github.event.action != 'closed')
```

Nur mit dem Hand-Auslöser ist das nie wahr. Entferne die Zeile beim Job für Build und Deploy. Entferne auch den Job zum Schließen von Pull Requests: Ohne den Auslöser `pull_request` hat er nichts zu schließen.

## 3. Deployen

Klicke im Reiter Actions auf **Run workflow** oder starte `gh workflow run <datei>`. Der Job führt dann den Upload-Schritt aus. Die Datei muss im Standard-Branch liegen.

**Nachteile.** Pull Requests bekommen keine Preview-Umgebung mehr. Willst du Previews behalten, lass den Auslöser `pull_request` und den Close-Job, entferne nur `push` und setze beim Build-Job `if: github.event_name == 'workflow_dispatch' || (github.event_name == 'pull_request' && github.event.action != 'closed')` (siehe [Build-Konfiguration](https://learn.microsoft.com/en-us/azure/static-web-apps/build-configuration)).

## Wieder einschalten

Stelle die Workflow-Datei aus Git wieder her.

## Fragen

### Ändert sich etwas bei Azure?

Nein. Nur die Workflow-Datei in deinem Repository ändert sich.

### Geht auch nur für bestimmte Ordner?

Ja. Microsoft beschreibt `paths` unter `push` und `pull_request` für Monorepos.

### Betrifft das den Token?

Nein. Der Workflow nutzt weiter dasselbe Secret.
