<!-- https://deploycenter.app/de/anleitungen/produktionsseiten-pruefen/ · 2026-12-30 · made by scripts/build-docs.py -->

# Produktionsseiten prüfen: DNS, SEO, Header

Eine Seite kann live sein und für Besucher trotzdem kaputt oder vor Suchmaschinen versteckt. `deploys site-check` prüft die Produktionsseiten all deiner Projekte in einem Lauf, der nur liest.

Er führt fünfzehn Checks aus und ändert nichts:

- das DNS jeder eigenen Domain zeigt auf den Anbieter, bei dem das Projekt läuft
- keine Seite ist versehentlich vor Suchmaschinen versteckt
- Sicherheits-Header, benotet von A bis F
- http:// und der www-Zwilling führen zu einer https-Adresse
- keine Seite lädt etwas über einfaches http://
- die Flags der Cookies
- ein Deploy erreicht die Browser sofort
- Seiten werden komprimiert gesendet
- Head-Tags: Titel, Viewport, Canonical-Link, Link-Vorschau
- die alten TLS 1.0 und 1.1 werden nicht mehr angenommen
- eine fehlende Seite antwortet mit 404
- eine gültige security.txt
- Bilder haben Alt-Text und laden in vernünftiger Größe
- die Sitemap lädt und nennt Adressen, die antworten
- Links, Schaltflächen und Formularfelder haben Namen, die ein Screenreader sagen kann

## 1. Aufrufen

```
deploys site-check                # alle fünfzehn, je eine Zeile
deploys site-check shop-web       # ein Projekt
deploys dns-check
deploys seo-check
deploys headers-check
deploys redirect-check
deploys mixed-content
deploys cookie-check
deploys cache-check
deploys compress-check
deploys meta-check
deploys tls-check
deploys notfound-check
deploys security-txt
deploys image-check
deploys sitemap-check
deploys access-check
deploys site-check --json
```

Die Antwort sieht so aus (erfundene Projekte und Domains; die Ausgabe ist englisch):

```
Site checks:
  DNS             3 domains, 1 not pointing at their host: shop.example
  Search engines  3 sites, 1 HIDDEN: shop-web (robots.txt disallows all)
  Headers         shop-web C, docs-web A, blog-web F (1 without HSTS and frame protection)
  Redirects       3 domains, 1 redirect badly: blog.example
  Mixed content   1 blocked, 2 warned: blog-web
  Cookies         4 cookies, none weak
  Caching         a deploy reaches browsers at once
  Compression     text files are sent compressed
  Head tags       1 to fix: docs-web
  TLS             no site accepts TLS 1.0 or 1.1
  Missing pages   1 do not answer 404: blog-web
  security.txt    valid where there is one; 2 sites have none
  Images          2 to fix: shop-web
  Sitemap         every site has one, its addresses answer
  Accessibility   1 to fix: shop-web
Details: deploys dns-check, seo-check, headers-check, redirect-check, mixed-content, cookie-check, cache-check, compress-check, meta-check, tls-check, notfound-check, security-txt, image-check, sitemap-check, access-check. Nothing was changed.
```

Jeder Check läuft auch allein, mit seinen eigenen Einzelheiten. Bei einem Problem enden die Befehle mit Exit 1, passen also in ein Skript oder einen CI-Schritt; `--exit-zero` behält 0.

## 2. Was jeder Check ansieht

