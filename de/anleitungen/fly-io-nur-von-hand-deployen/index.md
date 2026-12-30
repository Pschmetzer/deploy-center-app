<!-- https://deploycenter.app/de/anleitungen/fly-io-nur-von-hand-deployen/ · 2026-12-30 · made by scripts/build-docs.py -->

# fly deploy nicht mehr bei jedem Push laufen lassen

Bei einem Push deployt ein Workflow in deinem Repository oder Flys [GitHub-Anbindung](https://fly.io/changelog/experimental-deployments-api/) im Dashboard. Ersetze den Auslöser `push` des Workflows durch `workflow_dispatch` und schalte [Auto-Deploy](https://community.fly.io/t/auto-deploy-on-push-to-github/22306) in den Deployment-Einstellungen der App im Dashboard aus.

## 1. Auslöser des Workflows ändern

Der von Fly.io beschriebene Workflow ist `.github/workflows/fly.yml` mit dem Auslöser `push`. Ersetze ihn:

```
on:
  workflow_dispatch:
```

Der Rest des Jobs bleibt. Starte ihn mit **Run workflow** im Reiter Actions oder mit `gh workflow run fly.yml`. Die Datei muss im Standard-Branch liegen.

## 2. Oder vom eigenen Rechner deployen

```
fly deploy
```

Das liefert den Code aus deinem Ordner aus. Prüfe vorher den Branch und ziehe den neuesten Stand.

Mit [Deploy Center](https://deploycenter.app/de/) startet `deploys fly deploy <app> --yes` die laufenden Machines neu; neuen Code liefert das nicht aus.

**Nachteile.** Eine gemergte Änderung ist erst live, wenn jemand deployt. Ein Deploy vom Laptop liefert aus, was gerade in dem Ordner liegt.

## Wieder einschalten

Trage den Auslöser `push` wieder in den Workflow ein oder schalte Auto-Deploy im Dashboard wieder ein.

## Fragen

### Gibt es bei Fly.io einen Auto-Deploy-Schalter?

Ja, wenn die App im Dashboard mit GitHub verbunden ist: Schalte Auto-Deploy in den Deployment-Einstellungen der App im Dashboard aus. Bei einem Workflow änderst du den Auslöser.

### Soll ich den Deploy-Token löschen?

Dafür nicht. Ein Lauf von Hand braucht ihn weiterhin.

### Welchen Code deployt ein Lauf von Hand?

Den Commit des Branches, den du beim Start wählst.
