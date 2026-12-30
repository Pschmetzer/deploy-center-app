<!-- https://deploycenter.app/de/anleitungen/vercel-auto-deploy-abschalten/ · 2026-12-30 · made by scripts/build-docs.py -->

# Vercel Auto-Deploy abschalten: drei Wege

Damit Vercel nicht bei jedem Push deployt, trennst du das Git-Repo unter Project → Settings → Git, setzt `git.deploymentEnabled` in `vercel.json` auf `false` oder legst einen Ignored Build Step an, der die unerwünschten Builds abbricht. Trennen stoppt jeden Git-Build; die anderen beiden lassen das Repo verbunden und überspringen Builds nach Regel.

| Weg | Stoppt | Behält | Gut für |
| --- | --- | --- | --- |
| [1. Git trennen](#trennen) | Alle Git-Builds, Produktion und Vorschau | Deployments, Domains, Umgebungsvariablen | Deployen nach deinem Zeitplan |
| [2. `git.deploymentEnabled`](#deployment-enabled) | Builds der Branches, die du nennst | Git-Verbindung, andere Branches | Einen Branch abschalten, im Code |
| [3. Ignored Build Step](#ignored-build-step) | Builds, die dein Skript ablehnt | Alles; jeder Push startet weiter ein Deployment, das abgebrochen wird | Regeln wie „nur wenn sich dieser Ordner geändert hat“ |

(picture: Mit Auto-Deploy baut jeder Push. Ohne warten die Pushes, und ein Deploy nimmt alle mit.)

## 1. Das Git-Repo trennen

Das ist der einzige Weg, bei dem ein Push auf Vercel gar nichts mehr auslöst.

1. Notiere dir das Repo und den Produktions-Branch. Du brauchst beide, um es später wieder zu verbinden.
2. Öffne das Projekt auf vercel.com, dann **Settings → Git**.
3. Klicke unter **Connected Git Repository** auf **Disconnect** und bestätige.
4. Deploye von Hand aus einem Checkout des Branches:

```
# Produktions-Deploy des Ordners, in dem du bist (der Build läuft bei Vercel)
vercel deploy --prod

# oder auf deinem Rechner oder in CI bauen und das Ergebnis hochladen
vercel build --prod
vercel deploy --prebuilt --prod
```

**Was du dafür aufgibst.** Kein Vorschau-Deployment je Pull Request, kein automatischer Produktions-Deploy, und [Deploy-Hooks](https://deploycenter.app/de/docs/glossary/#deploy-hook-plattform) stehen in den Git-Einstellungen, gehen also mit der Verbindung (`deploys triggers` listet, was noch einen Build starten kann). Bestehende Deployments, Domains und Umgebungsvariablen bleiben.

## 2. `git.deploymentEnabled` in vercel.json

Das Repo bleibt verbunden, aber Vercel überspringt Git-Deployments für die Branches, die du abschaltest. Leg `vercel.json` in das Wurzelverzeichnis des Projekts.

Aus für jeden Branch:

```
{
  "git": {
    "deploymentEnabled": false
  }
}
```

Nur Produktion aus, Vorschauen laufen weiter:

```
{
  "git": {
    "deploymentEnabled": {
      "main": false
    }
  }
}
```

Die Schlüssel sind Branch-Namen; Vercel nimmt auch Glob-Muster wie `"renovate/*": false`. Produktion deployst du dann wie oben mit `vercel deploy --prod`.

Zwei verwandte Schlüssel stehen in derselben Datei unter `github`, beschrieben in der [Git-Konfiguration von Vercel](https://vercel.com/docs/project-configuration/git-configuration). `"autoJobCancelation": false` lässt Vercel Pushes nacheinander bauen, statt einen älteren Build zugunsten des neuesten Commits abzubrechen. `"silent": true` stoppt die Kommentare an Pull Requests und Commits; Vercel führt es als veraltet, zugunsten der Kommentar-Einstellungen im Git-Bereich des Projekts. Keiner von beiden schaltet Auto-Deploy ab.

**Was du dafür aufgibst.** Es steht im Repo, wird also geprüft und versioniert, aber du brauchst eine Datei je Projekt. In einem Monorepo liest jedes Projekt seine eigene `vercel.json`.

## 3. Ignored Build Step

Vercel führt vor jedem Git-Build einen Befehl aus. Exit-Code **0 bricht** den Build ab, Exit-Code **1 lässt ihn laufen**. Du setzt ihn unter **Settings → Build and Deployment → [Ignored Build Step](https://deploycenter.app/de/docs/glossary/#ignored-build-step)** (wähle **Custom**) oder in `vercel.json`:

```
{
  "ignoreCommand": "git diff --quiet HEAD^ HEAD -- ."
}
```

Dieses Beispiel baut nur, wenn der letzte Commit etwas im Ordner des Projekts geändert hat. Um jeden Git-Build abzubrechen, lautet der Befehl einfach `exit 0`.

**Was du dafür aufgibst.** Jeder Push legt weiter ein Deployment an, das als abgebrochen erscheint, und ein Skript mit Fehler lässt den Build laufen. Die [Anleitung zum Ignored Build Step](https://deploycenter.app/de/anleitungen/vercel-ignored-build-step/) hat getestete Beispiele und die Stolperfallen.

## 4. Alle Projekte mit einem Klick: Deploy Center

Weg 1 von Hand ist für ein Projekt in Ordnung und für dreißig mühsam. [Deploy Center](https://deploycenter.app/de/) macht es für alle, notiert vorher Repo und Produktions-Branch jedes Projekts und zeigt dann, was darauf wartet, live zu gehen.

1. Installiere die App und verbinde sie über deinen Login der `vercel`-CLI.
2. Klicke im Banner auf **Auto-Deploy ausschalten**. Oder im Terminal:

```
deploys vercel autodeploy-off --all   # Git trennen, Repo und Branch merken
deploys changed                        # was darauf wartet, live zu gehen
deploys deploy-changed --yes           # den neuesten Commit von jedem ausliefern
```

Die Repos stehen in `~/.config/deploys/vercel-repos.json`, so kannst du jedes Projekt später wieder verbinden.

### Ohne Werkzeug: ein Skript über die Vercel-API

Weg 1 für jedes Projekt, ohne etwas zu installieren: das [Skript, das Auto-Deploy für alle Vercel-Projekte abschaltet](https://deploycenter.app/de/anleitungen/auto-deploy-fuer-alle-vercel-projekte-per-skript-abschalten/). Es listet sie zuerst nur auf, speichert vor dem Trennen Repository und Production-Branch in `vercel-links.tsv`, und auf derselben Seite steht das Skript, das sie wieder verbindet. Für ein Projekt bei einem anderen Anbieter schreibt der [Generator für Abschalt-Skripte](https://deploycenter.app/de/abschalt-skript-generator/) das Skript und das Rückgängig dazu. Noch eine `vercel-links.json` vom früheren Skript auf dieser Seite? Darin stehen Repository und Branch zum Wiederverbinden unter **Settings → Git**.

## Auto-Deploy wieder einschalten

- **Getrennt:** Settings → Git → dasselbe Repo wieder verbinden und den Produktions-Branch setzen. Oder `deploys vercel autodeploy-on <projekt>`.
- **`deploymentEnabled`:** den Schlüssel löschen oder auf `true` setzen und pushen.
- **Ignored Build Step:** die Einstellung zurück auf **Automatic** stellen oder `ignoreCommand` entfernen.

Nur für eine Weile? Mit eingeschaltetem Wächter schaltet `deploys autodeploy allow` Auto-Deploy für eine Anzahl Stunden ein, und der Wächter schaltet es wieder ab, wenn die Zeit um ist:

```
deploys autodeploy allow vercel shop-web 4   # 4 Stunden an, dann schaltet der Wächter es ab
deploys autodeploy allowed                  # die laufenden Freigaben
deploys autodeploy revoke vercel shop-web   # sofort zurückziehen
```

Ein Beispiel: 3 Projekte × 30 Pushes am Tag sind 90 Builds am Tag, rund 1.980 in einem Monat mit 22 Arbeitstagen. Ein Deploy pro Projekt und Tag macht daraus 66. Rechnet dein Tarif Builds ab, nimm das mal deinen eigenen Preis pro Build: [der Rechner mit diesen Zahlen](https://deploycenter.app/de/vercel-build-kosten-rechner/?p=3&u=30&d=1&w=22).

**Lieber per Skript?** Der [Abschalt-Skript-Generator](https://deploycenter.app/de/abschalt-skript-generator/) schreibt für deinen Anbieter eines, das Auto-Deploy abschaltet, und eines, das ihn wieder einschaltet.

## Fragen

### Löscht das Trennen von Git meine Vercel-Deployments?

Nein. Bestehende Deployments, Domains und Umgebungsvariablen bleiben. Nur neue Builds durch Git-Pushes hören auf.

### Kann ich Vorschau-Deployments behalten und nur Produktion stoppen?

Ja. Setze `"deploymentEnabled": {"main": false}` in vercel.json, oder nimm einen Ignored Build Step, der abbricht, wenn `VERCEL_ENV` `production` ist.

### Gehen Deploys über die CLI weiter, wenn Auto-Deploy aus ist?

Ja. `vercel deploy --prod` geht mit und ohne Git-Verbindung, Deploy Center ebenso.

### Welcher Weg spart am meisten?

Das Trennen, weil bei einem Push gar nichts startet. Mit dem Ignored Build Step wird weiter ein Deployment angelegt und dann abgebrochen; sieh auf deiner Usage-Seite nach, wie dein Tarif das zählt.

### Was verliere ich?

Automatische Produktions-Deploys und automatische Vorschauen. Du musst ans Deployen denken; Deploy Center zeigt in der Menüleiste, wie viel wartet.
