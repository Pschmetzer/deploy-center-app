<!-- https://deploycenter.app/de/anleitungen/vercel-kosten-senken/ · 2026-12-30 · made by scripts/build-docs.py -->

# Vercel-Kosten senken: eine Checkliste

Sieh zuerst auf der Usage-Seite von Vercel nach, welcher Posten am meisten kostet, und geh diesen als Erstes an. Bei den meisten Teams mit vielen Projekten oder Pushes sind das die Builds. Der größte Hebel ist dann, weniger zu bauen: Vorschauen weglassen, die niemand öffnet, unveränderte Projekte überspringen und Produktion nach deinem Zeitplan statt bei jedem Push deployen.

## Finde heraus, wofür du zahlst

- **Öffne die Usage-Seite** (Team Settings → Usage) und sortiere nach Kosten. Notiere Builds, Functions, Image Optimization und Datentransfer getrennt.
- **Setze ein Budget.** Spend Management benachrichtigt dich, wenn du einen selbst gewählten Betrag erreichst, und kann Projekte bei diesem Betrag pausieren.
- **Zähle eine Woche lang die Builds je Projekt** im Tab Deployments. Vergleiche das damit, wie oft du wirklich etwas live brauchtest.

## Weniger bauen

- **Schalte Auto-Deploy für die Produktion ab** und deploye einmal, wenn die Arbeit fertig ist. [Drei Wege](https://deploycenter.app/de/anleitungen/vercel-auto-deploy-abschalten/).
- **Lass Vorschauen für Bots und KI-Agenten weg**: Dependabot, Renovate, Agenten-Branches. [So geht es](https://deploycenter.app/de/anleitungen/vercel-bei-jedem-push-nicht-bauen/).
- **Überspringe unveränderte Projekte im Monorepo** mit der Skip-Einstellung, `turbo query affected` oder einem [Ignored Build Step](https://deploycenter.app/de/anleitungen/vercel-ignored-build-step/).
- **Trenne Projekte, die du nicht mehr deployst.** Ein vergessenes Projekt an einem aktiven Repository baut bei jedem Push.
- **Pushe seltener.** Committe frei, pushe, wenn ein Stück Arbeit fertig ist.

## Jeden Build billiger machen

- **Prüfe die Build-Maschine.** Größere Maschinen sind schneller fertig, kosten aber mehr je Minute. Nimm sie dort, wo Warten mehr kostet als die Maschine.
- **Lass den Build-Cache an.** Ein Redeploy ohne Cache baut alles neu.
- **Verschlanke den Build.** Führe Tests, Linting und Typprüfung nicht zweimal aus, wenn die CI sie schon gemacht hat; erzeuge keine Seiten, die niemand besucht.
- **Baue woanders, wenn das für dich billiger ist**: `vercel build` in der CI, dann `vercel deploy --prebuilt`. Du zahlst stattdessen CI-Minuten.

## Über die Builds hinaus

- **Functions:** Sieh auf der Usage-Seite Laufzeit und Speicher je Function an. Cache Antworten, die sich nicht bei jeder Anfrage ändern.
- **Image Optimization:** Begrenze Bildgrößen und Formate in der Framework-Konfiguration und liefere ohnehin kleine statische Bilder unverändert aus.
- **Datentransfer:** Setze Cache-Header für statische Dateien und suche nach großen Dateien, die aus dem Projekt ausgeliefert werden.

**Ehrliche Abwägungen.** Weniger Vorschauen bedeuten weniger Review-Links. Manuelle Produktions-Deploys bedeuten, dass ein Fix auf dich wartet. Eine kleinere Build-Maschine bedeutet langsamere Builds. Wähle, was zur Arbeitsweise deines Teams passt.

## Beziffere es

Der [Build-Kosten-Rechner](https://deploycenter.app/de/vercel-build-kosten-rechner/) schätzt, was Auto-Deploy bei deinen Projekten, Pushes und Kosten je Build im Monat kostet und was Deployen von Hand kosten würde. [Deploy Center](https://deploycenter.app/de/) zeigt die echten Build-Kosten der letzten 7 Tage neben dem, was auf den Deploy wartet.

Im Terminal beziffern zwei Befehle deine eigenen Projekte. Beide lesen nur, beide sind Schätzungen:

```
deploys simulate   # was Auto-Deploy im Monat kostet, verglichen mit einmal am Tag
deploys ledger     # was das Abschalten seitdem gespart hat
```

## Fragen

### Was kostet bei Vercel meist am meisten?

Das ist je Team verschieden, sieh also auf die Usage-Seite. Bei vielen Projekten oder häufigen Pushes sind Builds oft der größte Posten, und sie lassen sich auch am leichtesten senken.

### Geht beim Abschalten von Auto-Deploy etwas kaputt?

Nein. Deployments, Domains und Umgebungsvariablen bleiben. Du deployst von Hand, und automatische Vorschauen entfallen, außer du behältst sie für einige Branches.

### Kann ich meine Vercel-Rechnung deckeln?

Mit Spend Management legst du einen Betrag fest, wirst benachrichtigt und kannst Projekte pausieren, wenn er erreicht ist.

### Ersetzt Deploy Center Vercel?

Nein. Es ist eine kostenlose Mac-App, die steuert, wann deine Projekte bei Vercel und Render deployen. Deine Projekte bleiben, wo sie sind.
