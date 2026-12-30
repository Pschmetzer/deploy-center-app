<!-- https://deploycenter.app/de/anleitungen/soft-404-seiten-finden/ · 2026-12-30 · made by scripts/build-docs.py -->

# Soft-404-Seiten finden: antwortet eine fehlende Seite mit 404?

Ein Soft-404 ist eine Seite, die „nicht gefunden“ sagt, aber mit Status 200 antwortet. Suchmaschinen indexieren sie, Uptime-Monitore und Link-Prüfer sehen keinen Fehler. `deploys notfound-check` fragt jede Produktionsseite nach einem erfundenen Pfad, den es nicht geben kann, und meldet den Status: 404 ist richtig, 200 ist ein Soft-404, ein 5xx ein Serverfehler. Es liest nur.

## 1. Aufrufen

```
deploys notfound-check
deploys notfound-check shop-web
deploys notfound-check --json
```

Die Antwort sieht so aus (erfundene Projekte; die Ausgabe ist englisch):

```
Missing pages on the production sites, most problems first:
  vercel:shop-web  /deploys-notfound-check-1797170000123  200 SOFT 404
    PROBLEM  a missing page answers 200: a soft 404
  netlify:docs-web  /deploys-notfound-check-1797170000123  404 ok
    note     the 404 page has no link back to the site
  render:blog-web  /deploys-notfound-check-1797170000123  404 ok
Answer unknown paths with status 404 (for a single-page app: a 404 rewrite for paths the app does not know). Nothing was changed here.
```

Bei einem Soft-404 oder einem Serverfehler endet der Befehl mit Exit 1, passt also in ein Skript; `--exit-zero` behält 0.

## 2. Warum ein Soft-404 schadet

Eine fehlende Seite, die mit 200 antwortet, sieht aus wie eine echte. Suchmaschinen indexieren die Fehlerseite womöglich unter vielen Adressen, alte Links fallen nie aus dem Index, und ein Monitor oder [Link-Prüfer](https://deploycenter.app/de/anleitungen/kaputte-links-auf-deinen-seiten-finden/) kann einen kaputten Link nicht von einem funktionierenden unterscheiden. Häufig ist das bei Single-Page-Apps, die jeden Pfad mit `index.html` beantworten.

Der Check notiert außerdem eine Weiterleitung statt eines 404 (jeden unbekannten Pfad auf die Startseite zu schicken ist ein verkleideter Soft-404) und eine 404-Seite ohne Link zurück.

## 3. Beheben

Beantworte unbekannte Pfade mit Status 404. Auf einem statischen Anbieter sorg dafür, dass es eine `404.html` gibt; Vercel, Netlify und Cloudflare Pages senden sie dann mit Status 404. Bei einer Single-Page-App leite nur die eigenen Routen der App auf `index.html` um, nicht jeden Pfad:

```
{
  "rewrites": [
    { "source": "/app/:path*", "destination": "/index.html" }
  ]
}
```

```
# public/_redirects: nur die eigenen Routen der App gehen auf index.html
/app/*   /index.html   200
/*       /404.html     404
```

Eine serverseitig gerenderte App setzt den Status selbst: `notFound()` in Next.js oder `res.status(404)` in Express. Deploye die Änderung selbst und führ den Check danach erneut aus.

## 4. In der Mac-App und für Agenten

Die Karte „Seiten-Checks“ der Mac-App unter Einstellungen → Webseiten & Domains hat eine Zeile für fehlende Seiten, und `deploys site-check` führt den Check mit den anderen aus. Ein KI-Agent mit dem [MCP-Server](https://deploycenter.app/de/docs/integrations/mcp/) fragt mit `deploys_notfound_check`.

## Fragen

### Ändert deploys notfound-check etwas?

Nein. Es fragt je Seite eine erfundene Adresse ab und zeigt, was zurückkam. Nichts startet einen Build, einen Deploy oder einen Rollback ohne Klick oder einen Befehl mit `--yes`.

### Welche Adresse fragt es ab?

Einen Pfad wie `/deploys-notfound-check-` mit einer Zahl dahinter, den keine Seite hat. Es folgt bis zu fünf Weiterleitungen.

### Ist eine Weiterleitung auf die Startseite in Ordnung?

Nicht für Suchmaschinen: Google wertet sie als Soft-404. Antworte mit 404 und biete auf der 404-Seite einen Link zur Startseite an.
