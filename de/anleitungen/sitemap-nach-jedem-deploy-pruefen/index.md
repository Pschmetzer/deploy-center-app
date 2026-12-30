<!-- https://deploycenter.app/de/anleitungen/sitemap-nach-jedem-deploy-pruefen/ · 2026-12-30 · made by scripts/build-docs.py -->

# Sitemap nach jedem Deploy prüfen: gefunden, lesbar, Adressen, die antworten

`deploys sitemap-check` findet die Sitemap jeder Produktionsseite über die `Sitemap:`-Zeile der robots.txt, sonst unter `/sitemap.xml`, zählt ihre Adressen und fragt die ersten zehn ab. Probleme: eine in robots.txt genannte Sitemap, die nicht als XML lädt, Adressen auf einem anderen Host (oft Staging) und Adressen, die mit 404 oder 500 antworten. Hinweise: keine Sitemap, Adressen, die weiterleiten, kein lastmod, ein neuestes lastmod älter als 180 Tage. Es liest nur.

## 1. Aufrufen

```
deploys sitemap-check
deploys sitemap-check shop-web
deploys sitemap-check --json
```

Die Antwort sieht so aus (erfundene Projekte und Domains; die Ausgabe ist englisch):

```
Sitemaps of the production sites, most problems first:
  vercel:shop-web  412 addresses in https://shop.example/sitemap.xml
    PROBLEM  addresses on another host, e.g. https://shop-staging.example/products
    note     2 addresses redirect; list the final ones
  netlify:docs-web  none
    note     no sitemap (not in robots.txt, none at /sitemap.xml)
  render:blog-web  86 addresses in https://blog.example/sitemap.xml
    note     newest lastmod is 240 days old
Regenerate the sitemap from the deployed pages (most frameworks have a plugin) and name it in robots.txt. Nothing was changed here.
```

Bei einem Problem endet der Befehl mit Exit 1, passt also in ein Skript nach einem Deploy; `--exit-zero` behält 0.

## 2. Was es prüft

- **Gefunden und lesbar**: die in robots.txt genannte Sitemap, sonst `/sitemap.xml`. Bei einem Sitemap-Index dessen erste Sitemap. Eine in robots.txt genannte, die nicht als XML lädt, ist ein Problem; gar keine Sitemap ist ein Hinweis.
- **Auf der Seite**: eine Adresse auf einem anderen Host, meist Staging oder eine Vorschau-Adresse, die beim Build eingebacken wurde.
- **Antwortet**: Die ersten zehn Adressen werden ohne Weiterleitungen abgefragt. 404 oder 500 ist ein Problem; eine Weiterleitung ist ein Hinweis, denn eine Sitemap sollte die endgültige Adresse nennen.
- **Aktuell**: kein `lastmod` oder ein neuestes, das älter als 180 Tage ist, deutet auf eine Sitemap, die nicht mehr erzeugt wird.

## 3. Beheben

Erzeug die Sitemap beim Build aus den Seiten, die du deployst (next-sitemap, @astrojs/sitemap, das Sitemap-Modul von Nuxt, das Plugin deines Static-Site-Generators), mit der Produktionsdomain, nicht einer Vorschau-Adresse. Nenn sie in der robots.txt:

```
User-agent: *
Allow: /

Sitemap: https://shop.example/sitemap.xml
```

Deploye die Änderung selbst und führ den Check danach erneut aus.

## 4. In der Mac-App und für Agenten

Die Karte „Seiten-Checks“ der Mac-App unter Einstellungen → Webseiten & Domains hat eine Zeile für die Sitemap, und `deploys site-check` führt den Check mit den anderen aus. Ein KI-Agent mit dem [MCP-Server](https://deploycenter.app/de/docs/integrations/mcp/) fragt mit `deploys_sitemap_check`.

## Fragen

### Ändert deploys sitemap-check etwas?

Nein. Es liest robots.txt, die Sitemap und zehn ihrer Adressen und zeigt an. Nichts startet einen Build, einen Deploy oder einen Rollback ohne Klick oder einen Befehl mit `--yes`.

### Warum nur zehn Adressen?

Zehn reichen, um eine Sitemap zu erkennen, die auf die falsche Domain oder auf entfernte Seiten zeigt, ohne eine große Seite zu belasten. Für jeden Link auf den Seiten selbst siehe [kaputte Links finden](https://deploycenter.app/de/anleitungen/kaputte-links-auf-deinen-seiten-finden/).

### Brauche ich eine Sitemap?

Eine kleine Seite mit guten internen Links wird auch ohne gefunden. Für einen Shop oder eine Doku mit vielen Seiten sagt sie Suchmaschinen, was es gibt und was sich geändert hat.
