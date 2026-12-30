<!-- https://deploycenter.app/de/anleitungen/alle-hintergrund-jobs-und-ihre-schalter/ · 2026-12-30 · made by scripts/build-docs.py -->

# Alle Hintergrund-Jobs von Deploy Center in einer Liste, jeder mit Schalter

Deploy Center kann auf deinem Mac Jobs laufen lassen, während du weg bist, und du solltest wissen, welche an sind. `deploys jobs` listet sie in einer Tabelle und schaltet jeden an oder aus.

In der Tabelle stehen der geplante Deploy, Prepare, Autoship, der Speed-Modus, die Pull-Request-Runden, Autofix, der Wächter, der nächtliche Check, Morgen- und Abendbericht, der Codex-Scan, die Repo-Pflege, der Perf-Agent und mehr. Jede Zeile sagt:

- ob der Job an ist
- ob er deployen oder mergen kann
- wann er zuletzt lief
- was er tut

`deploys jobs <Name> on|off` schaltet einen. Alle Jobs sind aus, bis jemand sie einschaltet.

## 1. Alle sehen

```
deploys jobs                     # jeder Job: an oder aus, was er kann, letzter Lauf, was er tut
deploys jobs morning on          # dasselbe wie deploys morning schedule on
deploys jobs prs off
deploys jobs --json
```

Die Antwort (gekürzt; die Ausgabe ist englisch):

```
JOB            STATE  CAN      LAST    WHAT
deploy-every   off                     deploy-changed --yes every 15 min to 24 h (deploys schedule every)
deploy-daily   on     deploys  14 h    deploy-changed --yes once a day (deploys schedule daily)
prs            on     merges   3 min   resolves conflicts and merges your pull requests every 5 minutes (as prs.json allows)
guard          on              22 min  checks every 30 minutes that auto-deploy stays off on the hosts
morning        on              23 h    the morning report: what was deployed, failed and merged overnight
...
All are off until turned on. Switch one: deploys jobs <name> on|off
```

Die Spalte CAN sagt, welche Jobs einen Deploy starten oder einen Pull Request mergen können; die solltest du kennen. Ein Job, der an ist und scheiterte, zeigt seinen letzten Fehler unter der Tabelle, maskiert.

## 2. Einen schalten

`on` und `off` rufen den eigenen Befehl des Jobs auf, sodass seine Prüfungen, Fragen und Standards bleiben, wo sie sind. `deploys jobs nightly on` ist dasselbe wie `deploys nightly schedule on`. Beim Perf-Agenten und beim Disk-Job, die für sich `--yes` brauchen, ist das Nennen des Jobs und `on` die ausdrückliche Wahl.

## 3. In der Mac-App

Einstellungen > Hintergrund-Jobs hat dieselbe Liste mit einem Schalter je Job, darüber den automatischen Deploy (aus, alle 15, 30 oder 60 Minuten oder täglich zu einer Uhrzeit). Die App ruft nur das Skript auf, Terminal und App sind sich also immer einig.

## 4. Die Jobs, die deployen

Ein Job, der deployt, hält sich weiter an das Deploy-Fenster und die Sperren. Was jeder in den nächsten Tagen täte: [alles Geplante](https://deploycenter.app/de/anleitungen/geplante-deploys-und-zeitzonen/). Der tägliche Deploy: [einmal am Tag nach Plan deployen](https://deploycenter.app/de/anleitungen/taeglicher-deploy-nach-zeitplan/). Die Berichte: [Morgen- und Abendbericht](https://deploycenter.app/de/anleitungen/morgen-und-abendbericht-fuer-deploys/).

## Fragen

### Ist nach der Installation ein Job an?

Nein. Alle Jobs sind aus, bis du sie einschaltest, hier oder in der Mac-App.

### Wie laufen die Jobs?

Die meisten sind launchd-Jobs auf deinem Mac; einige sind Schalter in einer Einstellungsdatei, die der Perf-Agent liest. `deploys jobs` verbirgt den Unterschied.

### Kann ein Skript die Liste lesen?

Ja. `--json` liefert jeden Job mit Zustand, was er kann, seiner letzten Ausgabe und seinem letzten Fehler.
