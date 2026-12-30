<!-- https://deploycenter.app/de/anleitungen/deploy-status-badge-in-der-readme/ · 2026-12-30 · made by scripts/build-docs.py -->

# Ein Deploy-Status-Badge in der README

`integrations/badge/badge.sh` schreibt ein SVG je Projekt, auf Deutsch etwa `live | 05.01.2027 · 4 Commits warten`: grün, wenn das Projekt aktuell ist, gelb, wenn Commits warten, rot, wenn der neueste Build fehlschlug, blau, während einer baut. Neben jedes SVG kommt ein shields.io-Endpoint-JSON, damit eine README das Badge live zeigt. `stats.sh` ergänzt drei Badges für alle Projekte: Fehlerquote, geschätzte Ersparnis und letzter Deploy. Es gibt keinen Server, und deployt wird nichts.

## 1. Die Badges schreiben

```
integrations/badge/badge.sh badges/            # ein SVG und ein JSON je Projekt
integrations/badge/badge.sh --lang de badges/  # deutsche Texte
ls badges/                                     # shop-web.svg  shop-web.json  docs-web.svg …
```

Ohne Liste liest das Skript beide Plattformlisten über `deploys`, also bekommt auch ein aktuelles Projekt ein Badge. Das Datum ist das des Live-Deploys, in UTC, weil die Datei lange nach dem Schreiben gelesen wird. Ein Name auf zwei Plattformen bekommt die Plattform in den Dateinamen (`vercel-web.svg`). Projekte, die mit `deploys ignore` ausgelassen sind, bekommen trotzdem ein Badge; filtere die Liste vorher, wenn du für sie keins willst.

## 2. In einer README zeigen

```
![shop-web](https://img.shields.io/endpoint?url=https://status.example.com/badges/shop-web.json)
![shop-web](https://status.example.com/badges/shop-web.svg)
```

Liefere den Ordner von einem beliebigen statischen Anbieter aus. Die erste Zeile lässt shields.io das Badge aus dem JSON zeichnen (`schemaVersion` 1: Beschriftung, Text, Farbe), also mit dem Stil und Cache von shields.io; die zweite zeigt dein eigenes SVG. Die Farben halten mit weißer Schrift einen Kontrast von 4,5:1.

## 3. Badges für alle Projekte, aktuell gehalten

```
integrations/badge/stats.sh badges/              # failure-rate, savings, last-deploy (letzte 30 Tage)
integrations/badge/stats.sh badges/ --days 7     # ein anderer Zeitraum
# crontab: stündlich neu in den Ordner, den du auslieferst
0 * * * * $HOME/deploy-center/integrations/badge/badge.sh $HOME/status/badges && $HOME/deploy-center/integrations/badge/stats.sh $HOME/status/badges
```

Die Fehlerquote ist fehlgeschlagen / (Deploys + fehlgeschlagen) aus `deploys digest`: grün bis 5 %, gelb bis 15 %, darüber rot. Die Ersparnis ist die Schätzung von `deploys ledger` (`--no-savings` lässt sie weg). Liefert die CLI keinen Digest, wird nichts geschrieben und das Skript endet mit `1`. Kopier den Ordner mit dem, was du ohnehin für statische Dateien nutzt. Baut dieser Anbieter bei jedem Push, ist ein stündlicher Commit ein stündlicher Build: Nimm einen Anbieter oder Bucket, der Dateien ohne Build ausliefert.

## Fragen

### Braucht es einen Server?

Nein. Die Badges sind Dateien: committen, auf einen beliebigen statischen Anbieter legen oder lokal öffnen.

### Warum ein Datum und nicht „vor 3 Tagen“?

Ein SVG wird lange nach dem Schreiben gelesen, eine relative Angabe wäre dann falsch. Das Datum ist in UTC.

### Kann das Badge etwas deployen?

Nein. Die Skripte lesen nur `deploys` und schreiben Dateien.
