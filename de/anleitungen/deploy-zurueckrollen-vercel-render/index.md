<!-- https://deploycenter.app/de/anleitungen/deploy-zurueckrollen-vercel-render/ · 2026-12-30 · made by scripts/build-docs.py -->

# Einen schlechten Deploy bei Vercel oder Render zurückrollen

Bei Vercel öffnest du **Deployments**, wählst das letzte gute Produktions-Deployment und nimmst **Instant Rollback**, oder du führst `vercel rollback` aus. Bei Render öffnest du den Service, suchst den letzten guten Deploy und rollst auf ihn zurück. Danach prüfst du die Seite.

Ein Rollback lässt Produktion auf ein Deployment zeigen, das schon gebaut ist; es wird also nichts neu gebaut, und es geht schnell. Datenbank-Migrationen und Änderungen an Umgebungsvariablen macht es nicht rückgängig.

## Vercel

1. Öffne das Projekt, dann **Deployments**.
2. Wähle das letzte Produktions-Deployment, das funktioniert hat, und nimm **Instant Rollback** aus seinem Menü.

Im Terminal tut `vercel rollback` dasselbe. Nach einem Rollback kann Vercel aufhören, neue Produktions-Deployments automatisch deinen Domains zuzuweisen, bis du wieder eines beförderst (Promote). Lies also, was das Dashboard sagt, bevor du den Fix pushst.

## Render

1. Öffne den Service im Render-Dashboard.
2. Such den letzten Deploy, der funktioniert hat, und rolle auf ihn zurück.

Render hat dafür auch einen Aufruf in seiner API. Mit eingeschaltetem Auto-Deploy deployt der nächste Push wieder; schalte es also ab oder repariere nach vorn, bevor du dich darauf verlässt, dass der Rollback hält.

## Danach die Seite prüfen

Ein Rollback, den du nicht getestet hast, ist eine Vermutung. Frag die Seite, nicht das Dashboard: die Startseite, einen Pfad, der deine Datenbank berührt, und deine Health-Route.

## Zurückrollen mit Deploy Center

[Deploy Center](https://deploycenter.app/de/) hat in der App einen Rollback-Knopf. In der CLI geht `deploys rollback <projekt>` auf den Deploy vor dem Live-Deploy zurück, bei den [Hosts, die zurückrollen können](https://deploycenter.app/de/docs/hosts/) (nicht alle); `--dry-run` zeigt vorher, welcher Deploy das wäre (ID, Commit, Alter) und was jetzt live ist, und rollt nichts zurück. `deploys verify <projekt> --path /health` fragt die Seite nach einem Deploy und rollt bei einem 5xx von selbst zurück; `--no-rollback` meldet nur. Siehe [sichere Deploys](https://deploycenter.app/de/docs/safe-deploy/) und die [Anleitung zum automatischen Rollback](https://deploycenter.app/de/anleitungen/automatischer-rollback-nach-deploy/).

```
deploys rollback mein-projekt --dry-run   # wohin es zurückginge; startet nichts
deploys rollback mein-projekt             # fragt vorher (--yes in Skripten)
deploys verify mein-projekt --path /health --no-rollback   # danach die Seite fragen
```

## Fragen

### Baut ein Rollback meine App neu?

Nein. Er lässt Produktion auf ein Deployment zeigen, das schon gebaut ist, deshalb geht es schnell.

### Macht ein Rollback eine Datenbank-Migration rückgängig?

Nein. Migrationen und Änderungen an Umgebungsvariablen bleiben, wie sie sind.

### Kann ein Push meinen Rollback rückgängig machen?

Bei Render mit eingeschaltetem Auto-Deploy deployt der nächste Push wieder. Bei Vercel sieh nach einem Rollback ins Dashboard: Produktions-Domains brauchen eventuell ein Promote, bevor ihnen wieder neue Deployments zugewiesen werden.

### Kann Deploy Center von selbst zurückrollen?

Ja. deploys verify fragt die Seite nach einem Deploy und rollt bei einem 5xx zurück, außer du gibst --no-rollback mit.
