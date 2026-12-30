<!-- https://deploycenter.app/de/anleitungen/deploy-freezes-im-kalender/ · 2026-12-30 · made by scripts/build-docs.py -->

# Deploy-Freezes und geplante Deploys im Team-Kalender

`deploys calendar` schreibt die gesperrten Zeiten deines Deploy-Fensters und die geplanten Läufe (der tägliche Deploy, prepare, deploy-at, der nächtliche Check) als .ics-Kalender für die nächsten 30 Tage. Importiere ihn in Google Kalender, Apple Kalender oder Outlook, und ein Freeze steht neben dem Release-Termin statt in einer Datei, die niemand öffnet. `deploys freeze import` geht den anderen Weg: Feiertage aus einem Kalender werden Freeze-Tage. Der Export deployt nichts und ändert nichts.

## 1. Den Kalender exportieren

```
deploys calendar                        # the next 30 days, to the terminal
deploys calendar --days 90 --out deploys.ics
deploys calendar --freezes-only         # only the closed times
```

Ein Termin „Deploys closed“ je gesperrtem Zeitraum des Fensters, mit dem Grund als Text; ein Termin von 15 Minuten je geplantem Lauf, „Deploy Center: daily“ und so weiter. Ein mit `schedule skip-next` übersprungener Tag fehlt. Ein Ausschnitt (erfundene Daten):

```
BEGIN:VEVENT
SUMMARY:Deploys closed
DTSTART;TZID=Europe/Berlin:20270108T150000
DTEND;TZID=Europe/Berlin:20270109T000000
DESCRIPTION:release freeze
END:VEVENT
BEGIN:VEVENT
SUMMARY:Deploy Center: daily
DTSTART:20270111T080000Z
DTEND:20270111T081500Z
END:VEVENT
```

## 2. Zeiten und Zonen

Gesperrte Zeiten stehen in der lokalen Zeit des Fensters: Mit einem `tz` im Fenster tragen sie diese Zone, ohne sind es schwebende Zeiten, die jeder Kalender so zeigt, wie sie dastehen. Geplante Läufe stehen in UTC, wie der Planer sie startet. `--days` geht bis 366; geplante Läufe reichen höchstens 31 Tage voraus.

## 3. Feiertage ins Fenster

```
deploys freeze import holidays.ics --dry-run   # show the rules first
deploys freeze import holidays.ics
```

Ganztägige Termine sperren ihre Tage; ein Termin mit Uhrzeit an einem Tag sperrt diese Stunden; ein längerer oder einer in UTC sperrt ganze Tage. Vergangene und wiederkehrende Termine bleiben außen vor (mit einer Zahl); die trägst du mit `deploys freeze add` ein.

## 4. Teilen

Schreib die Datei in einen Ordner, den dein Kalender abonniert, oder erzeuge sie mit einem geplanten Job und `--out` neu, das die Datei in einem Schritt ersetzt. Richte vorher das Fenster selbst ein: [ein Deploy-Freeze für Freitagnachmittag](https://deploycenter.app/de/anleitungen/deploy-freeze-freitag/).

## Fragen

### Ändert deploys calendar das Fenster?

Nein. Es liest `window.json` und den Zeitplan und schreibt nur mit `--out` eine Datei. Nichts startet einen Build, einen Deploy oder einen Rollback; `freeze import` ist der Befehl, der das Fenster ändert, und `--dry-run` zeigt die Regeln vorher.

### Sperrt ein Kalendertermin Deploys?

Erst nach `deploys freeze import`. Die exportierte Datei ist ein Bild des Fensters, nicht seine Quelle.

### Welche Kalender lesen die Datei?

Alle, die iCalendar (.ics) importieren: Google Kalender, Apple Kalender, Outlook, Thunderbird.
