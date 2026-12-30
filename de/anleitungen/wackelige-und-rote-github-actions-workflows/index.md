<!-- https://deploycenter.app/de/anleitungen/wackelige-und-rote-github-actions-workflows/ · 2026-12-30 · made by scripts/build-docs.py -->

# Wackelige und rote GitHub-Actions-Workflows, über alle Repos

`deploys ci-health` liest die Workflow-Läufe auf dem Standard-Branch jedes Repos deiner Projekte der letzten 14 Tage. Je Workflow zeigt es, ob er gerade rot ist und seit wann, den Anteil der Läufe, die bestanden, und die wackeligen Läufe: ein Fehlschlag auf einem Commit, der später auf demselben Commit bestand. Rote zuerst. Es startet nichts neu und bricht nichts ab.

## 1. Aufrufen

```
deploys ci-health
deploys ci-health --days 30
deploys ci-health --repo acme/shop
deploys ci-health --markdown     # eine Tabelle für ein Issue oder einen Chat
deploys ci-health --json
```

Die Antwort sieht so aus (erfundene Repos und Workflows; die Ausgabe ist englisch):

```
CI on the default branches, last 14 days: 1 red now, 6 flaky runs
  acme/shop (main)
    RED    E2E  71.4% of 28 passed, 5 flaky, red for 9h: https://github.com/acme/shop/actions/runs/1234
    green  Tests  96.4% of 56 passed, 1 flaky
    green  Lint  100% of 56 passed
  acme/docs (main)
    green  Build docs  100% of 12 passed
```

Bei einem roten Workflow endet der Befehl mit Exit 1, passt also in ein Skript; `--exit-zero` behält 0. `--days` nimmt 1 bis 90.

## 2. Wie es zählt

Für jedes GitHub-Repo deiner Projekte, oder jedes `--repo`, das du nennst, fragt es `gh` nach den Läufen auf dem Standard-Branch im Zeitraum, bis zu 300 je Repo. Nur fertige Läufe zählen: ein Erfolg oder ein Fehlschlag, eine Zeitüberschreitung oder ein Startfehler. Abgebrochene und übersprungene Läufe bleiben draußen.

- **Gerade rot**: Der letzte fertige Lauf schlug fehl. Seit ist der erste Fehlschlag nach dem letzten Erfolg.
- **Erfolgsquote**: der Anteil der fertigen Läufe, die bestanden.
- **Wackelig**: ein fehlgeschlagener Lauf, dessen Commit später im selben Workflow bestand, meist eine Wiederholung. Der Code hat sich nicht geändert, also der Test oder der Runner.

## 3. Was du damit machst

Ein Workflow, der seit Stunden auf dem Standard-Branch rot ist, blockiert alle, die danach mergen. Öffne den Link des letzten Laufs und behebe ihn zuerst. Ein Workflow mit vielen wackeligen Läufen kostet Minuten und Vertrauen: Such den Test, der ab und zu scheitert, und stell ihn unter Quarantäne oder behebe ihn, statt bis Grün zu wiederholen.

Wenn du vom Standard-Branch deployst, lass einen Deploy auf grünes CI warten: siehe [nur bei grünem CI deployen](https://deploycenter.app/de/anleitungen/nur-bei-gruenem-ci-deployen/). Für die Minuten, die die Läufe kosten, siehe [GitHub-Actions-Minuten pro Repo und Workflow](https://deploycenter.app/de/anleitungen/github-actions-minuten-pro-workflow/).

## 4. In der Mac-App und für Agenten

In der Mac-App hat die Befehlspalette „CI-Zustand kopieren (Markdown)“: Es kopiert die Tabelle und sagt, was rot ist. Ein KI-Agent mit dem [MCP-Server](https://deploycenter.app/de/docs/integrations/mcp/) fragt mit `deploys_ci_health`.

## Fragen

### Startet deploys ci-health etwas neu?

Nein. Es liest die Läufe und zeigt an. Es startet nichts neu und bricht nichts ab, und nichts startet einen Build, einen Deploy oder einen Rollback ohne Klick oder einen Befehl mit `--yes`.

### Was braucht es?

Die GitHub-Kommandozeile `gh`, angemeldet, mit Zugriff auf die Repos.

### Warum nur der Standard-Branch?

Dort schadet ein roter Workflow allen. Branches von Pull Requests sind rot, solange daran gearbeitet wird, und das ist normal.

### Warum ist ein Repo nicht lesbar?

Actions ist dort aus, oder dein `gh`-Login hat keinen Zugriff auf seine Läufe.
