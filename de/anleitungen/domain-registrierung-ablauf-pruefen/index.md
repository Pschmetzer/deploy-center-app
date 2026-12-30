<!-- https://deploycenter.app/de/anleitungen/domain-registrierung-ablauf-pruefen/ · 2026-12-30 · made by scripts/build-docs.py -->

# Domains finden, deren Registrierung bald ausläuft, für jedes Projekt

`deploys domains-expiry` nimmt die eigenen Domains jedes Projekts (die Adressen der Anbieter ausgenommen), kürzt jede auf ihren registrierten Namen (`shop.example.com` → `example.com`) und fragt sie einmal in RDAP ab, den öffentlichen Registrierungsdaten. Es listet sie, die nächste zuerst, und endet mit Exit 1, wenn eine in 30 Tagen (`--warn`) ausläuft oder ausgelaufen ist. Gesendet wird nur der Domainname, die Antwort bleibt einen Tag gespeichert. Es liest nur.

## 1. Aufrufen

```
deploys domains-expiry
deploys domains-expiry --warn 60
deploys domains-expiry --json
```

Die Antwort sieht so aus (erfundene Domains und Projekte; die Ausgabe ist englisch):

```
Domain registrations, soonest first:
  old-shop.example  RAN OUT 3 days ago  RENEW SOON
    vercel:shop-legacy
  shop.example  12 days, until 2027-01-04  RENEW SOON
    vercel:shop-web, render:shop-api
  docs.example  287 days, until 2027-10-06
    netlify:docs-web
  blog.example.co.uk  unknown (RDAP did not say)
    render:blog-web
Renew at your registrar; nothing was changed here.
```

`--exit-zero` behält den Exit-Code 0, `--json` liefert jede Domain mit `expires`, `daysLeft`, `state` (ok, warn, expired, unknown) und den Projekten, die sie nutzen.

## 2. Lesen

- **RENEW SOON**: Die Registrierung läuft innerhalb der Warntage aus. Verlängere sie beim Registrar oder prüf, ob die automatische Verlängerung an und die hinterlegte Karte gültig ist.
- **RAN OUT**: Die Domain ist bestenfalls in ihrer Nachfrist. Die meisten Registrare lassen dich einige Wochen zum normalen Preis verlängern, dann gegen Gebühr, danach ist der Name für alle frei.
- **unknown**: RDAP nannte kein Datum. Manche Länder-Registries veröffentlichen keins; schau beim Registrar nach.

Eine Registrierung ist nicht das TLS-Zertifikat: Das Zertifikat erneuert der Anbieter selbst, aber nur, solange die Domain dir gehört. Für die Zertifikate siehe [TLS-Zertifikate, die bald ablaufen](https://deploycenter.app/de/anleitungen/tls-zertifikat-ablauf-pruefen/).

## 3. Rechtzeitig Bescheid bekommen

```
# every Monday at 08:00: a mail from cron when a domain runs out within 45 days
0 8 * * 1  deploys domains-expiry --warn 45 >/dev/null || echo "renew a domain" | mail -s "domain expiry" you@example.com
```

Ein längeres `--warn` als die Erinnerung des Registrars gibt dir Zeit, wenn diese an eine alte Adresse geht. Von hier wird nichts von selbst verlängert.

## 4. In der Mac-App und für Agenten

In der Mac-App gibt es unter Einstellungen → Webseiten & Domains „Domain-Registrierungen“ mit einem Knopf „Prüfen“. Ein KI-Agent mit dem [MCP-Server](https://deploycenter.app/de/docs/integrations/mcp/) fragt mit `deploys_domains_expiry`.

## Fragen

### Was wird wohin gesendet?

Nur der registrierte Domainname, an rdap.org, das an die Registry weiterleitet. Kein Projektname, kein Schlüssel. Antworten bleiben einen Tag im Konfigurationsordner.

### Verlängert es etwas?

Nein. Es liest und zeigt an. Verlängert wird bei deinem Registrar; von hier startet auch nichts einen Build, einen Deploy oder einen Rollback.

### Warum steht eine Subdomain als ihre Eltern-Domain da?

Eine Subdomain hat keine eigene Registrierung: `app.shop.example` läuft mit `shop.example` aus. Bekannte zweite Ebenen wie `co.uk` behalten drei Teile.
