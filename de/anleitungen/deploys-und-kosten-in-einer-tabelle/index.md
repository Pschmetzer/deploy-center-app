<!-- https://deploycenter.app/de/anleitungen/deploys-und-kosten-in-einer-tabelle/ · 2026-12-30 · made by scripts/build-docs.py -->

# Deploys und Vercel-Kosten in einer Tabelle: deploys export

`deploys export` schreibt das Deploy-Journal der letzten 30 Tage als CSV mit den Spalten `at`, `platform`, `name`, `result` und `detail`. `--what costs` liefert die Vercel-Kosten je Tag, `--what all` beides, `--format json` ein JSON-Dokument. Schlüssel in den Details werden maskiert, mit `--out` geschriebene Dateien bekommen Modus 0600, und Spalten kommen nur hinten dazu.

## 1. Eine CSV für die Tabelle

```
deploys export --out ~/Desktop/deploys.csv                     # das Journal, letzte 30 Tage
deploys export --days 90 --project shop-web --out shop-web.csv  # ein Projekt, länger
deploys export --what costs --days 60 --out costs.csv          # Vercel-Kosten je Tag
```

`--days` nimmt 1 bis 3650 Tage, `--project` ein Projekt. Öffne die Datei in Numbers oder Excel; Zeiten sind UTC.

## 2. Journal und Kosten zusammen

```
deploys export --what all --out ~/Desktop/deploys-2026-12      # journal.csv und costs.csv in diesem Ordner
deploys export --what all --format json | jq '.journal | length'   # ein JSON-Dokument
```

Als CSV sind es bei `--what all` zwei Dateien, also nennt `--out` einen Ordner. Die Kosten kommen aus der Vercel-Abrechnung und reichen höchstens 90 Tage zurück. Ohne Vercel bleiben die Kostenzeilen leer, und das JSON sagt in `costs.reason`, warum.

## 3. Was in den Spalten steht

```
at,platform,name,result,detail
2026-12-01T09:14:02Z,vercel,shop-web,live,dpl_abc123
2026-12-01T11:40:57Z,render,shop-api,failed,build exited 1
```

Eine Zelle, die mit `=`, `+`, `-` oder `@` beginnt, bekommt ein `'` davor, damit eine Tabelle sie nie als Formel ausführt. Schlüssel und Tokens in `detail` werden maskiert wie in einem Log. Fehlt perl, wird nichts exportiert, statt Geheimnisse stehen zu lassen. Das ganze Schema steht in der [CLI-Referenz](https://deploycenter.app/de/docs/cli/).

## Fragen

### Was ist der Unterschied zu deploys journal export?

`journal export` schreibt das rohe Journal für eine Sicherung. `deploys export` hat ein festes Schema mit maskierten Details, nimmt die Vercel-Kosten dazu und kann JSON schreiben.

### Bricht eine neue Version meine Tabelle?

Nein. Die Spalten behalten ihre Reihenfolge, neue kommen nur hinten dazu. Das JSON trägt `schema: 1`.

### Ändert das etwas bei einem Anbieter?

Nein. Es liest das lokale Journal und für die Kosten die Vercel-Abrechnung; es startet nie einen Build oder ein Deploy.
