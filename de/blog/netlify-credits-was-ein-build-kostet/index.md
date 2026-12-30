<!-- https://deploycenter.app/de/blog/netlify-credits-was-ein-build-kostet/ · 2026-12-30 · made by scripts/build-docs.py -->

# Netlify-Credits statt Minuten: was ein Build jetzt kostet

In den Credit-Tarifen von Netlify kostet ein erfolgreicher Produktions-Deploy 15 Credits, egal wie lange er baut. Deploy Previews und Branch-Deploys kosten 0. Previews zu überspringen spart dort also nichts bei den Builds, und zehnmal am Tag in die Produktion zu mergen kostet etwas: 150 Credits.

## Für wen das gilt

Für Konten, die ab dem 4. September 2025 angelegt wurden, und für ältere, die gewechselt haben. Teams in einem Tarif von davor zählen weiter Build-Minuten; für sie bleiben die alten Tipps richtig.

## Was gezählt wird

| Ereignis | Credits |
| --- | --- |
| erfolgreicher Produktions-Deploy | 15 |
| fehlgeschlagener Deploy | 0 |
| Rollback auf einen früheren Deploy | 0 |
| Deploy Preview oder Branch-Deploy | 0 |
| Datenverkehr | 20 pro GB |
| Web-Anfragen | 2 pro 10.000 |

Die Zahlen stammen von der Seite von Netlify am 25. Dezember 2026. Auch Besuche auf einem Preview zählen als Web-Anfragen.

## Die Rechnung

Der Free-Tarif hat 300 Credits im Monat. Das sind 20 Produktions-Deploys, wenn niemand die Website besucht, und weniger, sobald jemand kommt, denn der Datenverkehr geht vom selben Guthaben ab. Ist es leer, pausiert Netlify alle Projekte des Teams, und Besucher sehen „Site not available“.

Ein Agent, der fünfmal am Tag in den Produktions-Branch mergt, verbraucht 300 Credits in vier Tagen.

## Was sich an den Tipps ändert

- **Kürzere Builds sparen nichts.** Der Preis gilt pro Deploy, nicht pro Minute. Auf einen schnelleren Build wartet man trotzdem lieber.
- **Previews zu überspringen spart nichts bei den Builds.** Behalte sie, wenn sie helfen.
- **Weniger Produktions-Deploys sparen am meisten.** Sammle die Merges und veröffentliche ein- oder zweimal am Tag.

## Wie du seltener veröffentlichst

Überspringe Produktions-Builds, die kein Build-Hook verlangt hat, und behalte die Previews. In [Netlify-Builds bei jedem Push stoppen](https://deploycenter.app/de/anleitungen/netlify-builds-stoppen/) steht die Regel für `netlify.toml`. Mit Deploy Center zeigt `deploys changed`, was wartet, und `deploys deploy-changed --yes` veröffentlicht jedes Projekt einmal.

## Fragen

### Kostet ein abgebrochener Build Credits?

Netlify berechnet jeden erfolgreichen Produktions-Deploy. Ein Build, den ein ignore-Befehl anhält, ist keiner.

### Gibt es keine Build-Minuten mehr?

Für Produktions-Deploys in den Credit-Tarifen nicht: Laut Netlify werden Build-Minuten nicht mehr berechnet. Ältere Tarife haben sie weiter.

### Ist ein Rollback kostenlos?

Ja. Laut Netlify verbraucht ein Rollback auf einen früheren Produktions-Deploy keine Credits.
