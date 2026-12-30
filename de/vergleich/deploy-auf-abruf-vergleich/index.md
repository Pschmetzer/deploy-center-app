<!-- https://deploycenter.app/de/vergleich/deploy-auf-abruf-vergleich/ · 2026-12-30 · made by scripts/build-docs.py -->

# Deploy auf Abruf: Hook, CLI, Actions oder Deploy Center

Sind Push-Builds aus, brauchst du einen Weg zum Ausliefern. Ein Deploy-Hook ist der kleinste, der Button oder die CLI des Anbieters braucht nichts Zusätzliches, GitHub Actions ergänzt Auslöser wie ein Label, und Deploy Center ergänzt eine Liste dessen, was wartet, CI- und Fenster-Prüfungen und einen Rollback.

## Die vier Wege

|  | Deploy-Hook | Button oder CLI des Anbieters | GitHub Actions | Deploy Center |
| --- | --- | --- | --- | --- |
| Einrichtung | Hook anlegen, URL aufrufen | Nichts Zusätzliches | Eine Workflow-Datei und Secrets | App oder CLI installieren |
| Zeigt, was wartet | Nein | Die eigene Deploy-Liste des Anbieters | Nur, was du einbaust | Ja, je Projekt, anbieterübergreifend |
| CI-Gate | Nein | Die eigene CI-Einstellung des Anbieters, falls vorhanden | Schreibst du selbst | `--when-green` |
| Deploy-Freeze | Nein | Nein | Schreibst du selbst | `window.json` |
| Rollback-Prüfung | Nein | Ein manueller Rollback | Schreibst du selbst | `deploys verify` |
| Läuft wo | Überall, wo eine URL aufgerufen werden kann | Im Dashboard deines Anbieters oder im Terminal | Auf GitHubs Runnern | Auf deinem Mac oder als CLI unter Linux und in CI |
| Zu schützendes Geheimnis | Die Hook-URL | Dein Login oder Token beim Anbieter | Repository-Secrets | Schlüssel im Schlüsselbund oder in der Umgebung |

## Deploy-Hook

Ein Deploy-Hook ist eine URL, die einen Build startet, wenn du sie aufrufst. Er funktioniert bei jedem Anbieter, der einen hat, und braucht keine Software. Die URL ist ein Geheimnis: Wer sie hat, kann einen Build starten. Er sagt nichts darüber, was wartet, und hat keine eigenen Prüfungen. Siehe [Deploy-Hooks für jeden Anbieter](https://deploycenter.app/de/anleitungen/deploy-hooks-fuer-jeden-hoster/).

## Button oder CLI des Anbieters

Render hat Manual Deploy, Vercel hat seine CLI; jeder Anbieter hat etwas Eigenes. Das ist die richtige Wahl für ein oder zwei Projekte bei einem Anbieter. Bei mehreren Projekten bei mehreren Anbietern besuchst du mehrere Dashboards, um herauszufinden, was zurückliegt.

## GitHub Actions

Ein Workflow kann einen Hook aufrufen, wenn ein Pull Request ein Label bekommt, oder einmal am Tag deployen. Er läuft ohne deinen Mac und lässt sich als Code prüfen. Die Prüfungen schreibst du selbst, und geplante Workflows stoppen nach 60 Tagen ohne Aktivität im Repository. Siehe [Aus GitHub Actions auf Vercel deployen](https://deploycenter.app/de/anleitungen/vercel-aus-github-actions-deployen/).

## Deploy Center

Deploy Center listet die wartenden Commits und Pull Requests je Projekt, deployt, wenn du klickst oder einen Befehl mit `--yes` ausführst, und bietet die Prüfungen, die die anderen Wege dir überlassen: [CI muss grün sein](https://deploycenter.app/de/anleitungen/nur-bei-gruenem-ci-deployen/), ein [Deploy-Freeze](https://deploycenter.app/de/anleitungen/deploy-freeze-freitag/), ein [automatischer Rollback](https://deploycenter.app/de/anleitungen/automatischer-rollback-nach-deploy/). Es ist eine Mac-App und eine Bash-CLI; die App selbst braucht macOS 15 oder neuer, die CLI läuft auch unter Linux und in CI.

**Du kannst sie mischen.** Deploy Center ruft auch Deploy-Hooks für Anbieter auf, die nichts anderes bieten, und die CLI läuft in einem GitHub-Actions-Workflow.

## Fragen

### Was ist die kleinste Einrichtung?

Ein Deploy-Hook und curl. Er hat keine Prüfungen und zeigt nichts darüber, was wartet.

### Kann ich Deploy Center ohne Mac nutzen?

Die CLI ist Bash und läuft unter Linux, WSL und in CI. Die App und die Widgets brauchen macOS.

### Ist ein Deploy-Hook weniger sicher?

Er ist wie jede geheime URL: Halte ihn aus dem Repository und aus Logs heraus und erneuere ihn, wenn er durchsickert.

### Was nehme ich bei vielen Projekten?

Ein Werkzeug, das auflistet, was bei allen wartet; bei den anderen Wegen besteht der Aufwand darin, jedes Projekt einzeln anzusehen.
