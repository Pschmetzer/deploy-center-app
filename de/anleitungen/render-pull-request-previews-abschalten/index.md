<!-- https://deploycenter.app/de/anleitungen/render-pull-request-previews-abschalten/ · 2026-12-30 · made by scripts/build-docs.py -->

# Pull-Request-Previews bei Render abschalten

Öffne beim Dienst die Seite **Previews** und stelle **Pull Request Previews** auf **Manual**. Render erzeugt dann von selbst keine Preview mehr, nur für Pull Requests mit dem Label `render-preview` oder `[render preview]` im Titel.

Es geht um die Previews eines einzelnen Dienstes mit Git-Anbindung. Preview-Umgebungen aus einem [Blueprint](https://deploycenter.app/de/docs/glossary/#blueprint) sind eine eigene Einstellung.

## 1. Im Dashboard

1. Öffne den Dienst im Render-Dashboard.
2. Öffne die Seite **Previews**.
3. Klicke unter **Pull Request Previews** auf **Edit**.
4. Wähle **Manual** und klicke **Save**.

## 2. In render.yaml

Die [Blueprint-Referenz](https://render.com/docs/blueprint-spec) kennt je Dienst ein Feld `previews`. Dessen `generation` ist `manual` oder `automatic`. Lässt du es weg, sind Pull-Request-Previews für den Dienst aus. Das `previews.generation` ganz oben gilt für Preview-Umgebungen und ändert die Previews einzelner Dienste nicht.

## 3. Eine Preview auslassen

Bei **Automatic** kannst du einzelne Pull Requests auslassen: Setze das Label `render-preview-skip` oder schreibe `[skip preview]` in den Titel des Pull Requests. `[skip render]` im Titel lässt nach dem Merge auch den Auto-Deploy aus.

**Nachteile.** Niemand sieht eine Änderung vor dem Merge unter einer echten Adresse, außer jemand fordert eine Preview an. Render rechnet eine Preview-Instanz zum Preis des Basisdienstes ab, sekundengenau.

## Wieder einschalten

Stelle **Pull Request Previews** auf **Automatic** oder setze `generation: automatic` in `render.yaml`.

## Fragen

### Schaltet das auch den Auto-Deploy ab?

Nein. Der Auto-Deploy des verbundenen Branches ist eine eigene Einstellung.

### Woher liest Render das Wort?

Aus dem Titel des Pull Requests, nicht aus der Commit-Nachricht.

### Kosten Previews einer kostenlosen Static Site etwas?

Nein. Laut Render-Doku sind auch die Previews einer kostenlosen Static Site kostenlos.
