<!-- https://deploycenter.app/de/anleitungen/taeglicher-deploy-nach-zeitplan/ · 2026-12-30 · made by scripts/build-docs.py -->

# Einmal am Tag nach Zeitplan deployen

Führe `deploys schedule daily 09:00 --when-green` auf deinem Mac aus. Es richtet einen Job ein (launchd oder eine Cron-Zeile), der einmal täglich `deploy-changed --yes` ausführt. Ohne Mac macht ein GitHub-Actions-Workflow dasselbe auf einem Runner.

## 1. Sieh nach, bevor du planst

```
deploys changed                       # was live gehen würde
deploys deploy-changed --when-green   # die Liste mit CI-Urteilen; startet nichts
```

Führe das einige Tage von Hand aus. Entspricht die Liste deiner Erwartung, plane es.

## 2. Auf deinem Mac

```
deploys schedule daily 09:00 --when-green   # einmal täglich um 09:00, nur grüne Commits
deploys schedule status                     # ist es eingerichtet, und mit welchen Argumenten
deploys schedule off                        # entfernen
```

Der Job führt `deploys deploy-changed --yes` mit den Optionen aus, die du angegeben hast, über launchd, oder gibt die Cron-Zeile aus. Es gelten dieselben Regeln wie bei einem Deploy von Hand: Das [Deploy-Fenster](https://deploycenter.app/de/anleitungen/deploy-freeze-freitag/) kann ihn ablehnen, deine `pre-deploy`- und `post-deploy`-Hooks laufen darum herum, und ein Budget aus `deploys budget set` hält ihn an, bevor er darüber geht.

Der Job lebt auf diesem Mac. Für einen Zeitplan, der nicht von einem Rechner abhängt, nimm einen Workflow.

## 3. Aus GitHub Actions

Die Datei `examples/daily-deploy.yml` im Repository läuft jeden Werktag und deployt alles mit Commits, die nicht live sind. Von Hand gestartet zeigt sie nur die Liste. Sie braucht `gh`, angemeldet über `GH_TOKEN`, das Token deines Anbieters (zum Beispiel `VERCEL_TOKEN` oder `RENDER_API_KEY`) und das CLI-Release-Tarball. Führe sie einmal von Hand aus und lies das Log, bevor du ihr vertraust. Siehe [Deploy aus CI](https://deploycenter.app/de/docs/ci/) und [die GitHub-Actions-Anleitung](https://deploycenter.app/de/anleitungen/vercel-aus-github-actions-deployen/).

**Geplante Workflows stoppen nach 60 Tagen.** GitHub schaltet einen `schedule:`-Workflow ab, wenn im Repository 60 Tage lang nichts passiert ist. Ein Repository, in das niemand pusht, ist genau das; der Workflow meldet sich, wenn er fehlschlägt, und du solltest ihn ab und zu prüfen.

## 4. Halte einen täglichen Deploy sicher

1. Ergänze `--when-green`, damit ein roter Commit bis morgen wartet: [nur bei grünem CI deployen](https://deploycenter.app/de/anleitungen/nur-bei-gruenem-ci-deployen/).
2. Ergänze eine Gesundheitsprüfung, die zurückrollt: [automatischer Rollback](https://deploycenter.app/de/anleitungen/automatischer-rollback-nach-deploy/).
3. Schalte Auto-Deploy beim Anbieter ab, sonst deployen Pushes zusätzlich von selbst. `deploys triggers` listet Builds, die niemand von hier gestartet hat.

## 5. Bereitlegen statt starten

Du willst die Liste am Morgen ohne einen Deploy, der von selbst startet? `deploys prepare` läuft zu einer festen Zeit, prüft seine Bedingungen und speichert, was live gehen würde. Es startet nichts, außer der Eintrag wurde mit `--yes` gespeichert; dann geht es mit denselben Filtern weiter zu `deploy-changed --yes`.

```
deploys prepare on 08:30 --weekdays --when-green --no-freeze   # jeden Werktagmorgen prüfen, nichts starten
deploys prepare show                                          # was bereitliegt, und der Befehl, der es startet
deploys prepare status
deploys prepare off
```

Mit `--no-freeze` tut ein Lauf in einem geschlossenen Deploy-Fenster nichts und nutzt nie `--force`. Mit `--when-green` zählen nur Commits, deren CI bestanden hat. `deploys agenda` zeigt die nächsten Läufe: [alles Geplante](https://deploycenter.app/de/anleitungen/geplante-deploys-und-zeitzonen/).

## Fragen

### Deployt Deploy Center standardmäßig nach Zeitplan?

Nein. Es deployt, wenn du Deploy drückst oder einen `deploys`-Befehl ausführst. Die tägliche Erinnerung in den Einstellungen ist nur eine Benachrichtigung, und nur wenn etwas wartet. Einen geplanten Deploy richtest du selbst ein.

### Kann ich nur werktags deployen?

Ein Deploy-Fenster kann Wochenenden sperren, siehe die Freeze-Anleitung. Das GitHub-Actions-Beispiel läuft werktags.

### Was passiert, wenn das Fenster einen Deploy ablehnt?

Der Job startet in einem geschlossenen Fenster keine Production-Deploys, außer ihm wurde `--force` mit einem Grund gegeben.

### Wie stoppe ich ihn?

`deploys schedule off` entfernt den Job.