- **DNS** (`deploys dns-check`): der CNAME, sonst die A-Einträge jeder eigenen Domain, vom Resolver deines Macs. ok, wenn er auf den Anbieter des Projekts zeigt, elsewhere, wenn er einen anderen Anbieter nennt (ein halb fertiger Umzug), none, wenn der Name sich nicht auflösen lässt, unknown hinter einem Proxy.
- **Suchmaschinen** (`deploys seo-check`): Startseite und `/robots.txt` jeder Produktionsadresse. Gemeldet werden ein noindex in Header oder Meta-Tag und eine robots.txt mit `Disallow: /` für alle Crawler, die Staging-Einstellung, die in Produktion gelandet ist. Vorschauen werden nicht geprüft; sie sollen versteckt bleiben.
- **Sicherheits-Header** (`deploys headers-check`): HSTS (180 Tage oder mehr), Content-Security-Policy, nosniff, Einbettungsschutz, Referrer-Policy und Permissions-Policy. Alle sechs ergeben ein A. Ein Server- oder X-Powered-By-Header mit Versionsnummer wird notiert.
- **Weiterleitungen** (`deploys redirect-check`): http:// und https:// jeder eigenen Domain und ihres Zwillings (www.example.com zu example.com und umgekehrt). http:// soll auf https:// enden und jede Adresse, die antwortet, auf derselben.
- **Gemischte Inhalte** (`deploys mixed-content`): Skripte, Stylesheets, Bilder, Frames, Medien und Schriften, die die Startseite über einfaches http:// lädt. Browser sperren so geladene Skripte, Styles und Frames und warnen bei Bildern und Medien.
- **Cookies** (`deploys cookie-check`): Secure, HttpOnly und SameSite jedes Cookies, das die Startseite setzt. Schwach: kein Secure auf einer https-Seite oder ein Sitzungs-Cookie, das Skripte lesen können. Behalten werden nur Namen, nie ein Wert.
- **Caching** (`deploys cache-check`): das Cache-Control der Startseite und von bis zu sechs ihrer Skripte und Stylesheets. Ein Problem: HTML, das länger als fünf Minuten ohne Revalidierung behalten wird, oder eine Datei ohne Inhalts-Hash im Namen, die einen Tag oder länger behalten wird, sodass ein Deploy die Browser nicht sofort erreicht.
- **Komprimierung** (`deploys compress-check`): dieselben Dateien, mit der Bitte um brotli oder gzip. Ein Problem: eine Textdatei über 1 KB, unkomprimiert gesendet. Ein Hinweis: gzip, wo brotli kleiner wäre.
- **Head-Tags** (`deploys meta-check`): Titel, Viewport, lang, Beschreibung, Canonical-Link und die Open-Graph-Tags der Startseite. Ein Problem: kein Titel, kein Viewport, ein Canonical-Link auf einen anderen Host (oft Staging oder die eigene Adresse der Plattform) oder ein Vorschaubild, das nicht lädt.
- **TLS-Versionen** (`deploys tls-check`): curl fragt jede Produktionsadresse wie ein Browser, dann nur mit TLS 1.3 und nur mit TLS 1.0 oder 1.1. Ein Problem: Die alten Versionen werden noch angenommen (Browser haben sie 2020 abgeschaltet); stell die niedrigste Version in den Einstellungen des Anbieters oder CDNs auf 1.2. Hinweise: kein TLS 1.3, nur HTTP/1.1.
- **Fehlende Seiten** (`deploys notfound-check`): ein erfundener Pfad, den es nicht geben kann. Ein Problem: Er antwortet mit 200, ein „Soft-404“, den Suchmaschinen indexieren und Monitore übersehen (häufig bei Single-Page-Apps, die jeden Pfad mit index.html beantworten), oder mit einem Serverfehler. Hinweise: eine Weiterleitung statt eines 404 und eine 404-Seite ohne Link zurück.
- **security.txt** (`deploys security-txt`): `/.well-known/security.txt` (RFC 9116), wo jemand, der eine Lücke findet, nach einer Adresse sucht. Ein Problem: kein Contact-Feld, kein Expires-Feld oder ein Expires-Datum in der Vergangenheit. Hinweise: gar keine Datei, Expires in weniger als 30 Tagen oder mehr als ein Jahr voraus.
- **Bilder** (`deploys image-check`): die ersten 20 Bilder der Startseite, jedes einmal geladen. Ein Problem: kein alt-Attribut (Screenreader lesen den Dateinamen vor; `alt=""` ist für ein schmückendes Bild in Ordnung), ein Bild, das nicht lädt, oder eines über 500 KB. Hinweise: keine Breite und Höhe (die Seite springt beim Laden), ein JPEG oder PNG über 100 KB (WebP oder AVIF ist meist viel kleiner).
- **Sitemap** (`deploys sitemap-check`): die in robots.txt genannte Sitemap, sonst `/sitemap.xml`; ihre Adressen werden gezählt und die ersten zehn abgefragt. Ein Problem: eine in robots.txt genannte Sitemap, die nicht als XML lädt, Adressen auf einem anderen Host (oft Staging) oder Adressen, die mit 404 oder 500 antworten. Hinweise: gar keine Sitemap, Adressen, die weiterleiten (nenn die endgültigen), kein lastmod oder ein neuestes lastmod, das älter als 180 Tage ist.
- **Barrierefreiheit** (`deploys access-check`): das HTML der Startseite, wie es ausgeliefert wird. Ein Problem: ein Link oder eine Schaltfläche ohne Text, den ein Screenreader sagen könnte (keine Wörter, kein `aria-label`, kein Bild mit Alt-Text darin), ein Formularfeld ohne Beschriftung (ein Platzhalter ist keine) oder ein Viewport, der Zoomen sperrt. Hinweise: kein `<h1>` oder mehr als eins, übersprungene Überschriftsebenen, iframes ohne Titel. Es ist ein erster Blick, keine Prüfung nach Norm.

