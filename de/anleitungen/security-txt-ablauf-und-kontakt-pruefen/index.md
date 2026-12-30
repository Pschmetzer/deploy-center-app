<!-- https://deploycenter.app/de/anleitungen/security-txt-ablauf-und-kontakt-pruefen/ · 2026-12-30 · made by scripts/build-docs.py -->

# security.txt: Ablauf und Kontakt auf jeder Seite prüfen

Eine `security.txt` (RFC 9116) unter `/.well-known/security.txt` sagt jemandem, der eine Sicherheitslücke findet, wohin er sie melden kann. Sie braucht ein `Contact`- und ein `Expires`-Feld, und eine abgelaufene Datei zählt wie keine. `deploys security-txt` holt sie von jeder Produktionsseite und meldet ein fehlendes Contact, ein fehlendes oder vergangenes Expires und eines, das in 30 Tagen abläuft. Es liest nur.

## 1. Aufrufen

```
deploys security-txt
deploys security-txt shop-web
deploys security-txt --json
```

Die Antwort sieht so aus (erfundene Projekte; die Ausgabe ist englisch):

```
security.txt on the production sites, most problems first:
  vercel:shop-web  1 contacts, expires 2026-10-01
    PROBLEM  expired 73 days ago
  netlify:docs-web  none
    note     no security.txt: a researcher who finds a hole has no address to report it
  render:api  2 contacts, expires 2027-06-30
Write one at https://securitytxt.org and serve it as /.well-known/security.txt. Nothing was changed here.
```

Bei einem Problem endet der Befehl mit Exit 1, passt also in ein Skript; `--exit-zero` behält 0. Eine Seite ohne Datei ist ein Hinweis, kein Problem.

## 2. Was es prüft

- **Probleme**: eine Datei ohne `Contact`-Feld, ohne `Expires`-Feld oder nach ihrem Expires-Datum.
- **Hinweise**: gar keine Datei, Expires in weniger als 30 Tagen oder mehr als ein Jahr voraus (RFC 9116 verlangt weniger, damit die Datei wieder angesehen wird).

Es folgt Weiterleitungen. Eine Antwort, die nicht 200 ist, oder eine HTML-Seite (ein Soft-404, der jeden Pfad beantwortet) zählt als keine Datei.

## 3. Die Datei schreiben oder erneuern

Leg eine reine Textdatei unter `/.well-known/security.txt` ab. Auf Vercel, Netlify und Cloudflare Pages ist das in den meisten Frameworks `public/.well-known/security.txt` (der Ordner, den der Anbieter unverändert ausliefert). Eine kurze (erfundene Adressen):

```
Contact: mailto:security@shop.example
Expires: 2027-11-30T23:00:00Z
Preferred-Languages: en, de
Canonical: https://shop.example/.well-known/security.txt
Policy: https://shop.example/security-policy
```

Setz Expires weniger als ein Jahr voraus und trag dir eine Erinnerung zum Erneuern in den Kalender ein; `deploys security-txt` meldet es 30 Tage vorher. Deploye die Änderung selbst und führ den Check danach erneut aus.

## 4. In der Mac-App und für Agenten

Die Karte „Seiten-Checks“ der Mac-App unter Einstellungen → Webseiten & Domains hat eine Zeile für security.txt, und `deploys site-check` führt den Check mit den anderen aus. Ein KI-Agent mit dem [MCP-Server](https://deploycenter.app/de/docs/integrations/mcp/) fragt mit `deploys_security_txt`.

## Fragen

### Ändert deploys security-txt etwas?

Nein. Es holt je Seite eine Datei und zeigt, was es gefunden hat. Nichts startet einen Build, einen Deploy oder einen Rollback ohne Klick oder einen Befehl mit `--yes`.

### Brauche ich eine security.txt?

Gesetzlich vorgeschrieben ist sie nicht, aber sie ist der eine Ort, an dem jemand nach einer Adresse sucht. Ohne sie geht eine Meldung an ein Support-Postfach oder nirgendwohin.

### Warum ist Expires wichtig?

RFC 9116 sagt, eine abgelaufene Datei soll nicht genutzt werden; wer eine Lücke meldet, behandelt sie also wie keine. Das Datum lässt dich den Kontakt mindestens einmal im Jahr wieder ansehen.
