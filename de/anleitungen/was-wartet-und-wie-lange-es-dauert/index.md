<!-- https://deploycenter.app/de/anleitungen/was-wartet-und-wie-lange-es-dauert/ · 2026-12-30 · made by scripts/build-docs.py -->

# Was darauf wartet, live zu gehen, und wie lange die Deploys dauern

`deploys now` antwortet in fünf Zeilen: wie viele Projekte und Commits warten, was scheitert, ob der Speed-Modus an ist, der freie Speicher und der nächste Befehl. `deploys eta` schätzt, wie lange die wartenden Deploys dauern, aus dem Median der Build-Zeit jedes Projekts im Journal: nacheinander und alle auf einmal, so wie `deploy-changed` sie startet. Beide lesen nur.

## 1. Ein Blick

```
deploys now
deploys now --json
```

Die Antwort (erfundene Namen; die Ausgabe ist englisch):

```
Waiting: 3 projects, 7 commits (shop-web, docs-web, shop-api)
Failing: 0
Speed:   off
Disk:    84 GB free
Next:    deploys changed --why
```

Scheitert etwas, ist der nächste Befehl `deploys logs` dafür; wartet nur etwas, sagt `deploys changed --why`, warum jedes Projekt wartet.

## 2. Wie lange es dauert

```
deploys eta                      # was deploys changed listet
deploys eta shop-web shop-api    # nur diese, offline
deploys eta --days 30
```

```
Deploying 3 project(s):
  vercel/shop-web  ≈ 2.4 min  (median of 31 builds)
  vercel/docs-web  ≈ 48 s  (median of 12 builds)
  render/shop-api  ≈ 4.1 min  (median of 9 builds)
One after the other ≈ 7.3 min; all at once ≈ 4.1 min (a host may queue builds past its parallel limit).
```

Ohne Namen nimmt es, was `deploys changed` listet, das deine Anbieter und GitHub fragt; mit Namen bleibt es offline. Ein Projekt ohne gemessenen Build zählt mit dem Median der anderen und wird markiert.

## 3. Zwei Zeiten, nicht eine

Alle auf einmal ist der langsamste Build, weil `deploy-changed` sie zusammen startet. Dein Anbieter kann Builds über seine Grenze paralleler Builds hinaus trotzdem einreihen, die echte Zeit liegt also zwischen beiden. Die Build-Zeiten kommen aus dem Journal, das die Mac-App am Ende jedes Deploys schreibt.

## 4. Danach

Starten: `deploys deploy-changed` zeigt die Liste und startet ohne `--yes` nichts. Warum ein Projekt nicht live ist: [warum ist mein Projekt nicht live?](https://deploycenter.app/de/anleitungen/warum-ist-mein-projekt-nicht-live/) Builds, die langsamer wurden: [langsame Builds und Build-Zeiten](https://deploycenter.app/de/anleitungen/langsame-builds-und-build-zeiten/).

## Fragen

### Starten now oder eta einen Deploy?

Nein. Beide lesen nur. Nichts startet ohne Klick oder einen Befehl mit `--yes`.

### Wie genau ist die Schätzung?

Es ist der Median der letzten 90 Tage (`--days`) je Projekt, ein langsamer Build verzerrt ihn also nicht. Eine große Änderung kann trotzdem länger dauern.

### Kann ein Skript es nutzen?

Ja. Beide antworten mit `--json`; `now` ist auch eine schnelle Zeile für eine Statusleiste oder einen Prompt.
