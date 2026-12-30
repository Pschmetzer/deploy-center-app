<!-- https://deploycenter.app/de/vergleich/deploy-center-oder-vercel-spend-management/ · 2026-12-30 · made by scripts/build-docs.py -->

# Vercel Spend Management oder Builds abschalten: Deckel oder Ursache

Ein Ausgabenlimit wirkt auf die Rechnung, nachdem Builds passiert sind. Auto-Deploy abzuschalten wirkt auf die Ursache: den Build pro Push. Deploy Center hat zusätzlich eine Budget-Bremse für Deploys, die es startet. Nimm zuerst den Ursachen-Schalter und einen Deckel als Netz.

## Vier Werkzeuge, vier Aufgaben

|  | Vercel Spend Management | Ignored Build Step | Auto-Deploy aus | Budget-Bremse von Deploy Center |
| --- | --- | --- | --- | --- |
| Wirkt auf | Die Ausgaben des Teams | Welche Pushes bauen | Den Build, den ein Push startet | Deploys, die mit Deploy Center gestartet werden |
| Was es tut | Meldet bei einem Betrag deiner Wahl und kann Projekte pausieren, wenn er erreicht ist | Ein Skript entscheidet pro Push: Exit-Code 0 überspringt den Build. Ein übersprungener Build zählt trotzdem als Deployment | Ein Push baut nicht mehr; du deployst, wenn du entscheidest | `deploy-changed --yes` stoppt, bevor die Kosten dieses Monats plus Plan das Budget überschreiten würden; `--force "Grund"` geht durch und wird im Journal festgehalten |
| Deckt Pushes, die du nicht gestartet hast | Ja, als Teil der Summe | Ja, das Skript läuft bei jedem Push | Es verhindert sie | Nein. Es sichert nur Deploys, die hier gestartet werden |
| Wo du es setzt | Im Dashboard von Vercel | In den Projekteinstellungen oder in `vercel.json` | Vercel und Render mit einem Klick; andere Anbieter optional | `deploys budget set 50` (mit `--strict` stoppt es, wenn die Ausgaben nicht lesbar sind) |

## Was die Budget-Bremse liest

Sie addiert die Vercel-Build-Kosten dieses Monats bis gestern (`deploys costs`) und die Schätzung für den Lauf. Sind die Kosten nicht lesbar, warnt sie und macht weiter; mit `--strict` stoppt sie stattdessen. Render hat keine Abrechnungs-API und steckt nicht in der Summe. Die Zahlen sind Schätzungen, nimm die Bremse also als Geländer.

## In welcher Reihenfolge

1. Auto-Deploy abschalten: der größte und billigste Schnitt. Siehe [wohin Build-Minuten gehen](https://deploycenter.app/de/blog/builds-zaehlen-bevor-du-kuerzt/).
2. Ein Budget in Deploy Center setzen für die Deploys, die du startest.
3. Ein Limit beim Anbieter als Netz behalten für das, was keines deckt: Previews, andere Mitglieder, alles, was zwischendurch gepusht wird.

Vercel prüft alle paar Minuten, die Ausgaben können den Betrag also überschreiten, bevor Projekte pausieren, und ein pausiertes Projekt ist für Besucher nicht erreichbar. Quellen, gelesen am 25. Dezember 2026: [Spend Management](https://vercel.com/docs/spend-management) und [Managing Builds](https://vercel.com/docs/builds/managing-builds). Die Schritte stehen in [Spend Management: Budget und Pause](https://deploycenter.app/de/anleitungen/vercel-spend-management-budget-und-pause/).

## Fragen

### Stoppt ein Budget einen Push-Build?

Nein. Die Bremse sichert Deploys, die mit Deploy Center gestartet werden. Ein Anbieter, der bei Push noch baut, ist nicht betroffen.

### Kann ich den bisherigen Monat sehen?

Ja: `deploys forecast` rechnet die Build-Kosten dieses Monats bis zum Monatsende hoch, und `deploys costs` listet die Kosten pro Tag.

### Kann CI dieselbe Idee nutzen?

Ja. Die GitHub Action hat die Eingabe `max-cost`, die scheitert, bevor etwas deployt wird, wenn die Schätzung höher ist.
