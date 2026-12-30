<!-- https://deploycenter.app/de/anleitungen/beste-zeit-zum-deployen/ · 2026-12-30 · made by scripts/build-docs.py -->

# Die beste Zeit zum Deployen, aus deinem eigenen Deploy-Verlauf

`deploys besttime` liest das Deploy-Journal der letzten 90 Tage und gruppiert Starts und Fehlschläge nach Wochentag und Stunde (UTC). Es nennt die Zeiten, die ohne Fehlschlag am besten liefen, die, die am häufigsten scheiterten, und den nächsten guten Termin in den kommenden 15 Tagen, den dein Deploy-Fenster nicht sperrt. `deploys after-hours` vergleicht Deploys außerhalb der Arbeitszeit mit den übrigen. Beide sind Hinweise aus deinem eigenen Verlauf, keine Regeln, und beide lesen nur.

## 1. Die besten und schlechtesten Zeiten

```
deploys besttime                 # the last 90 days
deploys besttime --next          # only the next good slot
deploys besttime --days 180 --min 8
```

Die Antwort (erfundene Zahlen; die Ausgabe ist englisch):

```
Best times for a deploy (UTC), from 214 starts and failures in the last 90 days; a slot needs 5 or more
  Went best:
    Tue 10:00  9 deploys, none failed
    Wed 14:00  7 deploys, none failed
  Failed most often:
    Fri 16:00  3 of 8 failed (38%)
  Next good slot: Wed 14:00 (2026-12-16T14:00:00Z), 1 earlier one(s) closed by the deploy window
  The deploy window (window.json) is taken into account; deploys lock and the shared window are not.
```

Eine Zeit braucht fünf Starts und Fehlschläge, um zu zählen (`--min`). `--next` gibt nur den nächsten guten Termin aus, für ein Skript oder eine Erinnerung.

## 2. Nach Feierabend

```
deploys after-hours                              # weekdays 08:00-18:00 are working hours
deploys after-hours --hours 09-17 --tz Europe/Berlin
```

Die Uhr ist die dieses Rechners oder `--tz`. Es zählt standardmäßig die letzten 30 Tage (`--days`), je Projekt, und zeigt, wie oft Deploys innerhalb der Arbeitszeit scheiterten und wie oft außerhalb.

## 3. Danach handeln

Sperr die Zeiten, die am häufigsten scheitern, im Deploy-Fenster (`deploys freeze add`): siehe [ein Deploy-Freeze für Freitagnachmittag](https://deploycenter.app/de/anleitungen/deploy-freeze-freitag/). Leg einen regelmäßigen Deploy in eine gute Zeit: [einmal am Tag nach Plan deployen](https://deploycenter.app/de/anleitungen/taeglicher-deploy-nach-zeitplan/). Eine Zeit, die oft scheitert, kann auch einfach die sein, in der die großen Änderungen rausgehen; [scheitern große Pull Requests öfter?](https://deploycenter.app/de/anleitungen/scheitern-grosse-pull-requests-oefter/) hilft, das zu trennen.

## 4. Nur nach Wochentag oder Stunde

```
deploys when                      # je Wochentag, letzte 90 Tage
deploys when --by hour --days 180
deploys when --json
```

Ein ausgedachtes Beispiel mit zu wenig Daten (die Ausgabe der CLI ist englisch):

```
Failure rate by weekday, last 90 days (UTC)
  Sat  50%     1 of 2  (too few to say)
  Sun  50%     1 of 2  (too few to say)
  No slot stands out.
```

- Ein Fach mit weniger als 5 Deploys steht als **too few to say** (zu wenig) da.
- Die Zeiten sind UTC. Rechne sie in deine Zeitzone um, bevor du eine Uhrzeit wählst.
- Es ist ein Hinweis aus deiner Historie, keine Regel. Ein schlechter Freitag kann an dem liegen, was du freitags auslieferst, nicht am Freitag.

Gezählt werden alle Deploys im Journal. Für ein einzelnes Projekt nimm `deploys streak --project web` oder `deploys timeline --project web`.

Ein KI-Agent mit dem [MCP-Server](https://deploycenter.app/de/docs/integrations/mcp/) fragt mit `deploys_insight` und dem Bericht `besttime`.

## Fragen

### Startet besttime einen Deploy zur guten Zeit?

Nein. Es liest das Journal und zeigt an. Nichts startet einen Build, einen Deploy oder einen Rollback ohne Klick oder einen Befehl mit `--yes`; ein geplanter Deploy ist eine eigene Einstellung.

### Warum UTC?

Damit ein Team in mehreren Zeitzonen dieselben Zeiten liest. Das Deploy-Fenster wird in seiner eigenen Uhr gelesen, wenn der nächste gute Termin gesucht wird.

### Wie viel Verlauf braucht es?

Ein paar Wochen Deploys. Bis eine Zeit fünf Starts und Fehlschläge hat, wird sie nicht bewertet, ein ruhiges Projekt zeigt also vielleicht noch keine beste Zeit.
