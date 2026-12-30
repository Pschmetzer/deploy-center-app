<!-- https://deploycenter.app/de/anleitungen/auto-deploy-fuer-alle-vercel-projekte-per-skript-abschalten/ · 2026-12-30 · made by scripts/build-docs.py -->

# Auto-Deploy für alle Vercel-Projekte per Skript abschalten

Lies alle Projekte über die Vercel-API, schreibe je Projekt das Repository in eine Datei und schicke dann `DELETE /v9/projects/<id>/link` für jedes. Die Datei macht es umkehrbar: Ist die Verbindung weg, kennt Vercel das Repository nicht mehr. Das Skript unten listet nur auf, bis du `--yes` angibst.

## 1. Das Skript

Es braucht `bash`, `curl` und `jq` und ein Token in `VERCEL_TOKEN`. Für ein Team setze auch `VERCEL_TEAM_ID`. Das Token geht über einen Datei-Deskriptor an `curl` und steht damit nicht in der Prozessliste.

```
#!/usr/bin/env bash
# vercel-off.sh: list connected projects; with --yes disconnect them from Git.
set -euo pipefail
: "${VERCEL_TOKEN:?set VERCEL_TOKEN}"
team="${VERCEL_TEAM_ID:+teamId=$VERCEL_TEAM_ID}"
api() { curl -sS -f --config <(printf 'header = "Authorization: Bearer %s"\n' "$VERCEL_TOKEN") "$@"; }
save=vercel-links.tsv; next=""; : > "$save.new"
while :; do
  page="$(api "https://api.vercel.com/v10/projects?limit=100&$team${next:+&until=$next}")"
  jq -r '.projects[] | select(.link.type == "github")
    | [.id, .name, "\(.link.org)/\(.link.repo)", (.link.productionBranch // "")] | @tsv' <<< "$page" >> "$save.new"
  next="$(jq -r '.pagination.next // empty' <<< "$page")"; [ -n "$next" ] || break
done
cat "$save.new"
if [ "${1:-}" != --yes ]; then rm "$save.new"; echo "Nothing changed. Run again with --yes."; exit 0; fi
[ ! -e "$save" ] || { echo "$save exists: move it away first, it is your undo"; rm "$save.new"; exit 1; }
mv "$save.new" "$save"
while IFS=$'\t' read -r id name repo branch; do
  api -o /dev/null -X DELETE "https://api.vercel.com/v9/projects/$id/link?$team" < /dev/null && echo "off  $name ($repo)"
done < "$save"
```

## 2. Ausführen

`bash vercel-off.sh` zeigt die Liste und ändert nichts. `bash vercel-off.sh --yes` schreibt `vercel-links.tsv` und trennt jedes Projekt. Es startet keinen Build, und was live ist, bleibt live. Projekte an GitLab oder Bitbucket bleiben unberührt.

## 3. Rückgängig machen

Das verbindet jedes Projekt aus der Datei wieder. Ab dann baut jeder Push.

```
#!/usr/bin/env bash
# vercel-on.sh: connect the projects in vercel-links.tsv again.
set -euo pipefail
: "${VERCEL_TOKEN:?set VERCEL_TOKEN}"
team="${VERCEL_TEAM_ID:+teamId=$VERCEL_TEAM_ID}"
while IFS=$'\t' read -r id name repo branch; do
  jq -n --arg r "$repo" '{type: "github", repo: $r}' |
    curl -sS -f -o /dev/null --config <(printf 'header = "Authorization: Bearer %s"\n' "$VERCEL_TOKEN") \
      -H 'Content-Type: application/json' -d @- "https://api.vercel.com/v9/projects/$id/link?$team" && echo "on   $name ($repo, was $branch)"
done < vercel-links.tsv
```

Prüfe danach bei jedem Projekt den Produktions-Branch; die Datei enthält den bisherigen.

## Dasselbe mit Deploy Center

`deploys vercel autodeploy-off --all` macht diese Schritte: Es liest die Projekte, merkt sich jedes Repository und trennt es. Es weigert sich außerdem, ein Projekt zu trennen, dessen Repository es nicht notieren konnte, und `deploys vercel autodeploy-on --all` nimmt es zurück.

**Der Preis dafür.** Ein getrenntes Projekt bekommt keine Previews über Git. Willst du die behalten, lass die Verbindung und setze stattdessen `git.deploymentEnabled` je Branch.

## Fragen

### Hält das laufende Builds an?

Nein. Es verhindert nur neue durch Pushes.

### Wie deploye ich danach?

Mit `vercel deploy --prod` im Projektordner, oder mit `deploys deploy-changed --yes` für alle Projekte, bei denen etwas wartet.

### Warum nicht überall deploymentEnabled setzen?

Das geht auch und lässt die Verbindung bestehen. Es ist aber ein Commit in jedem Repository, das Skript braucht keinen.
