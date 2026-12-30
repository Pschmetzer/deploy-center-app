<!-- https://deploycenter.app/de/anleitungen/build-grenzen-auf-einen-blick-vercel-netlify-render/ · 2026-12-30 · made by scripts/build-docs.py -->

# Build-Grenzen auf einen Blick: Vercel, Netlify und Render

Vercel begrenzt Deployments pro Tag und Stunde und berechnet CPU-Minuten. Die Credit-Tarife von Netlify zählen erfolgreiche Produktions-Deploys, keine Minuten. Render zählt Pipeline-Minuten pro Workspace. Diese Seite nennt die Zahlen aus der Doku der Anbieter, Stand 25. Dezember 2026, ohne Rangliste.

## Die Tabelle

|  | Vercel | Netlify (Credit-Tarife) | Render |
| --- | --- | --- | --- |
| Was gezählt wird | CPU-Minuten eines Builds, Deployments | 15 Credits je erfolgreichem Produktions-Deploy | Pipeline-Minuten |
| Im Monat enthalten | Hobby: ein Kontingent; Pro: ein Guthaben | Free 300, Personal 1.000, Pro ab 3.000 Credits | Hobby 500, Pro 1.000, Scale 5.000 Minuten |
| Previews | bauen wie die Produktion | 0 Credits | berechnet wie der Basis-Service, solange sie laufen, dazu Pipeline-Minuten |
| Builds zur selben Zeit | Hobby 1; Pro bis zu 500 | siehe Tarif | einer pro Service |
| Längster Build | 45 Minuten | siehe Tarif | 120 Minuten für den Build-Befehl |
| Deployments | Hobby 100, Pro 6.000 am Tag | keine Zahl auf der Credit-Seite | keine Zahl auf der Build-Seite |
| An der Grenze | auf das Zeitfenster warten; Budgets können Projekte pausieren | alle Projekte des Teams pausieren, bis es wieder Credits gibt | Builds ruhen bis Monatsende, außer es dürfen Minuten nachgekauft werden |

„Siehe Tarif“ heißt: Die oben genannten Seiten nennen keine Zahl, also steht hier auch keine.

## Was die Einheiten bedeuten

- **Vercel:** Eine CPU-Minute ist eine Build-Minute mal die Kerne der Maschine. Die Zeit wird auf volle Minuten aufgerundet. Ein vom [Ignored Build Step](https://deploycenter.app/de/docs/glossary/#ignored-build-step) abgebrochener Build zählt trotzdem als Deployment.
- **Netlify:** Credits bezahlen auch Datenverkehr, Anfragen und Rechenzeit, Deploys und Besucher teilen sich also ein Guthaben. Fehlgeschlagene Deploys und Rollbacks kosten keine. Teams in älteren Tarifen zählen weiter Build-Minuten.
- **Render:** Build-Befehl, Pre-Deploy-Befehl und das Bauen von Docker-Images verbrauchen alle Pipeline-Minuten.

## Nachsehen, wo du stehst

1. Vercel: die Seite **Usage** des Teams, oder `deploys costs` für die Build-Kosten pro Tag.
2. Netlify: die Abrechnungsseite des Teams.
3. Render: die Seite **Billing** mit den Pipeline-Minuten des Monats.

`deploys simulate` schätzt, wie viele Builds im Monat die Pushes auf deine Deploy-Branches starten.

## Unter den Grenzen bleiben

Weniger Builds helfen bei jeder dieser Einheiten. Überspringe, was ein Push nicht berührt, überspringe Branches, die niemand ansieht, und [schalte Auto-Deploy ab](https://deploycenter.app/de/anleitungen/vercel-auto-deploy-abschalten/), wo die Produktion auf eine Entscheidung warten kann.

**Der Preis dafür.** So eine Tabelle veraltet. Öffne die verlinkte Seite, bevor du dich für einen Tarif entscheidest.

## Fragen

### Welcher Anbieter ist am günstigsten?

Das sagt diese Seite nicht. Die Einheiten sind verschieden, und in den meisten Rechnungen stecken auch Datenverkehr und Rechenzeit, die von deiner Website abhängen.

### Warum fehlt Cloudflare Pages?

Die Doku war beim Schreiben dieser Seite nicht lesbar, und Zahlen ohne Quelle bleiben weg.

### Zählen Rollbacks?

Bei Netlify kosten sie keine Credits. Bei Vercel zeigt ein Rollback die Produktion auf ein vorhandenes Deployment und baut nichts.
