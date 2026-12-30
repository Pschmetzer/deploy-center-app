<!-- https://deploycenter.app/de/anleitungen/github-actions-minuten-pro-workflow/ · 2026-12-30 · made by scripts/build-docs.py -->

# GitHub-Actions-Minuten pro Repo und Workflow

`deploys ci-minutes` liest die GitHub-Actions-Läufe der Repos deiner Projekte und zählt die Minuten je Repo und je Workflow der letzten 30 Tage zusammen, die meisten zuerst, mit den fehlgeschlagenen Läufen. Mit `--price` setzt es Kosten daneben. Es bricht nichts ab und startet nichts neu.

## 1. Aufrufen

```
deploys ci-minutes
deploys ci-minutes --days 7
deploys ci-minutes --repo acme/shop
deploys ci-minutes --price 0.008     # GitHubs Linux-Runner, USD pro Minute
deploys ci-minutes --json
```

Die Antwort sieht so aus (erfundene Repos und Workflows; die Ausgabe ist englisch):

```
GitHub Actions, last 30 days: 1284 min in 312 runs  $10.27
  acme/shop  1102 min, 268 runs, 14 failed  $8.82
    Tests  744 min, 186 runs, 4 min each, 9 failed  $5.95
    E2E  298 min, 41 runs, 7.3 min each, 5 failed  $2.38
    Lint  60 min, 41 runs, 1.5 min each  $0.48
  acme/docs  182 min, 44 runs  $1.46
    Build docs  182 min, 44 runs, 4.1 min each  $1.46
Minutes are an estimate by the wall clock, from start to end of each run, rounded up: parallel jobs count once, so GitHub can bill more. Public repos and the free minutes of a plan are not billed.
```

## 2. Wie es zählt

Für jedes GitHub-Repo deiner Projekte, oder jedes `--repo`, das du nennst, fragt es `gh` nach den Workflow-Läufen, die im Zeitraum starteten, bis zu 500 je Repo. Die Minuten eines Laufs reichen von seinem Start bis zu seiner letzten Änderung, je Lauf aufgerundet, wie GitHub abrechnet. Fehlgeschlagene und abgelaufene Läufe zählen mit und werden genannt.

Es ist eine Schätzung, nicht die Rechnung: Öffentliche Repos und die Freiminuten eines Tarifs kosten nichts, und größere Runner kosten mehr als der Linux-Preis. Ein Repo, dessen Läufe sich nicht lesen lassen (Actions aus oder kein Zugriff), steht als nicht lesbar da.

## 3. Den teuersten Workflow kürzen

Zwei Einstellungen in der Workflow-Datei sparen oft am meisten. Brich einen Lauf ab, wenn ein neuerer Push auf denselben Branch einen startet, und lass Läufe für Änderungen aus, die keine brauchen:

```
concurrency:
  group: ${{ github.workflow }}-${{ github.ref }}
  cancel-in-progress: true

on:
  push:
    paths-ignore:
      - "docs/**"
      - "**.md"
```

Ruf `deploys ci-minutes` eine Woche später wieder auf, um den Unterschied zu sehen. Für die Build-Minuten bei den Anbietern siehe [was jeder Pull Request an Build-Minuten kostet](https://deploycenter.app/de/anleitungen/build-minuten-pro-pull-request/).

## 4. In der Mac-App und für Agenten

Die Mac-App zeigt „GitHub-Actions-Minuten“ im Kosten-Fenster; „Prüfen“ führt dieselbe Abfrage aus. Ein KI-Agent mit dem [MCP-Server](https://deploycenter.app/de/docs/integrations/mcp/) fragt mit `deploys_ci_minutes`.

## Fragen

### Bricht deploys ci-minutes etwas ab oder startet es etwas?

Nein. Es liest die Läufe und zeigt an. Es bricht nichts ab und startet nichts neu, und nichts startet einen Build, einen Deploy oder einen Rollback ohne Klick oder einen Befehl mit `--yes`.

### Was braucht es?

Die GitHub-Kommandozeile `gh`, angemeldet, mit Zugriff auf die Repos.

### Sind die Kosten meine GitHub-Rechnung?

Nein, eine Schätzung: die Minuten mal dem Preis, den du angibst. Öffentliche Repos und die Freiminuten eines Tarifs rechnet GitHub nicht ab.

### Warum ist ein Repo nicht lesbar?

Actions ist dort aus, oder dein `gh`-Login hat keinen Zugriff auf seine Läufe.
