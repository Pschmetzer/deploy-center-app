<!-- https://deploycenter.app/de/anleitungen/dein-jahr-in-deploys/ · 2026-12-30 · made by scripts/build-docs.py -->

# Dein Jahr in Deploys

`deploys wrapped` liest das lokale Deploy-Journal und fasst ein Jahr zusammen: wie viele Deploys live gingen, fehlschlugen und zurückgerollt wurden, über wie viele Projekte, das am häufigsten ausgelieferte Projekt, der vollste Tag, Monat und Wochentag, der schnellste und langsamste Build, die Build-Zeit insgesamt und die längste Serie von Deploys ohne Fehlschlag. Es fragt keinen Anbieter und ändert nichts.

## 1. Aufrufen

```
deploys wrapped                 # dieses Jahr
deploys wrapped --year 2025
deploys wrapped --markdown      # für einen Team-Beitrag oder eine Retro
deploys wrapped --json
```

Die Antwort sieht so aus (erfundene Projekte; die Ausgabe ist englisch):

```
2026 in deploys
  1284 deploys went live across 9 projects; 37 failed, 4 rollbacks
  shipped most: shop-web (512)
  busiest day: 2026-09-17 (31)
  busiest month: 2026-11 (188)
  busiest weekday: Tuesday
  longest run without a failure: 146 deploys
  build time in all: 71.4 h
  first: docs-web on 2026-01-05, last: shop-api on 2026-12-12
  fastest build: 9s (blog-web, 2026-03-02)
  slowest build: 14m 08s (shop-web, 2026-06-21)
```

## 2. Woher die Zahlen kommen

Jeder Deploy, Rollback und Fehlschlag, den Deploy Center sieht, ist eine Zeile in seinem Journal auf deinem Mac. `wrapped` liest die Zeilen des Jahres: Ein Deploy zählt als live, wenn er live ging oder erzwungen wurde, und eine Serie ohne Fehlschlag endet beim ersten fehlgeschlagenen Deploy irgendeines Projekts. Die Daten sind die lokalen Daten deines Macs. Ein außerhalb von Deploy Center gestarteter Deploy zählt, sobald es ihn gesehen hat.

Für die vier DORA-Kennzahlen (Deploy-Häufigkeit, Durchlaufzeit, Fehlerquote, Zeit bis zur Behebung) über ein beliebiges Fenster siehe [DORA-Kennzahlen aus deinen Deploys](https://deploycenter.app/de/anleitungen/dora-kennzahlen-aus-deinen-deploys/); für die aktuelle Serie [Deploys in Folge ohne Fehlschlag](https://deploycenter.app/de/anleitungen/deploys-in-folge-ohne-fehlschlag/).

## 3. Teilen

`--markdown` gibt eine Liste für einen Team-Beitrag oder eine Jahresrückschau aus. Die Projektnamen sind deine: Prüf sie vor einem öffentlichen Beitrag. Nichts verlässt deinen Mac, außer du fügst es irgendwo ein.

## 4. In der Mac-App und für Agenten

Die Mac-App kopiert dieselbe Rückschau aus dem Markdown-Menü des Journals („Das Jahr in Deploys kopieren“). Ein KI-Agent mit dem [MCP-Server](https://deploycenter.app/de/docs/integrations/mcp/) fragt mit `deploys_wrapped`.

## Fragen

### Fragt deploys wrapped einen Anbieter?

Nein. Es liest nur das Journal auf deinem Mac und ändert nichts.

### Warum fehlen Deploys von vor der Installation?

Das Journal beginnt mit dem ersten Deploy, den Deploy Center gesehen hat. Frühere Deploys stehen nicht darin.

### Kann ich das letzte Jahr sehen?

Ja: `deploys wrapped --year 2025`, so weit das Journal zurückreicht.

### Was zählt in der Serie als Fehlschlag?

Ein Deploy irgendeines Projekts, dessen Build fehlschlug. Die Serie zählt die Deploys, die ohne einen solchen nacheinander live gingen.
