<!-- https://deploycenter.app/de/anleitungen/deploy-verlauf-trend-heatmap-und-stuerme/ · 2026-12-30 · made by scripts/build-docs.py -->

# Dein Deploy-Verlauf auf einen Blick: Trend, Heatmap und Stürme

Drei Befehle zeichnen das Deploy-Journal im Terminal. `deploys trend` gibt jedem Projekt eine Sparkline der Deploys pro Tag, mit `!` unter den Tagen mit einem Fehlschlag. `deploys heatmap` zeigt die letzten Wochen als Kalender, Montag oben. `deploys bursts` nennt die Tage mit viel mehr Deploys als sonst, einen Deploy-Sturm. Alle zählen in UTC, wie `deploys digest` zählt, und lesen nur.

## 1. Eine Sparkline je Projekt

```
deploys trend                    # jedes Projekt, die letzten 30 Tage
deploys trend shop-web --days 60
```

Die Antwort (erfundene Namen und Zahlen; die Ausgabe ist englisch):

```
Deploys a day, the last 14 days (UTC), oldest first
  vercel/shop-web  ▂▄·▄█▂··▄▆▂▄··  26 deploys, 2 failed
                       !      !
  render/shop-api  ··▂·▄··▂··▄·▂·  9 deploys, 0 failed
```

Die 20 Projekte mit den meisten Deploys werden gezeigt; nenn eines, um ein ausgelassenes zu sehen.

## 2. Der Kalender

```
deploys heatmap                  # die letzten 12 Wochen
deploys heatmap --weeks 26 --project shop-web
```

```
Deploys per day, 2026-10-19 to 2026-12-13 (UTC)
  Mon ░ ▒ ░ ▓ ▒ ░ ▒ ░
  Tue ▒ ▓ ! ▒ █ ▒ ▓ ▒
  Wed ░ ▒ ▒ ░ ▓ ! ▒ ░
  Thu ▒ ░ ▓ ▒ ▒ ░ ▒ ▓
  Fri ░ ! ░ ░ ▒ ░ ░ ░
  Sat · · · ░ · · · ·
  Sun · · · · · · ·  
  · none  ░ few  ▒ some  ▓ many  █ most  ! a failure that day
  143 deploys, 4 failures in 8 weeks
```

Dunkler heißt mehr Deploys, `!` markiert einen Tag mit Fehlschlag. Standard sind 12 Wochen.

## 3. Deploy-Stürme

```
deploys bursts                   # die letzten 90 Tage: 3x der übliche Tag, mindestens 5 Deploys
deploys bursts --factor 4 --min 8 --json
```

```
Deploy storms of the last 90 days (UTC): 3x the usual day or more, at least 5 deploys
  Usually 3 deploy(s) on a day with any (61 such days).
  2026-11-27  14 deploys, 3 failures, 4 project(s): shop-web, shop-api, shop-admin, docs-web
```

Der übliche Tag ist der Median der Tage, an denen überhaupt deployt wurde. Ein Tag ist ein Sturm, wenn er mindestens `--factor`-mal so viele und mindestens `--min` Deploys hatte, damit ein voller Tag in einem ruhigen Monat kein Sturm aus zweien ist.

## 4. Mehr herauslesen

Wenn sich die Fehlschläge an einem Wochentag oder einer Stunde häufen: [wann scheitern deine Deploys am häufigsten?](https://deploycenter.app/de/anleitungen/beste-zeit-zum-deployen/#by) und [die beste Zeit zum Deployen](https://deploycenter.app/de/anleitungen/beste-zeit-zum-deployen/). Ein KI-Agent mit dem [MCP-Server](https://deploycenter.app/de/docs/integrations/mcp/) fragt mit `deploys_insight` und den Berichten `trend`, `heatmap` und `bursts`; jeder Befehl antwortet auch mit `--json`.

## Fragen

### Warum UTC?

Das Journal schreibt UTC, und ein Team in mehreren Zeitzonen liest dieselben Tage.

### Was zählt als Deploy?

Eine Journalzeile mit dem Ergebnis live oder ein im Journal vermerkter Start, so wie `deploys digest` zählt. Ein Fehlschlag zählt an dem Tag, an dem er passierte.

### Fragt es meine Anbieter?

Nein. Alle drei lesen nur das lokale Deploy-Journal, laufen also offline und kosten keinen API-Aufruf.
