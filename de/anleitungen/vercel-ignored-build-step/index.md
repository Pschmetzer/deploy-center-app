<!-- https://deploycenter.app/de/anleitungen/vercel-ignored-build-step/ · 2026-12-30 · made by scripts/build-docs.py -->

# Vercel Ignored Build Step: Skript-Beispiele und Stolperfallen

Der Ignored Build Step ist ein Befehl, den Vercel vor jedem Git-Build ausführt: **Exit-Code 0 überspringt** den Build, **Exit-Code 1 baut**. Du trägst ihn unter Project → Settings → Build and Deployment → Ignored Build Step ein, oder als `ignoreCommand` in `vercel.json`.

## Wo er hingehört

Wähle im Dashboard **Custom** und füge den Befehl ein. Oder leg ihn ins Repository:

```
{
  "ignoreCommand": "bash scripts/vercel-ignore.sh"
}
```

Der Befehl läuft im Stammordner des Projekts, nachdem das Repository geklont wurde. Eine Skriptdatei ist leichter zu lesen und zu testen als ein langer Einzeiler.

## Beispiele

### Nur die Produktion bauen

```
bash -c '[ "$VERCEL_ENV" = production ] && exit 1 || exit 0'
```

### Nur bauen, wenn sich dieser Ordner geändert hat

```
git diff --quiet HEAD^ HEAD -- .
```

`git diff --quiet` endet mit 0, wenn sich nichts geändert hat (überspringen), und mit 1, wenn sich etwas geändert hat (bauen), also genau so, wie Vercel es erwartet. Gemeinsame Ordner hängst du hinter dem Punkt an, zum Beispiel `-- . ../../packages/ui`.

### Bot-Branches überspringen

```
bash -c 'case "$VERCEL_GIT_COMMIT_REF" in dependabot/*|renovate/*) exit 0;; *) exit 1;; esac'
```

### Überspringen, wenn die Commit-Nachricht es sagt

```
bash -c 'echo "$VERCEL_GIT_COMMIT_MESSAGE" | grep -qiF "[skip deploy]" && exit 0 || exit 1'
```

Geprüft wird nur der neueste Commit eines Pushs.

### Turborepo

```
[ -n "$VERCEL_GIT_PREVIOUS_SHA" ] && npx -y turbo@2 query affected --packages web --base "$VERCEL_GIT_PREVIOUS_SHA" --exit-code || exit 1
```

Ersetze `web` durch den `name` in der `package.json` deiner App. `turbo query affected` (ab Turborepo 2.8) endet mit `--exit-code` mit 0, wenn sich weder die App noch ein Paket geändert hat, von dem sie abhängt (überspringen), mit 1, wenn doch (bauen), und mit 2 bei einem Fehler. `|| exit 1` macht aus dem Fehler einen Build, ebenso eine leere `VERCEL_GIT_PREVIOUS_SHA` beim ersten Deployment.

Prüf den Namen: Ein Paket, das es nicht gibt, gilt als nicht betroffen, dann würde jeder Build übersprungen. Der Befehl ersetzt `turbo-ignore`, das Turborepo als veraltet markiert hat.

### Ein Skript, das mit dem letzten Deployment vergleicht

`HEAD^` sieht nur den neuesten Commit an. Pushst du fünf Commits, fehlt eine Änderung im dritten. Dieses Skript vergleicht stattdessen mit dem Commit des letzten erfolgreichen Deployments und baut, sobald es das nicht sicher sagen kann:

```
#!/usr/bin/env bash
# scripts/vercel-ignore.sh  ·  exit 0 = Build überspringen, exit 1 = bauen
set -u
paths=(. ../../packages)            # wovon dieses Projekt abhängt

prev="${VERCEL_GIT_PREVIOUS_SHA:-}"
[ -n "$prev" ] || exit 1            # erstes Deployment: bauen

# Vercel klont flach; den alten Commit holen, falls er fehlt
git cat-file -e "$prev^{commit}" 2>/dev/null || git fetch --depth=1 origin "$prev" 2>/dev/null || exit 1

git diff --quiet "$prev" HEAD -- "${paths[@]}"   # 0 = keine Änderung = überspringen
```

## Stolperfallen

- **Die Exit-Codes sind verkehrt herum**, verglichen mit den meisten CI-Werkzeugen. 0 heißt „diesen Build ignorieren“. Teste mit `bash scripts/vercel-ignore.sh; echo $?`.
- **Fehler bauen.** Ein Tippfehler, ein fehlendes Werkzeug oder ein fehlschlagender `git`-Befehl endet nicht mit 0, also baut Vercel. Das ist sicher, lässt ein kaputtes Skript aber so aussehen, als täte es nichts.
- **`HEAD^` übersieht Commits**, wenn ein Push mehrere enthält. Vergleiche mit `VERCEL_GIT_PREVIOUS_SHA` wie im Skript oben.
- **Flacher Klon.** Alte Commits sind vielleicht nicht im Klon. Hol sie nach, oder baue im Zweifel.
- **Leere Variablen.** `VERCEL_GIT_PREVIOUS_SHA` ist beim ersten Deployment eines Branches leer.
- **Ein Deployment kostet es trotzdem.** Vercel legt das Deployment an, klont, führt die Prüfung aus und bricht ab. Die Liste füllt sich mit abgebrochenen Einträgen.
- **Auch die Produktion.** Eine Regel, die für Vorschauen gedacht ist, gilt auch für den Produktions-Branch, solange du `VERCEL_ENV` nicht prüfst.

**Wann ein Skript das falsche Werkzeug ist.** Wenn du eigentlich „Produktion deployen, wenn ich es entscheide“ willst, ist eine Regel je Projekt viel Pflege. [Auto-Deploy abschalten](https://deploycenter.app/de/anleitungen/vercel-auto-deploy-abschalten/) und mit [Deploy Center](https://deploycenter.app/de/) deployen, was sich geändert hat, ist ein Klick für alle Projekte. Den Vergleich zeigt [Ignored Build Step oder Auto-Deploy aus](https://deploycenter.app/de/anleitungen/ignored-build-step-oder-auto-deploy-aus/).

## Fragen

### Baut Exit-Code 0 bei Vercel oder überspringt er?

Er überspringt. Exit-Code 0 bricht den Build ab, jeder andere Exit-Code (meist 1) lässt ihn laufen.

### Welche Umgebungsvariablen kann der Ignore-Befehl nutzen?

Die Systemvariablen wie `VERCEL_ENV`, `VERCEL_GIT_COMMIT_REF`, `VERCEL_GIT_COMMIT_SHA`, `VERCEL_GIT_COMMIT_MESSAGE` und `VERCEL_GIT_PREVIOUS_SHA`, dazu die Umgebungsvariablen deines Projekts.

### Warum läuft mein Build trotzdem?

Meist endet das Skript wegen eines Fehlers mit einem anderen Code als 0, oder `HEAD^` hat nur den neuesten Commit angesehen. Führe das Skript lokal aus und gib den Exit-Code aus.

### Ist ein übersprungener Build kostenlos?

Nein. Der Build-Befehl läuft nicht, aber Vercel zählt das abgebrochene Deployment trotzdem für dein Deployment-Kontingent und deine gleichzeitigen Builds. Damit gar keins entsteht, setze `git.deploymentEnabled` in `vercel.json` auf false oder schalte Auto-Deploy ab.
