<!-- https://deploycenter.app/de/anleitungen/barrierefreiheit-deiner-startseite-pruefen/ · 2026-12-30 · made by scripts/build-docs.py -->

# Barrierefreiheit deiner Startseiten prüfen, nach jedem Deploy

`deploys access-check` liest das HTML jeder Produktions-Startseite, wie es ausgeliefert wird, und meldet, was Menschen am häufigsten aussperrt: Links und Schaltflächen ohne Text, den ein Screenreader sagen könnte, Formularfelder ohne Beschriftung und einen Viewport, der Zoomen sperrt. Außerdem notiert es ein fehlendes oder doppeltes `<h1>`, übersprungene Überschriftsebenen und iframes ohne Titel. Es liest nur und ist ein erster Blick, keine Prüfung nach Norm.

## 1. Aufrufen

```
deploys access-check
deploys access-check shop-web
deploys access-check --json
```

Die Antwort sieht so aus (erfundene Projekte; die Ausgabe ist englisch):

```
Accessibility basics of the production home pages, most problems first:
  vercel:shop-web  48 links, 6 buttons, 2 form fields
    PROBLEM  3 links without text (e.g. /cart)
    PROBLEM  1 form field without a label (email)
    PROBLEM  the viewport blocks zooming
    note     heading levels skip: h2 → h4
  netlify:docs-web  120 links, 2 buttons, 1 form field
    note     no <h1>
Give icon links and buttons an aria-label, every form field a <label>, and let people zoom. Only the HTML as served was read. Nothing was changed here.
```

Bei einem Problem endet der Befehl mit Exit 1, passt also in ein Skript nach einem Deploy; `--exit-zero` behält 0.

## 2. Wonach es sucht

- **Links und Schaltflächen ohne Namen**: keine Wörter, kein `aria-label` oder `title` und kein Bild mit Alt-Text darin. Ein Screenreader sagt „Link“ und sonst nichts; meist sind Icon-Schaltflächen der Grund.
- **Formularfelder ohne Beschriftung**: kein `<label for>`, kein umschließendes `<label>`, kein `aria-label`, `aria-labelledby` oder `title`. Ein Platzhalter ist keine Beschriftung: Er verschwindet, sobald jemand tippt.
- **Zoomen gesperrt**: `user-scalable=no` oder `maximum-scale=1` im Viewport hält Menschen auf, die größere Schrift brauchen.
- Hinweise: kein `<h1>` oder mehr als eins, übersprungene Überschriftsebenen (h2 auf h4), iframes ohne Titel.

Gelesen wird nur das ausgelieferte HTML: Was ein Skript später hinzufügt, sieht es nicht. Bilder ohne Alt-Text prüft [`deploys image-check`](https://deploycenter.app/de/anleitungen/produktionsseiten-pruefen/).

## 3. Beheben

```
<!-- ein Icon-Link: gib ihm einen Namen -->
<a href="/cart" aria-label="Cart"><svg aria-hidden="true">…</svg></a>

<!-- ein Formularfeld: eine Beschriftung, nicht nur ein Platzhalter -->
<label for="email">Email</label>
<input id="email" type="email" placeholder="you@example.com">

<!-- Zoomen erlauben -->
<meta name="viewport" content="width=device-width, initial-scale=1">
```

Deploye die Änderung selbst und führ den Check danach erneut aus. Für eine vollständige Prüfung teste mit einem Screenreader (VoiceOver auf dem Mac: Befehl-F5) und einem Werkzeug wie axe oder Lighthouse.

## 4. In der Mac-App und für Agenten

Die Karte „Seiten-Checks“ der Mac-App unter Einstellungen → Webseiten & Domains hat eine Zeile für Barrierefreiheit, und `deploys site-check` führt den Check mit den anderen aus. Ein KI-Agent mit dem [MCP-Server](https://deploycenter.app/de/docs/integrations/mcp/) fragt mit `deploys_access_check`.

## Fragen

### Ändert deploys access-check etwas?

Nein. Es liest je Seite eine Seite und zeigt an. Nichts startet einen Build, einen Deploy oder einen Rollback ohne Klick oder einen Befehl mit `--yes`.

### Heißt ein sauberes Ergebnis, dass meine Seite barrierefrei ist?

Nein. Es prüft ein paar Grundlagen im HTML der Startseite. Kontrast, Tastaturbedienung, Fokus-Reihenfolge und Inhalte, die Skripte hinzufügen, brauchen einen echten Test.

### Warum nur die Startseite?

Auf ihr landen die meisten, und im Kopf und in der Navigation, die sie mit jeder anderen Seite teilt, sitzen unbenannte Icon-Links meistens.
