<!-- https://deploycenter.app/de/anleitungen/vercel-bei-jedem-push-nicht-bauen/ · 2026-12-30 · made by scripts/build-docs.py -->

# So baut Vercel nicht mehr bei jedem Push

Vercel baut jedes verbundene Projekt für jeden Commit, den du pushst, auf jedem Branch: Produktion auf dem Produktions-Branch, überall sonst eine Vorschau. Um weniger zu bauen, lass Vorschauen weg, die niemand ansieht, überspringe Projekte, die ein Commit nicht berührt hat, und bündle viele Commits in einem Deploy statt einem Build je Push.

(picture: Mit Auto-Deploy baut jeder Push. Ohne warten die Pushes, und ein Deploy nimmt alle mit.)

## 1. Sieh nach, was gebaut wird

Öffne den Tab **Deployments** des Projekts und filtere nach **Preview**. Achte auf die teuersten Muster: Bot-Branches (Dependabot, Renovate), Agenten-Branches und mehrere Projekte, die bei einem Push ins selbe Repository bauen.

```
# die letzten Deployments eines Projekts, mit Branch und Status
vercel ls my-project
```

## 2. Vorschauen für Bot- und Agenten-Branches auslassen

Trage das als [Ignored Build Step](https://deploycenter.app/de/docs/glossary/#ignored-build-step) ein (Settings → Build and Deployment, oder `ignoreCommand` in vercel.json). Exit 0 überspringt, Exit 1 baut.

```
bash -c 'case "$VERCEL_GIT_COMMIT_REF" in dependabot/*|renovate/*|claude/*|cursor/*) exit 0;; *) exit 1;; esac'
```

Passe die Branch-Präfixe an die deiner Werkzeuge an. Für diese Branches gibt es dann keine Vorschauen mehr; Pull Requests von Menschen bekommen weiter eine.

Auch die Produktion baut weiter. Pusht ein Agent auf Branches ohne festes Präfix, bitte ihn, eines zu verwenden, oder überspringe nach einer Markierung in der Commit-Nachricht (Schritt 4). Braucht ein Pull Request eines Bots eine Vorschau, pushe von einem Branch mit anderem Namen oder baue sie von Hand.

## 3. Unberührte Projekte überspringen

In einem Monorepo baut ein Push jedes Projekt, das mit dem Repository verbunden ist. So überspringst du die unveränderten:

- Mit npm-, yarn- oder pnpm-Workspaces: Schalte in Vercel die Option ein, die Deployments überspringt, wenn sich Root Directory und Abhängigkeiten des Projekts nicht geändert haben (in den Build-Einstellungen des Projekts, unter Root Directory).
- Mit Turborepo: Setze den Ignored Build Step auf `turbo query affected`: [der Befehl und seine Exit-Codes](https://deploycenter.app/de/anleitungen/vercel-ignored-build-step/#turborepo).
- Ohne beides: Vergleiche den Ordner selbst. Siehe die [Anleitung zum Ignored Build Step](https://deploycenter.app/de/anleitungen/vercel-ignored-build-step/).

## 4. Bei Bedarf per Commit-Nachricht überspringen

```
bash -c 'echo "$VERCEL_GIT_COMMIT_MESSAGE" | grep -qiF "[skip deploy]" && exit 0 || exit 1'
```

Ein Commit mit `[skip deploy]` in der Nachricht baut dann nichts. Geprüft wird nur der neueste Commit eines Pushs.

## 5. Seltener pushen

Committe, so oft du willst, und pushe, wenn ein Stück Arbeit fertig ist. Jeder Push ist ein Build je Projekt, nicht jeder Commit. Mit KI-Agenten, die nach jedem Schritt pushen, ist das schwer durchzuhalten: siehe [Dein Agent pusht 40-mal. Du deployst einmal.](https://deploycenter.app/de/blog/ki-agenten-und-die-build-rechnung/)

## 6. Produktion nach deinem Zeitplan deployen

Die Schritte oben sparen Vorschauen. Für die Produktion schaltest du Auto-Deploy ab und deployst einmal, wenn du so weit bist, etwa am Ende des Tages. Die Anleitung [Vercel Auto-Deploy abschalten](https://deploycenter.app/de/anleitungen/vercel-auto-deploy-abschalten/) zeigt drei Wege. [Deploy Center](https://deploycenter.app/de/) macht das für alle Projekte auf einmal und deployt dann nur, was sich geändert hat:

```
deploys vercel autodeploy-off --all
deploys deploy-changed --yes
```

**Abwägungen.** Weniger Vorschauen bedeuten weniger Links zum Anklicken im Review. Beim Deployen von Hand ist ein Fix erst live, wenn du ihn deployst. Behalte Vorschauen dort, wo Menschen prüfen, und lass sie weg, wo niemand hinschaut.

## Fragen

### Warum startet ein Push mehrere Builds?

Jedes Vercel-Projekt, das mit dem Repository verbunden ist, baut bei einem Push. Ein Monorepo mit Web-App, Doku und Admin-App baut dreimal, auch wenn sich nur die Doku geändert hat.

### Unterstützt Vercel [skip ci]?

Verlass dich nicht darauf. Ein Ignored Build Step, der `VERCEL_GIT_COMMIT_MESSAGE` prüft wie oben gezeigt, geht in jedem Tarif, und du bestimmst die Formulierung.

### Kosten übersprungene Builds Geld?

Der Build-Befehl läuft nicht, aber Vercel zählt das abgebrochene Deployment trotzdem für dein Deployment-Kontingent und deine gleichzeitigen Builds. Damit gar keins entsteht, setze `git.deploymentEnabled` in `vercel.json` auf false oder schalte Auto-Deploy ab.

### Wie viel kann ich sparen?

Das hängt von deinen Pushes, Projekten und den Kosten je Build ab. Der [Build-Kosten-Rechner](https://deploycenter.app/de/vercel-build-kosten-rechner/) rechnet es mit deinen Zahlen aus.
