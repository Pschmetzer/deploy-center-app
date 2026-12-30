<!-- https://deploycenter.app/de/vergleich/geplante-deploys-vergleich/ · 2026-12-30 · made by scripts/build-docs.py -->

# Geplante Deploys: Cron, GitHub Actions oder deploys schedule

Cron mit einem Deploy-Hook ist am kleinsten und prüft nichts. Ein GitHub-Actions-Zeitplan läuft ohne deinen Mac, stoppt aber nach 60 Tagen ohne Aktivität. `deploys schedule` läuft auf deinem Mac und wendet CI-, Fenster- und Budget-Regeln an, aber nur, solange dieser Mac den Job ausführt.

## Nebeneinander

|  | Cron und ein Deploy-Hook | GitHub Actions `schedule:` | `deploys schedule` |
| --- | --- | --- | --- |
| Läuft wo | Auf jedem Rechner mit Cron | Auf GitHubs Runnern | Auf deinem Mac (launchd oder eine Cron-Zeile) |
| Was es deployt | Was der Hook baut | Was dein Workflow tut, zum Beispiel `deploy-changed --yes` | Was sich geändert hat: `deploy-changed --yes` |
| Nur bei grünem CI | Nein | Du ergänzt `--when-green` | `--when-green` |
| Deploy-Freeze | Nein | Die Fenster-Datei ist nicht Teil des Runners, außer du ergänzt sie | `window.json` gilt |
| Budget-Stopp | Nein | Schreibst du selbst | `deploys budget set` gilt |
| Wann es stoppt | Wenn der Rechner aus ist | Nach 60 Tagen ohne Aktivität im Repository schaltet GitHub ihn ab | Wenn der Mac aus ist oder der Job entfernt wird |
| Zu schützendes Geheimnis | Die Hook-URL | Repository-Secrets | Schlüssel im Schlüsselbund oder in der Umgebung |

## Was du nimmst

- **Ein Projekt, ein Anbieter, keine Prüfungen:** Cron und ein Hook genügen.
- **Kein Mac im Spiel, ein Team-Repository:** ein Workflow. Führe ihn einmal von Hand aus und lies das Log. Behalte ihn im Auge, denn GitHub stoppt geplante Workflows in ruhigen Repositories.
- **Dein eigener Mac, mit Regeln:** `deploys schedule daily 09:00 --when-green`. Richte es mit der Anleitung zum [täglichen Deploy](https://deploycenter.app/de/anleitungen/taeglicher-deploy-nach-zeitplan/) ein.

**Was du auch nimmst: Schalte Push-Builds beim Anbieter ab.** Sonst deployen Pushes zusätzlich von selbst, und der Zeitplan ist nur ein weiterer Deploy. `deploys triggers` listet Builds, die niemand von hier gestartet hat.

## Fragen

### Deployt Deploy Center standardmäßig nach Zeitplan?

Nein. Einen Zeitplan richtest du mit `deploys schedule` oder einem Workflow ein.

### Was hat die meisten Prüfungen eingebaut?

`deploys schedule`, denn CI-Gate, Deploy-Fenster, Hooks und Budget gehören zu `deploy-changed`. In einem Workflow ergänzt du sie selbst.

### Was übersteht einen zugeklappten Laptop?

Ein Workflow oder Cron auf einem Server. Der Job von `deploys schedule` lebt auf dem Mac, der ihn eingerichtet hat.

### Kann ich sie kombinieren?

Ja. Die CLI läuft in einem GitHub-Actions-Workflow, so bekommst du einen Runner-Zeitplan mit derselben `--when-green`-Regel.
