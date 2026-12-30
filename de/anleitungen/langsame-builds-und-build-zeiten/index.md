<!-- https://deploycenter.app/de/anleitungen/langsame-builds-und-build-zeiten/ · 2026-12-30 · made by scripts/build-docs.py -->

# Langsame Builds: wie lange jedes Projekt baut und welche langsamer wurden

`deploys buildtimes` listet, wie lange jedes Projekt baut, aus dem Deploy-Journal: den Median, das 90. Perzentil und den längsten Build der letzten 30 Tage. `deploys slowbuilds` vergleicht die neuesten drei Builds jedes Projekts mit seiner üblichen Zeit (dem Median der älteren) und meldet ein Projekt, das mehr als 40 % langsamer ist; dann endet es mit Exit 1. Build-Minuten rechnen die meisten Anbieter ab, ein langsamerer Build kostet also bei jedem Push. Beide lesen nur.

## 1. Wie lange Builds dauern

```
deploys buildtimes
deploys slowbuilds
deploys slowbuilds --recent 5 --threshold 25 --project shop-web
```

Die Tabelle (erfundene Projekte; die Ausgabe ist englisch):

```
Build times of the last 30 days (from the journal), the slowest p90 first
  project    builds  p50      p90      longest
  shop-web   42      3.1 min  5.4 min  9.8 min
  docs-web   18      48 s     71 s     2.2 min
  blog-web   6       35 s     40 s     52 s
```

Das p90 ist die Zeit, unter der neun von zehn Builds bleiben; ein großer Abstand zwischen p50 und p90 heißt, dass manche Builds viel länger brauchen, oft wegen eines kalten Caches.

## 2. Welche langsamer wurden

```
Build times of the last 30 days: the newest 3 builds against the usual (median), alarm above +40%
  SLOWER  shop-web (vercel): 290s against usually 186s (+56%)
  ok      docs-web (netlify): 50s against usually 48s (+4%)
  blog-web (render): too few builds to compare (2 older)
1 project(s) build slower than usual: look at new dependencies, a lost cache or a bigger bundle (deploys logs <project>).
```

`--recent` legt fest, wie viele der neuesten Builds zählen, `--threshold` die Prozent über dem Üblichen, `--project` ein Projekt. Mit zu wenigen älteren Builds wird ein Projekt nicht verglichen.

## 3. Warum ein Build langsamer wurde

- Eine neue, schwere Abhängigkeit oder eine Lockfile, die jetzt mehr installiert.
- Ein verlorener Build-Cache: ein geänderter Cache-Schlüssel, eine neue Node-Version, ein geleerter Cache beim Anbieter.
- Ein größeres Bundle oder mehr Seiten zum Rendern; siehe [Seitengewicht nach jedem Deploy](https://deploycenter.app/de/anleitungen/seitengewicht-nach-jedem-deploy/).
- Eine langsamere Build-Maschine oder eine Warteschlange beim Anbieter: Der Build selbst hat sich vielleicht nicht geändert.

Vergleich die Zeiten im Log eines langsamen Builds mit einem älteren (`deploys logs <projekt>`). Um insgesamt weniger Minuten zu verbrauchen, siehe [Build-Minuten sparen](https://deploycenter.app/de/anleitungen/build-minuten-sparen/).

## 4. In Skripten und für Agenten

`deploys slowbuilds` endet mit Exit 1, wenn ein Projekt langsamer ist, passt also in einen täglichen Job; `--json` geht bei beiden. Ein KI-Agent mit dem [MCP-Server](https://deploycenter.app/de/docs/integrations/mcp/) fragt mit `deploys_insight` und dem Bericht `slowbuilds`; der Prompt `weekly-review` enthält es.

## Fragen

### Woher kommen die Zeiten?

Aus dem Deploy-Journal auf deinem Mac: Die App schreibt, wie lange jeder Build dauerte, als er live ging. Builds, deren Ende Deploy Center nicht sah, stehen nicht darin.

### Ändert es etwas?

Nein. Beide lesen das Journal und zeigen an. Nichts startet einen Build, einen Deploy oder einen Rollback ohne Klick oder einen Befehl mit `--yes`.

### Warum der Vergleich mit dem Median?

Ein ungewöhnlich langsamer oder schneller Build verschiebt einen Durchschnitt stark, einen Median kaum, also bleibt die übliche Zeit stabil.
