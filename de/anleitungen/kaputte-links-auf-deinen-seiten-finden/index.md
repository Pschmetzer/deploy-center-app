<!-- https://deploycenter.app/de/anleitungen/kaputte-links-auf-deinen-seiten-finden/ · 2026-12-30 · made by scripts/build-docs.py -->

# Kaputte Links auf deinen Produktionsseiten finden

`deploys link-check` sammelt die Links jeder Produktions-Startseite und die Adressen in ihrer `/sitemap.xml` und fragt jede mit curl ab. Es listet die kaputten (404, jedes 4xx oder 5xx oder keine Antwort) mit der Seite, die auf sie verlinkt, die meisten zuerst. Standardmäßig nur die eigene Seite; `--external` prüft auch Links auf andere Seiten. Es ändert nichts.

## 1. Aufrufen

```
deploys link-check
deploys link-check shop-web --max 300
deploys link-check --external          # auch Links auf andere Seiten
deploys link-check --markdown          # eine Liste für ein Issue
deploys link-check --json
```

Die Antwort sieht so aus (erfundene Projekte und Seiten; die Ausgabe ist englisch):

```
Links on the production sites, most broken first:
  shop-web  60 of 148 links checked, 2 broken, 1 behind a login or a limit
    404  https://shop.example/help/returns-2024  (https://shop.example/sitemap.xml)
    no answer  https://shop.example/old-landing  (https://shop.example/)
  docs-web  41 of 41 links checked, 0 broken
Fix or remove the links, or add redirects; nothing was changed here.
```

Bei einem kaputten Link endet der Befehl mit Exit 1, passt also in ein Skript oder einen CI-Schritt nach einem Deploy; `--exit-zero` behält 0.

## 2. Was es abfragt

Für die Produktionsadresse jedes Projekts (seine eigene Domain, sonst seine URL) liest es die `<a href>`-Links der Startseite und die Adressen in `/sitemap.xml`. Bis zu `--max` (60) je Seite werden nacheinander abgefragt, mit `HEAD` und mit `GET`, wo ein Server `HEAD` ablehnt.

- **Kaputt**: 404, jedes andere 4xx oder 5xx oder keine Antwort.
- **Nicht geprüft**: 401, 403 und 429, eine Anmeldung oder ein Limit, was nicht am Link liegt.
- Ausgelassen: `mailto:`, `tel:`, `#`-Anker und `javascript:`.

## 3. Beheben, was es findet

Eine umgezogene Seite braucht eine Weiterleitung von der alten Adresse, damit Links von anderen Seiten und Suchergebnisse weiter funktionieren. Eine Seite, die weg ist, braucht einen entfernten Link, und ihre Adresse gehört aus der Sitemap. Weiterleitungen gehören in die Konfiguration des Anbieters (`redirects` in `vercel.json`, eine Datei `_redirects` bei Netlify und Cloudflare Pages). Ob http:// und der www-Zwilling gut weiterleiten, prüft [Produktionsseiten prüfen](https://deploycenter.app/de/anleitungen/produktionsseiten-pruefen/).

## 4. In der Mac-App und für Agenten

In der Mac-App hat die Befehlspalette „Kaputte Links der Seiten kopieren (Markdown)“. Ein KI-Agent mit dem [MCP-Server](https://deploycenter.app/de/docs/integrations/mcp/) fragt mit `deploys_link_check`.

## Fragen

### Ändert deploys link-check etwas?

Nein. Es fragt jede Adresse ab wie ein Browser und zeigt an. Keine Seite, keine Weiterleitung und keine Einstellung wird geändert.

### Warum werden nur 60 Links geprüft?

Es fragt einen Link nach dem anderen ab, um deine Seite nicht zu überfluten; `--max` nimmt bis zu 1000.

### Warum ist ein Link nicht geprüft?

Er antwortete mit 401, 403 oder 429: eine Anmeldung, eine Sperre für automatische Abrufe oder ein Limit. Öffne ihn zur Sicherheit im Browser.

### Werden die Links jeder Seite geprüft?

Die Links der Startseite und jede Adresse in der Sitemap. Eine Seite ohne Sitemap wird nur von ihrer Startseite aus geprüft.
