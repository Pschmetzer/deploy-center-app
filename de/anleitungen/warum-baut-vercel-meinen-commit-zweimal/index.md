<!-- https://deploycenter.app/de/anleitungen/warum-baut-vercel-meinen-commit-zweimal/ · 2026-12-30 · made by scripts/build-docs.py -->

# Warum baut Vercel meinen Commit zweimal?

Außer dem Push startet noch etwas einen Build. Meist ist es ein GitHub-Actions-Workflow mit `vercel deploy`, während die Git-Anbindung noch an ist, ein zweites Vercel-Projekt am selben Repository, ein Deploy-Hook, oder ein Pull Request, der einmal als Preview und nach dem Merge noch einmal baut.

## 1. Nachsehen, was die Builds gestartet hat

Öffne **Deployments** im Projekt und vergleiche die beiden Einträge: Projekt, Umgebung (Production oder Preview), Branch und Commit.

| Was du siehst | Wahrscheinliche Ursache |
| --- | --- |
| gleiches Projekt, gleicher Commit, beide Production | ein Workflow, ein Deploy-Hook oder ein Redeploy neben der Git-Anbindung |
| gleicher Commit, zwei verschiedene Projekte | zwei Projekte hängen am selben Repository |
| ein Preview, ein Production, verschiedene Commits | der Pull Request, danach sein Merge |
| ein Preview je Push, viele Pushes | nichts ist doppelt: Jeder Push auf den Branch baut |

## 2. Ein Workflow und die Git-Anbindung deployen beide

Führt ein Workflow `vercel deploy` aus, startet der Push, der den Workflow auslöst, auch den eigenen Build von Vercel. Behalte einen von beiden. Soll der Workflow bleiben, schalte die Git-Deployments in `vercel.json` aus:

```
{
  "$schema": "https://openapi.vercel.sh/vercel.json",
  "git": { "deploymentEnabled": false }
}
```

Vercel startet dann für keinen Branch mehr ein automatisches Deployment. Sollen die Previews bleiben und nur ein Branch nicht bauen, nenne ihn: `"deploymentEnabled": { "main": false }`.

## 3. Zwei Projekte an einem Repository

Jedes verbundene Projekt baut bei einem Push. In einem Monorepo ist das gewollt; gib jedem Projekt [eine Regel für seinen Ordner](https://deploycenter.app/de/anleitungen/monorepo-unveraenderte-builds-ueberspringen/). Ist das zweite Projekt ein Rest von einem Test, trenne sein Repository unter **Settings → Git**.

## 4. Erst Preview, dann Produktion

Ein Pull Request baut einen Preview, und der Merge erzeugt einen neuen Commit auf dem Produktions-Branch, der noch einmal baut. Das sind mit Absicht zwei Builds für eine Änderung. Einen davon sparst du, wenn du [Previews für manche Branches abschaltest](https://deploycenter.app/de/anleitungen/vercel-previews-je-branch-abschalten/) oder die Produktion nicht bei jedem Merge baust.

## 5. Den Produktions-Build pro Push weglassen

`deploys vercel autodeploy-off <projekt>` trennt das Repository und merkt es sich. Danach startet ein Build nur noch, wenn du oder dein Workflow ihn verlangt. `deploys simulate` schätzt, was ein Build pro Push im Monat kostet, neben einem Deploy am Tag.

**Der Preis dafür.** Mit `deploymentEnabled: false` oder getrenntem Repository gibt es auch keine automatischen Previews. Jemand oder etwas muss das Deploy starten.

## Rückgängig machen

Nimm den Block `git` aus der `vercel.json` und pushe, oder führe `deploys vercel autodeploy-on <projekt>` aus. Ab dann bauen Pushes wieder.

## Fragen

### Werden beide Builds berechnet?

Ja. Vercel rechnet die Build-Zeit je Deployment ab, zwei Builds desselben Commits sind also zwei Builds.

### Bricht Vercel den älteren Build ab?

Bei mehreren Pushes auf einen Branch kann die GitHub-Anbindung einen älteren Build zugunsten des neuesten Commits abbrechen (`github.autoJobCancelation`). Das Deploy eines Workflows fasst sie nicht mit einem Build aus der Git-Anbindung zusammen.

### Kann ich beides behalten, eins für Previews und eins für die Produktion?

Ja. Setze `"deploymentEnabled": { "main": false }`: Branches bekommen weiter Previews über Git, und der Workflow deployt die Produktion.