## 3. Beheben, was es findet

Behoben wird in den Einstellungen des Anbieters oder im Build, nie von Deploy Center. Sicherheits-Header gehören in die Konfiguration des Anbieters: `headers` in `vercel.json`, `[[headers]]` in `netlify.toml` oder eine Datei `_headers` bei Netlify und Cloudflare Pages:

```
/*
  Strict-Transport-Security: max-age=31536000; includeSubDomains
  Content-Security-Policy: default-src 'self'; frame-ancestors 'none'
  X-Content-Type-Options: nosniff
  X-Frame-Options: DENY
  Referrer-Policy: strict-origin-when-cross-origin
  Permissions-Policy: camera=(), microphone=(), geolocation=()
```

Probier eine Content-Security-Policy erst an einer Vorschau aus: Eine strenge kann deine eigenen Skripte sperren. Für Weiterleitungen legst du in den Domain-Einstellungen des Anbieters eine Hauptdomain fest und lässt die andere dorthin weiterleiten. Bei einer versteckten Seite nimm das noindex oder das `Disallow: /` aus dem Produktions-Build. Zertifikate behandelt [prüfen, wann deine TLS-Zertifikate ablaufen](https://deploycenter.app/de/anleitungen/tls-zertifikat-ablauf-pruefen/).

## 4. In der Mac-App und für Agenten

Die Mac-App hat eine Karte „Seiten-Checks“ unter Einstellungen → Webseiten & Domains; „Alle prüfen“ führt dieselben Checks aus. Ein KI-Agent mit dem [MCP-Server](https://deploycenter.app/de/docs/integrations/mcp/) fragt mit `deploys_site_check` oder jeden Check einzeln: `deploys_dns_check`, `deploys_seo_check`, `deploys_headers_check`, `deploys_redirect_check`, `deploys_mixed_content`, `deploys_cookie_check`, `deploys_cache_check`, `deploys_compress_check`, `deploys_meta_check`, `deploys_tls_check`, `deploys_notfound_check`, `deploys_security_txt`, `deploys_image_check`, `deploys_sitemap_check`, `deploys_access_check`.

## Fragen

### Ändert deploys site-check etwas?

Nein. Es liest DNS-Antworten und ruft Seiten mit curl ab. Kein Eintrag, kein Header und keine Einstellung wird geändert, und nichts startet einen Build, einen Deploy oder einen Rollback ohne Klick oder einen Befehl mit `--yes`.

### Was verlässt meinen Mac?

DNS-Anfragen an deinen eigenen Resolver und gewöhnliche Abrufe deiner eigenen Seiten, wie ein Browser sie macht. Kein Konto und kein Schlüssel wird irgendwohin geschickt.

### Warum ist eine Domain unknown?

Sie antwortet über einen Proxy wie Cloudflare oder mit einer Adresse, die der Check nicht kennt. Sieh zur Sicherheit in den Domain-Einstellungen des Anbieters nach.

### Warum wird meine Vorschau nicht auf noindex geprüft?

Vorschauen sollen vor Suchmaschinen versteckt sein. Nur die Produktionsadresse zählt: die eigene Domain, sonst die URL des Projekts.
