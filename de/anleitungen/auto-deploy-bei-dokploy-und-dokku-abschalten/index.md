<!-- https://deploycenter.app/de/anleitungen/auto-deploy-bei-dokploy-und-dokku-abschalten/ · 2026-12-30 · made by scripts/build-docs.py -->

# Auto-Deploy bei Dokploy und Dokku abschalten

Öffne bei Dokploy den Dienst, gehe zu **Settings → Source** und schalte **Autodeploy** aus; Webhooks werden dann abgelehnt. Dokku deployt bei `git push` an Dokku, ein Deploy passiert also nur, wenn etwas pusht.

## Dokploy

1. Öffne den Dienst.
2. Gehe zu **Settings → Source**.
3. Schalte **Autodeploy** aus.

Ein Webhook deines Git-Anbieters oder deiner Registry bekommt dann "Automatic deployments are disabled" zur Antwort. Du kannst den Webhook auch im Repository entfernen. Deploye aus dem Dokploy-Dashboard, wann du willst.

## Dokku

Dokku deployt, wenn ein Commit auf das [Git-Remote](https://dokku.com/docs/deployment/methods/git/) der App gepusht wird:

```
git push dokku main:master
```

Macht das ein CI-Job, stelle seinen Auslöser auf von Hand um, etwa `workflow_dispatch` bei GitHub. Pushst nur du, ist nichts abzuschalten.

**Nachteile.** Der Server führt aus, was zuletzt deployt wurde, nicht den Stand des Hauptbranches.

## CapRover

CapRover baut bei einem Push nur, wenn etwas es aufruft: ein Git-Webhook, den du im Repository angelegt hast, oder ein CI-Job mit dem [Deployment-Token](https://caprover.com/docs/deployments/ci-cd) der App. Entferne diesen Aufrufer:

- **Webhook:** Lösche ihn in den Webhook-Einstellungen des Repositorys bei GitHub oder GitLab.
- **CI-Job:** Stelle den Auslöser auf von Hand um, etwa `workflow_dispatch` bei GitHub.

Soll gar kein CI mehr deployen, schalte das App-Token im Reiter **Deployment** der App ab. Über das Dashboard kannst du weiter deployen.

## Wieder einschalten

Schalte **Autodeploy** in Dokploy wieder ein oder stelle den Auslöser des CI-Jobs wieder her.

## Fragen

### Kann der Webhook bleiben?

Ja. Ist Autodeploy aus, lehnt Dokploy ihn ab, der Anbieter zeigt dann womöglich fehlgeschlagene Zustellungen.

### Holt Dokku selbst von GitHub?

Ein Push deployt. `git:sync` holt aus einem Repository, wenn du es aufrufst.

### Verwaltet Deploy Center diese Anbieter?

Nein. Weder Dokploy noch Dokku ist ein Anbieter in Deploy Center. Deploye in deren eigenem Dashboard oder auf der Kommandozeile.
