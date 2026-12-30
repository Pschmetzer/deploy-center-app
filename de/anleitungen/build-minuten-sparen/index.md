<!-- https://deploycenter.app/de/anleitungen/build-minuten-sparen/ · 2026-12-30 · made by scripts/build-docs.py -->

# Build-Minuten sparen, bei jedem Hosting-Anbieter

Build-Minuten sind die Zahl der Builds mal die Dauer jedes Builds. Senke zuerst die Zahl: lass Pushes aus, die nicht live müssen, lass Projekte aus, die ein Commit nicht berührt hat, und lass einen Deploy viele Commits abdecken. Erst danach lohnt es, einen einzelnen Build zu beschleunigen.

## 1. Zähle, was baut

Jeder Push in ein verbundenes Repository startet einen Build für jedes damit verbundene Projekt, auf jedem Branch. Die Zahl ist also Pushes mal Projekte, nicht Releases.

```
Builds = Pushes x Projekte, die mit dem Repository verbunden sind
```

Die Nutzungsseite deines Anbieters zeigt, was wirklich abgerechnet wurde. Im Terminal liest Deploy Center dieselben Daten, wo der Anbieter sie liefert:

```
deploys costs 14        # Vercel: Kosten pro Tag der letzten 14 Tage
deploys history web 20  # die letzten 20 Deploys eines Projekts
deploys triggers        # Builds der letzten 24 Stunden, die niemand von hier gestartet hat
```

## 2. Streiche Builds, die größten zuerst

1. **Bots und Agenten.** Dependabot, Renovate und Coding-Agenten pushen auf eigene Branches. Lass deren Previews aus: [Vercel](https://deploycenter.app/de/anleitungen/vercel-bei-jedem-push-nicht-bauen/#bot-branches), [Netlify, Cloudflare Pages und Render](https://deploycenter.app/de/anleitungen/preview-builds-fuer-bots-vermeiden/).
2. **Projekte, die ein Commit nicht berührt hat.** In einem Monorepo baut ein Push jedes Projekt. Siehe [Ignore-Regeln für Monorepos](https://deploycenter.app/de/anleitungen/monorepo-unveraenderte-builds-ueberspringen/).
3. **Production nach deinem Zeitplan.** Schalte Auto-Deploy ab und deploye einmal, wenn die Arbeit fertig ist: [Vercel](https://deploycenter.app/de/anleitungen/vercel-auto-deploy-abschalten/), [Render](https://deploycenter.app/de/anleitungen/render-auto-deploy-abschalten/), [Netlify](https://deploycenter.app/de/anleitungen/netlify-builds-stoppen/), [Cloudflare Pages](https://deploycenter.app/de/anleitungen/cloudflare-pages-builds-stoppen/).
4. **Commits, die keinen Build brauchen.** Eine Änderung an der README oder an einem Kommentar braucht keinen Deploy. Render hat Build-Filter und `[skip render]` in der Commit-Nachricht; bei Vercel kann ein [Ignored Build Step](https://deploycenter.app/de/docs/glossary/#ignored-build-step) die Commit-Nachricht lesen.

## Bei Vercel warten viele Pushes auch

Vercel baut jedes Projekt, das mit dem Repository verbunden ist: Produktion auf dem Produktions-Branch, eine Vorschau auf jedem anderen Branch. Builds, die nicht in das passen, was dein Tarif gleichzeitig ausführt, warten in einer Warteschlange. Viele Pushes kosten also Geld und Zeit. Die Grenzen hängen von deinem Tarif ab: Lies sie auf der Preisseite von Vercel.

In Geld: Minuten = Builds × die Minuten, die ein Build dauert, und Kosten = Minuten × dein Preis pro Build-Minute, der auf deiner Usage-Seite bei Vercel steht. Drei Projekte, zwanzig Pushes am Tag und zwanzig Arbeitstage sind 1.200 Builds, noch bevor ein einziger Bot-Branch dazukommt.

Ein Deployment, das gar nicht entsteht (`git.deploymentEnabled` in `vercel.json` auf false, oder Auto-Deploy aus), stellt sich nie in die Warteschlange. `deploys deploy-changed --yes` deployt nur das Geänderte, und die Einstellung für gleichzeitige Builds verhindert, dass ein Sammel-Deploy alles auf einmal in die Warteschlange stellt.

## 3. Danach die verbleibenden Builds verkürzen

- Lass Tests und Lint in der CI laufen, nicht im Build-Befehl, es sei denn, der Build braucht sie.
- Installiere nur die Abhängigkeiten, die der Build braucht; baue im Monorepo die eine App, nicht den ganzen Workspace.
- Nutze den Abhängigkeits-Cache deines Anbieters. Was jeder Anbieter zwischenspeichert, ist verschieden; lies seine Build-Dokumentation, statt es anzunehmen.
- Suche zuerst den langsamen Schritt im Build-Log. `deploys logs web` zeigt das Ende des neuesten Build-Logs, Schlüssel und Tokens sind maskiert.

**Abwägung.** Weniger Builds heißt weniger Preview-Links und einen Fix, der erst nach deinem Deploy live ist. Behalte Previews dort, wo Menschen prüfen, und lass sie dort weg, wo niemand hinschaut.

## 4. Prüfe, was du gespart hast

Deploy Center schätzt die Wirkung und kennzeichnet die Zahlen als Schätzung:

```
deploys simulate --days 30   # Auto-Deploy einen Monat lang gegen einen Deploy am Tag
deploys ledger               # Builds und Geld, die seit dem Abschalten von Auto-Deploy gespart wurden
deploys price set vercel 0.008   # dein Preis pro Build-Minute, wo keine Abrechnung ihn nennt
```

Der [Build-Kosten-Rechner](https://deploycenter.app/de/vercel-build-kosten-rechner/) rechnet dasselbe im Browser mit deinen eigenen Zahlen.

## Fragen

### Ist es günstiger, weniger Builds oder schnellere Builds zu haben?

Weniger Builds. Ein Build, der nie startet, kostet nichts, ein schnellerer Build läuft trotzdem bei jedem Push. Mach beides, in dieser Reihenfolge.

### Kostet ein übersprungener Build etwas?

Sein Build-Befehl läuft nicht. Kostenlos ist er bei Vercel trotzdem nicht: Vercel zählt das abgebrochene Deployment für dein Deployment-Kontingent und deine gleichzeitigen Builds. Damit gar keins entsteht, setze `git.deploymentEnabled` in `vercel.json` auf false oder schalte Auto-Deploy ab. Bei anderen Anbietern zeigt die Nutzungsseite, wie dein Tarif ihn zählt.

### Gelten die Tipps bei jedem Anbieter?

Das Zählen und die Reihenfolge schon. Die Einstellungen unterscheiden sich je Anbieter, deshalb verweisen die Schritte auf je eine Anleitung pro Anbieter.

### Wo sehe ich meine echten Zahlen?

Auf der Nutzungs- oder Abrechnungsseite deines Anbieters. `deploys costs` zeigt die Vercel-Kosten pro Tag, `deploys simulate` schätzt den Rest aus deinem eigenen Deploy-Verlauf.
