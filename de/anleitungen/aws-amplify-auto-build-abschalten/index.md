<!-- https://deploycenter.app/de/anleitungen/aws-amplify-auto-build-abschalten/ · 2026-12-30 · made by scripts/build-docs.py -->

# AWS Amplify: Auto-Build für einen Branch abschalten

Führe `aws amplify update-branch --app-id <id> --branch-name main --no-enable-auto-build` aus. Dann startet ein Push auf diesen Branch keinen Build mehr. Du startest ihn selbst mit `aws amplify start-job --job-type RELEASE`. Andere Branches behalten ihre eigene Einstellung.

Amplify Hosting rechnet Build-Minuten ab. Bei einem Git-verbundenen Branch mit aktivem Auto-Build baut jeder Push. Den aktuellen Preis je Build-Minute findest du auf der Preisseite von AWS Amplify. Entscheidend ist: Ein Branch mit zwanzig Pushes am Tag baut zwanzigmal.

(picture: Mit Auto-Deploy baut jeder Push. Ohne warten die Pushes, und ein Deploy nimmt alle mit.)

## 1. Auto-Build für einen Branch abschalten

```
aws amplify update-branch --app-id APP_ID --branch-name main --no-enable-auto-build
```

Mach das für jeden Branch, der beim Push baut. Die App hat außerdem eine Einstellung, die Branches automatisch baut, die Amplify später anlegt:

```
aws amplify update-app --app-id APP_ID --no-enable-branch-auto-build
```

## 2. Selbst einen Build starten

```
aws amplify start-job --app-id APP_ID --branch-name main --job-type RELEASE
```

Ein RELEASE-Job baut den neuesten Commit des Branches. Das geht genauso, wenn Auto-Build aus ist.

**Was du beachten musst.** Vorschauen für Pull Requests sind eine eigene Einstellung (`enablePullRequestPreview`). Sie bauen nur, wenn ein Pull Request geöffnet oder aktualisiert wird, und du schaltest sie in der Amplify-Konsole ab. Apps, die per Upload deployt werden, haben keine Git-Verbindung und nichts abzuschalten.

## AWS Amplify in Deploy Center

[Deploy Center](https://deploycenter.app/de/) unterstützt Amplify als Anbieter, den du selbst einschaltest. Es ruft die `aws`-CLI auf und bekommt deshalb nie einen AWS-Schlüssel: `echo my-profile | deploys amplify set-key` speichert den Namen eines Profils, `deploys amplify off <app>` führt den Befehl oben für den Produktions-Branch aus (mit `--all` auch für die anderen Branches und die Einstellung für neue Branches), und `deploys amplify deploy <app>` startet den RELEASE-Job. `deploys amplify on <app>` schaltet den Auto-Build wieder ein. Es werden immer nur die Apps einer Region aufgelistet. Mehr dazu in der [Doku zum Anbieter AWS Amplify](https://deploycenter.app/de/docs/aws-amplify/).

Ein Beispiel: 3 Projekte × 30 Pushes am Tag sind 90 Builds am Tag, rund 1.980 in einem Monat mit 22 Arbeitstagen. Ein Deploy pro Projekt und Tag macht daraus 66. Rechnet dein Tarif Builds ab, nimm das mal deinen eigenen Preis pro Build: [der Rechner mit diesen Zahlen](https://deploycenter.app/de/vercel-build-kosten-rechner/?p=3&u=30&d=1&w=22).

**Lieber per Skript?** Der [Abschalt-Skript-Generator](https://deploycenter.app/de/abschalt-skript-generator/) schreibt für deinen Anbieter eines, das Auto-Deploy abschaltet, und eines, das ihn wieder einschaltet.

## Fragen

### Welcher Befehl schaltet den Auto-Build von Amplify ab?

`aws amplify update-branch` mit `--no-enable-auto-build`, einmal je Branch. `update-app` mit `--no-enable-branch-auto-build` gilt für später angelegte Branches.

### Wie starte ich einen Amplify-Build von Hand?

`aws amplify start-job` mit `--job-type RELEASE` baut den neuesten Commit des Branches. Das geht auch, wenn Auto-Build aus ist.

### Bauen Vorschauen für Pull Requests weiter?

Ja, wenn `enablePullRequestPreview` an ist. Das ist eine eigene Einstellung.

### Unterstützt Deploy Center AWS Amplify?

Ja, als Anbieter, den du selbst einschaltest. Es nutzt die `aws`-CLI und den Namen eines Profils und speichert nie einen AWS-Schlüssel.
