<!-- https://deploycenter.app/de/anleitungen/vercel-deployment-limit-erreicht/ · 2026-12-30 · made by scripts/build-docs.py -->

# Vercel: Deployment-Limit erreicht, was jetzt?

Warte, bis das Zeitfenster vorbei ist: Die Grenzen gelten pro Tag und pro Stunde. Bei Hobby sind es 100 Deployments am Tag und 100 pro Stunde, bei Pro 6.000 am Tag und 450 pro Stunde. Halte bis dahin an, was Deployments erzeugt: Pushes von Agenten und Bots und jedes weitere Projekt am selben Repository.

## Welche Grenzen es gibt

Laut der Seite von Vercel am 25. Dezember 2026:

| Grenze | Hobby | Pro |
| --- | --- | --- |
| Deployments pro Tag | 100 | 6.000 |
| Deployments pro Stunde | 100 | 450 |
| Builds zur selben Zeit | 1 | bis zu 500 mit On-Demand-Builds |
| Build-Zeit pro Deployment | 45 Minuten | 45 Minuten |

Die Grenzen pro Tag und Stunde gelten für den Eigentümer, also das Team oder Konto, nicht für ein Projekt. Zehn Projekte an einem Repository verbrauchen zehn Deployments pro Push.

## Was zählt, obwohl nichts gebaut wurde

Ein Build, den ein [Ignored Build Step](https://deploycenter.app/de/anleitungen/vercel-ignored-build-step/) abbricht, zählt trotzdem: Laut Vercel zählen so abgebrochene Builds zu den Grenzen für Deployments und gleichzeitige Builds. Ein Skript zum Überspringen spart also Build-Minuten, aber keine Deployments.

## 1. Die dringende Änderung live bekommen

Es gibt keinen Schalter, der das Fenster zurücksetzt. Ist die Live-Version kaputt, braucht ein Rollback keinen neuen Build: `deploys vercel rollback <projekt>` holt das vorige Deployment zurück.

Pushe nicht noch einmal, um es „neu zu versuchen“. Jeder Push verlangt ein weiteres Deployment.

## 2. Keine Deployments mehr erzeugen

1. Schalte Deployments für Branches ab, die niemand ansieht. In `vercel.json`:

```
{
  "$schema": "https://openapi.vercel.sh/vercel.json",
  "git": { "deploymentEnabled": { "dependabot/**": false, "renovate/**": false } }
}
```

1. Trenne Projekte vom Repository, die du nicht mehr brauchst.
2. Schalte Auto-Deploy dort ab, wo die Produktion ein- oder zweimal am Tag live gehen darf: `deploys vercel autodeploy-off --all`. Ein Push erzeugt dann gar kein Deployment.

## 3. Den Rest in einem Rutsch deployen

`deploys changed` zeigt, bei welchen Projekten Commits warten. `deploys deploy-changed --yes` deployt jedes davon einmal, egal wie viele Commits warten.

**Der Preis dafür.** Ohne Auto-Deploy gibt es für diese Projekte keine automatischen Previews. Eine Branch-Regel behält sie für Menschen und lässt sie für Bots weg.

## Rückgängig machen

Nimm die Branch-Regeln aus der `vercel.json`, oder führe `deploys vercel autodeploy-on --all` für Projekte aus, die hier abgeschaltet wurden.

## Fragen

### Wann wird die Grenze zurückgesetzt?

Die Fenster dauern 86.400 Sekunden (ein Tag) und 3.600 Sekunden (eine Stunde). Die API von Vercel nennt den Zeitpunkt in ihren Rate-Limit-Headern.

### Zählen fehlgeschlagene Deployments?

Begrenzt ist das Anlegen von Deployments. Rechne also damit, dass ein fehlgeschlagenes wie jedes andere zählt.

### Löst ein bezahlter Tarif das Problem?

Er hebt die Zahlen an, und Builds werden dann berechnet. Kommen die meisten Deployments von Pushes, die niemand ansieht, hilft es in jedem Tarif, weniger davon zu starten.
