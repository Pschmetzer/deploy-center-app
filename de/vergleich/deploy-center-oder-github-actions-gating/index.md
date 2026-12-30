<!-- https://deploycenter.app/de/vergleich/deploy-center-oder-github-actions-gating/ · 2026-12-30 · made by scripts/build-docs.py -->

# Deploys absichern: GitHub Actions oder Deploy Center

Ein Workflow ist Code, den du schreibst und prüfst, und er läuft auf den Runnern von GitHub. Deploy Center liefert die Prüfungen fertig und läuft auf deinem Mac oder als CLI in CI. Die Schranken sind dieselben Ideen, die Wahl ist also, wer sie schreibt und pflegt.

## Die Schranken nebeneinander

|  | GitHub-Actions-Workflow | Deploy Center |
| --- | --- | --- |
| CI muss grün sein | Du schreibst es mit `needs` oder einer Check-Abfrage | `--when-green`: Grün oder keine Checks gehen, Ausstehendes wird abgewartet, Rot übersprungen |
| Deploy-Freeze | Du schreibst es | `window.json`; `--force` mit Grund wird im Journal festgehalten |
| Kostenbremse | Du schreibst es | `deploys budget set 50` stoppt `deploy-changed --yes` über dem Budget |
| Risiko | Du schreibst es | `deploys risk`: Migrationen, Lockfiles, Konfiguration, Größe |
| Rollback-Prüfung | Du schreibst es | `deploys verify`: 5xx bei allen drei Versuchen rollt zurück |
| Zeigt, was wartet | Nur, was du einbaust | `deploys changed` über Anbieter hinweg |
| Läuft wo | Auf GitHubs Runnern | Auf deinem Mac oder als CLI unter Linux und in CI |
| Geheimnisse | Repository-Secrets | Schlüsselbund oder Umgebung |

## Sie lassen sich verbinden

Das Repository liefert eine GitHub Action, `integrations/action`, die `deploys changed` in einem Workflow ausführt. Sie deployt nur, wenn der Workflow `deploy: true` setzt, und nimmt die Schranken als Eingaben: `when-green`, `max-cost`, `fail-on-risk` und `dry-run`. Ein Workflow kann also den Auslöser behalten (ein Label, einen Zeitplan) und die Prüfungen von Deploy Center nutzen.

## Worauf du im Workflow achtest

- Geplante Workflows stoppen nach 60 Tagen ohne Aktivität im Repository.
- Mit `deploy: true` lehnt die Action `pull_request_target`, `workflow_run` und `issue_comment` ab, sofern du es nicht erlaubst, da sie mit Secrets für Ereignisse laufen, die jeder auslösen kann.
- Pinne die Action auf einen Tag oder einen vollen Commit-SHA, nicht auf `main`.

## Wie du wählst

Ein Anbieter, eine Pipeline, die du ohnehin als Code prüfst: ein Workflow. Mehrere Anbieter und ein Mac, an dem du arbeitest: Deploy Center. Beides: die Action. Die anderen Wege, einen Deploy zu starten, stehen in [Deploy auf Abruf im Vergleich](https://deploycenter.app/de/vergleich/deploy-auf-abruf-vergleich/).

## Fragen

### Deployt die Action standardmäßig?

Nein. `deploy` ist standardmäßig false. Sie berichtet, bis ein Workflow es setzt.

### Kann ich es ohne Deploy ausprobieren?

Ja. `dry-run: true` schreibt den Plan in die Job-Zusammenfassung und startet nichts.

### Blockiert die App bei rotem CI?

Nein. In der App zeigt rotes CI "CI is red" und Deploy startet trotzdem; nimm die CLI, wo die Regel gelten muss.
