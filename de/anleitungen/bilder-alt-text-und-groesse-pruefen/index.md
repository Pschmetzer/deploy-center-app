<!-- https://deploycenter.app/de/anleitungen/bilder-alt-text-und-groesse-pruefen/ · 2026-12-30 · made by scripts/build-docs.py -->

# Bilder auf deinen Startseiten: Alt-Text, kaputt und zu groß

`deploys image-check` liest die ersten 20 Bilder jeder Produktions-Startseite und lädt jedes einmal. Probleme: ein `<img>` ohne `alt`-Attribut, ein Bild, das nicht lädt, und ein Bild über 500 KB. Hinweise: keine Breite und Höhe, wodurch die Seite beim Laden springt, und ein JPEG oder PNG über 100 KB, wo WebP oder AVIF meist viel kleiner ist. Es liest nur.

## 1. Aufrufen

```
deploys image-check
deploys image-check shop-web
deploys image-check --json
```

Die Antwort sieht so aus (erfundene Projekte und Dateien; die Ausgabe ist englisch):

```
Images on the production home pages, most problems first:
  vercel:shop-web  14 images, 3 problems, 2 notes
    /img/hero.png
      PROBLEM  1840 KB
      note     no width and height
    /icons/cart.svg
      PROBLEM  no alt attribute
    https://cdn.example/old-banner.jpg
      PROBLEM  does not load (404)
  netlify:docs-web  4 images
Give each <img> an alt text (alt="" when it only decorates) and shrink or convert the big ones. Nothing was changed here.
```

Bei einem Problem endet der Befehl mit Exit 1, passt also in ein Skript nach einem Deploy; `--exit-zero` behält 0.

## 2. Was es prüft

- **Kein alt-Attribut**: Ein Screenreader liest stattdessen den Dateinamen vor. `alt=""` ist richtig für ein Bild, das nur schmückt, und wird nicht gemeldet.
- **Lädt nicht**: jede Antwort außer 2xx oder 3xx, etwa ein Bild, das der letzte Deploy gelöscht hat.
- **Über 500 KB**: Ein Bild dieser Größe kann auf dem Handy den Großteil des Seitengewichts ausmachen.
- Hinweise: kein `width` und `height` (Layout-Verschiebung), ein JPEG oder PNG über 100 KB.

Bilder, die als `data:`-Adresse eingebettet sind, werden nicht geladen. Für das Gewicht der ganzen Seite siehe [Seitengewicht nach jedem Deploy](https://deploycenter.app/de/anleitungen/seitengewicht-nach-jedem-deploy/).

## 3. Beheben

```
<!-- beschreibt etwas: sag, was es zeigt -->
<img src="/img/team.webp" alt="The team at the 2026 launch" width="1200" height="630">

<!-- nur Schmuck: ein leeres alt, damit Screenreader es überspringen -->
<img src="/img/divider.svg" alt="" width="800" height="12">

<!-- ein großes Foto: ein modernes Format, das PNG als Rückfall -->
<picture>
  <source srcset="/img/hero.avif" type="image/avif">
  <img src="/img/hero.png" alt="Shop front page on a phone" width="1600" height="900">
</picture>
```

Next.js `next/image`, Astro `<Image>` und Nuxt Image setzen Breite und Höhe und wandeln das Format für dich um. Deploye die Änderung selbst und führ den Check danach erneut aus.

## 4. In der Mac-App und für Agenten

Die Karte „Seiten-Checks“ der Mac-App unter Einstellungen → Webseiten & Domains hat eine Zeile für Bilder, und `deploys site-check` führt den Check mit den anderen aus. Ein KI-Agent mit dem [MCP-Server](https://deploycenter.app/de/docs/integrations/mcp/) fragt mit `deploys_image_check`.

## Fragen

### Ändert deploys image-check etwas?

Nein. Es liest je Seite eine Seite, lädt ihre Bilder einmal und zeigt an. Nichts startet einen Build, einen Deploy oder einen Rollback ohne Klick oder einen Befehl mit `--yes`.

### Warum nur 20 Bilder?

Genug, um das große Titelbild, das Logo und die Icons im Kopf zu erfassen, ohne bei jedem Lauf eine ganze Galerie zu laden.

### Was ist ein guter Alt-Text?

Was das Bild jemandem sagt, der es nicht sieht, in wenigen Wörtern. Nicht „Bild von“, nicht der Dateiname. Ein Logo, das zur Startseite führt: der Name der Seite.
