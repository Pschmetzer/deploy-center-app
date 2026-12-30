<!-- https://deploycenter.app/de/anleitungen/morgen-und-abendbericht-fuer-deploys/ · 2026-12-30 · made by scripts/build-docs.py -->

# Ein Morgen- und ein Abendbericht für deine Deploys auf dem Mac

`deploys morning` fasst die letzten 24 Stunden zusammen: was live ging, was scheiterte, gemergte Pull Requests, was an Autofix ging, den neuesten Codex-Bug-Scan und was noch wartet, mit den Dingen für dich zuerst und dem Befehl für jedes. `deploys evening` liefert die Zahlen des Tages: gemergte Pull Requests je GitHub-Besitzer, live gegangen, gescheitert, vom Autofix repariert und noch offen. Beides sind ein paar Zeilen, eine gespeicherte Datei und eine Mitteilung, und beides kann jeden Tag laufen. Beide lesen nur; nichts wird gestartet, gemergt oder deployt.

## 1. Der Morgenbericht

```
deploys morning                  # die letzten 24 Stunden, eine Textdatei und eine Mitteilung
deploys morning --offline        # ohne die Anbieter zu fragen, was noch wartet
deploys morning schedule on      # jeden Tag um 08:00
```

Die Antwort (erfundene Namen; die Ausgabe ist englisch):

```
Deploy Center, the last 24 hours (until 2026-12-14 07:00 UTC)
  1 thing for you:
    shop-api failed to build  ->  deploys logs shop-api
  Deployed: 3 (shop-web, docs-web, shop-admin)
  Failed: 1
    shop-api (Render): build failed
  Merged PRs: 2
  Handed to autofix: 0
  Still waiting: 1
    shop-web (Vercel), 2 commits
```

Der Text kommt nach `morning/<Datum>.txt` im Konfigurationsordner; die neuesten 30 bleiben.

## 2. Der Abendbericht

```
deploys evening                  # der bisherige Tag, seit Mitternacht
deploys evening last             # der neueste gespeicherte Bericht
deploys evening schedule on 19:30
```

```
Deploy Center, the day so far (2026-12-13 23:00 to 2026-12-14 18:30 UTC)
  PRs merged: 9 (example-org 8, kim-dev 1) — GitHub, UTC day 2026-12-14; 4 by Deploy Center
  Went live: 5 (shop-web, shop-api, docs-web)
  Failed: 0
  Fixed by autofix: 1 (shop-api)
  Still open: 3 pull requests
```

Ohne `--offline` fragt er GitHub nach jedem heute gemergten Pull Request (`deploys merges --days 1`, ein UTC-Tag) und nach deinen offenen. In der Mac-App hat Einstellungen > Mitteilungen den Schalter, die Uhrzeit und den neuesten Bericht.

## 3. Wohin die Mitteilung geht

Eine Zeile geht an die Mac-Mitteilung und an deinen eigenen Befehl, wenn du `DEPLOYS_NOTIFY_CMD` setzt, etwa einen Beitrag im Team-Chat. Beide Zeitpläne sind aus, bis du sie einschaltest (`schedule off` schaltet sie wieder ab, `schedule status` sagt, wann sie laufen).

## 4. Für die ganze Woche

Ein Digest über sieben Tage: [ein wöchentlicher Deploy-Bericht](https://deploycenter.app/de/anleitungen/woechentlicher-deploy-bericht/), oder je Besitzer: [ein Digest je Besitzer](https://deploycenter.app/de/anleitungen/projekt-besitzer-und-digest-je-besitzer/). Ein KI-Agent mit dem [MCP-Server](https://deploycenter.app/de/docs/integrations/mcp/) liest beide mit `deploys_morning` und `deploys_evening`.

## Fragen

### Deployt der Morgenbericht, was wartet?

Nein. Er nennt, was wartet, und den Befehl dafür. Nichts startet ohne Klick oder einen Befehl mit `--yes`.

### Braucht er das Internet?

Der Teil aus dem Journal nicht. Was noch wartet, und abends die gemergten und offenen Pull Requests, wird online gefragt; `--offline` lässt sie weg.

### Warum sind die gemergten Pull Requests ein UTC-Tag?

Die GitHub-Suche liest ein bloßes Datum als UTC-Tag, also nutzt die Abendzählung denselben Tag.
