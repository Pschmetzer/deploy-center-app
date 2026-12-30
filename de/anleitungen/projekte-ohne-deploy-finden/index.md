<!-- https://deploycenter.app/de/anleitungen/projekte-ohne-deploy-finden/ · 2026-12-30 · made by scripts/build-docs.py -->

# Projekte finden, die niemand deployt

`deploys idle` listet die Projekte ohne Deploy seit einer Zahl von Tagen (Standard 90), bei jedem aktiven Anbieter. Sie sind Kandidaten zum Pausieren oder Löschen. Der Befehl liest nur und ändert nichts.

## 1. Aufrufen

```
deploys idle                 # seit 90 Tagen kein Deploy
deploys idle --days 180
deploys idle --json
```

Das Ergebnis ist sortiert, und die Liste ist leer, wenn jedes Projekt im Zeitraum einen Deploy hatte. `--days 0` wird abgelehnt.

## 2. Warum es zählt

- Ein ruhendes Projekt kann weiter etwas kosten: eine bezahlte Instanz, eine Datenbank, eine Domain, ein Cron-Job oder eine Vorschau, die immer wieder baut.
- Es hat noch einen Schlüssel, einen Webhook und eine Git-Verbindung, die jemand sicher halten muss.
- Es ist Rauschen in `deploys list` und in der Zahl der Menüleiste.

## 3. Was danach

1. Sieh dir das Projekt an, mit `deploys open <project> --dashboard`.
2. Wird es benutzt, lass es. Ist es stillgelegt, pausiere oder lösche es beim Anbieter. Deploy Center löscht keine Projekte.
3. Ein Projekt, das live ist und nur nicht deployt wird, nimmst du mit `deploys ignore <project>` aus der Warteschlange.

**Grenze.** Ein Projekt, das Besucher bedient, aber nicht neu deployt wird, ist in diesem Sinn ruhend. „Ruhend“ heißt also nicht „unbenutzt“. Die Liste ist ein Anlass zum Nachsehen, kein Urteil.

## 4. Abseits des eigenen Takts

```
deploys overdue                      # jedes Projekt gegen seinen eigenen Takt
deploys overdue --factor 5 --min 6 --json
```

`deploys idle` nimmt eine Grenze für alle Projekte. `deploys overdue` misst jedes Projekt an seinem eigenen Takt: Der übliche Abstand ist der Median der Zeit zwischen seinen Deploys in den letzten 180 Tagen (`--days`), und ein Projekt mit mindestens vier Deploys (`--min`) ist überfällig, wenn sein neuester Deploy mehr als dreimal so lange zurückliegt (`--factor`). Ein Shop, der täglich deployt, taucht nach ein paar ruhigen Tagen auf, lange vor 90. Der Befehl endet mit 1, wenn eines überfällig ist, damit ein Skript darauf reagieren kann, und er liest nur.

## Fragen

### Pausiert oder löscht es etwas?

Nein. Es listet. Nichts startet einen Build, einen Deploy oder einen Rollback ohne Klick oder einen Befehl mit `--yes`.

### Was zählt als Deploy?

Der neueste Deploy, den der Anbieter für das Projekt meldet. Ein Projekt ohne Deploy im Zeitraum steht in der Liste.

### Ist eine statische Seite, die sich nie ändert, ruhend?

Sie erscheint in der Liste. Das ist in Ordnung. Lass sie oder nimm sie aus.

### Kann ich es in einem Skript nutzen?

Ja. `deploys idle --json` gibt eine Liste aus.
