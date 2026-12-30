<!-- https://deploycenter.app/de/anleitungen/woechentlicher-deploy-bericht/ · 2026-12-30 · made by scripts/build-docs.py -->

# Wöchentlicher Bericht über deine Deploys

`deploys digest` fasst die letzten 7 Tage aus dem Journal zusammen: Deploys, Fehlschläge, Rollbacks, erzwungene Starts, den betriebsamsten Tag, Deploys je Projekt und die letzten Fehlschläge. Dazu kommt eine Schätzung der gesparten Build-Kosten. Es startet nichts.

## 1. Aufrufen

```
deploys digest                    # letzte 7 Tage
deploys digest --days 30
deploys digest --no-savings       # ohne Ersparnis (kein Netz)
deploys digest --json
```

Ein ausgedachtes Beispiel (die Ausgabe der CLI ist englisch):

```
Digest of the last 7 days (2026-11-16 to 2026-11-23)
  2 deploys, 2 failed (50%), 1 rolled back, 1 forced
  Busiest day: 2026-11-21 (1)
  Projects:
    web (Vercel): 2 deploys, 1 failed
    api (Render): 0 deploys, 1 failed
  Latest failures:
    2026-11-22 02:04 api: Deploy failed
    2026-11-21 06:04 web: Build failed: exit 1
```

## 2. Die Ersparnis ist eine Schätzung

Die Ersparnis kommt aus `deploys ledger`: Builds, die nicht liefen, weil Auto-Deploy aus ist, mal ein durchschnittlicher Build-Preis. Sie ist eine Schätzung, keine Rechnung, und braucht das Netz. `--no-savings` lässt sie weg, der Rest geht dann offline. Die Rechnung steht in [Build-Minuten sparen](https://deploycenter.app/de/anleitungen/build-minuten-sparen/).

## 3. Irgendwohin schicken

Der Text ist schlicht und passt in eine Chat-Nachricht oder eine E-Mail. Starte ihn einmal pro Woche aus einem Zeitplaner deiner Wahl und poste die Ausgabe:

```
deploys digest --no-savings > /tmp/digest.txt
```

Die Integrationen schicken eine tägliche Zusammenfassung selbst an Slack, Discord, Telegram oder ntfy. Der Bericht ist die Wochenansicht desselben Journals.

## 4. Wie du ihn liest

- Eine Fehlerquote über ein paar Prozent bei vielen Deploys ist einen Blick in `deploys timeline` wert.
- Viele erzwungene Starts heißen: Das Zeitfenster passt nicht zu deiner Arbeitsweise.
- Ein Projekt mit Fehlschlägen und ohne Deploys ist ein offener Ausfall, siehe [Erholungszeit](https://deploycenter.app/de/anleitungen/wie-lange-dauern-fehlgeschlagene-deploys/).

## 5. Ein Bericht für eine Woche oder einen Monat

```
deploys report                   # die letzten 7 Tage
deploys report --month           # die letzten 30 Tage
deploys report --month --csv > dezember.csv
deploys report --no-savings      # offline, ohne die Ersparnis-Schätzung
```

Die Antwort (erfundene Namen und Zahlen; die Ausgabe ist englisch):

```
Report of the last week (2026-12-07 to 2026-12-14)
  Deploys: 41 (+6 against the 7 days before)
  Failures: 3 (7%) (-2 against the 7 days before)
  Build minutes: 96 (88 before)
  Rolled back: 1
  Slowest builds:
    6m 12s  shop-api (render) 2026-12-10 14:02
  Projects:
    shop-web (vercel): 22 deploys, 1 failed, 51 build minutes
    shop-api (render): 9 deploys, 2 failed, 38 build minutes
```

Die Build-Minuten kommen aus der Build-Zeit, die die Mac-App schreibt, wenn ein Deploy live geht. Ohne `--no-savings` nennt der Bericht die Builds, die Auto-Deploy aus gespart hat, aus `deploys ledger`, das das Netz braucht.

## 6. CSV für eine Tabelle

```
project,platform,deploys,failures,build_minutes
"shop-web","vercel",22,1,51
"shop-api","render",9,2,38
```

Jede Zelle steht in Anführungszeichen, und ein Name, der mit `=`, `+`, `-` oder `@` beginnt, wird entschärft, damit eine Tabellenkalkulation ihn nicht als Formel liest. `--json` liefert alles, auch den Zeitraum davor. In der Mac-App ist derselbe Bericht **Darstellung → Bericht …** (⌥⌘R), als CSV oder PDF exportiert.

## 7. Je Host

```
deploys by-platform              # die letzten 30 Tage
deploys by-platform --days 90 --json
```

```
Deploys per platform, the last 30 days (from the journal)
  platform  projects  deploys  failures  failed  median build
  vercel    6         142      5         4%      2.1 min
  render    2         31       4         13%     4.4 min
```

Zeilen, die die CLI für sich selbst schreibt, etwa Notizen und Ablehnungen, bleiben draußen. Die Build-Zeit ist der Median, ein langsamer Build verzerrt sie also nicht.

## 8. Wird es besser, und wo scheitert es

```
deploys weeks --days 7
deploys streak --days 90
```

`weeks` stellt die letzten Tage der gleichen Anzahl davor gegenüber: Deploys, Fehlerrate, typische Erholung und offene Fehler. `streak` zeigt Deploys in Folge ohne Fehlschlag, aktuell und am längsten, je Projekt.

```
deploys when --days 90 --by weekday
deploys recovery --days 30
```

`when` sagt, an welchem Wochentag oder zu welcher Stunde Deploys öfter scheiterten (UTC); ein Fach braucht fünf Versuche, um zu zählen. `recovery` zeigt, wie lange jeder Fehler bis zum nächsten Deploy dauerte und welche noch offen sind. Fällt ein Wochentag auf, ist das ein Kandidat für ein [Deploy-Fenster](https://deploycenter.app/de/blog/deploy-fenster-ueber-den-freitag-hinaus/).

```
deploys journal verify
```

Das Journal ist eine Hash-Kette, und `journal verify` sagt, ob sie intakt ist.

Einen Monatsbericht als Markdown liefert `deploys journal report`. Das Journal ist eine lokale Datei, die diese Befehle nirgendwohin schicken; `deploys export --format csv` schreibt es samt den Vercel-Kosten, und `deploys note <projekt> "Text"` ergänzt eine eigene Zeile.

## Fragen

### Startet der Bericht einen Deploy?

Nein. Er liest das Journal und gibt aus. Nichts startet einen Build, einen Deploy oder einen Rollback ohne Klick oder einen Befehl mit `--yes`.

### Warum braucht er das Netz?

Nur für die Ersparnis, die bei den Anbietern fragt, was sie gebaut hätten. Mit `--no-savings` berührt er das Netz nicht.

### Gibt es ihn als JSON?

Ja. `deploys digest --json` liefert dieselben Zahlen für ein Skript.

### Was ist der Unterschied zum Agent-Digest?

Der Agent-Digest ist ein anderes Feature: einmal am Tag, was Coding-Agenten gepusht haben. Dieser Bericht fasst deine Deploys aus dem Journal zusammen.
