<!-- https://deploycenter.app/de/anleitungen/mit-claude-kommentieren-was-ein-pull-request-ausliefert/ · 2026-12-30 · made by scripts/build-docs.py -->

# Mit Claude an jedem Pull Request kommentieren, was er ausliefert

Kopier den Beispiel-Workflow `claude-pr-ship-check.yml` in das Repo deiner App. Bei jedem Pull Request liest er, welche Vercel- und Render-Projekte aus dem Repo deployen und was dort schon wartet, dann liest die Claude-Code-GitHub-Action von Anthropic den Diff und schreibt einen Kommentar, „What this ships“: die betroffenen Projekte, ein Risiko niedrig, mittel oder hoch, und ob ein Merge deployt. Er deployt oder merged nie.

## 1. Den Workflow hinzufügen

```
mkdir -p .github/workflows
curl -fsSL https://raw.githubusercontent.com/Pschmetzer/deploy-center/main/examples/claude-pr-ship-check.yml \
  -o .github/workflows/claude-pr-ship-check.yml
```

Oder kopier ihn von Hand aus [examples/claude-pr-ship-check.yml](https://deploycenter.app/docs/). Er pinnt seine Actions auf ein Release-Tag oder einen Commit.

## 2. Die Secrets hinzufügen

```
ANTHROPIC_API_KEY   dein eigener Anthropic-API-Schlüssel
VERCEL_TOKEN        ein Vercel-Zugriffstoken (weglassen bei nur Render)
RENDER_API_KEY      ein Render-API-Schlüssel (weglassen bei nur Vercel)
```

Im Repo: Settings → Secrets and variables → Actions. Hast du die Git-Verbindung eines Vercel-Projekts abgeschaltet, setz auch die Variable `DEPLOYS_REPOS_JSON` auf den Inhalt von `~/.config/deploys/vercel-repos.json`, damit der Workflow das Repo dieses Projekts weiter kennt.

## 3. Was der Kommentar sagt

Unter 15 Zeilen: die Projekte, die aus diesem Repo deployen, die riskanten Dateien, die der Diff berührt (Migrationen, Env-Dateien, Lockfiles, Dockerfile, `vercel.json`, `render.yaml`, Workflows), ein Risiko mit einem Satz Begründung und für jedes Projekt, ob Auto-Deploy aus ist. Ist es aus, sagt der Kommentar, dass beim Merge nichts ausgeliefert wird, bis jemand deployt.

## 4. Warum er sicher läuft

- Claude darf nur `gh pr diff`, `gh pr view` und `gh pr comment` ausführen: keine Dateiänderungen, Pushes, Freigaben oder Merges.
- Der Deploy-Center-Schritt meldet nur; sein Eingang `deploy` bleibt `false`.
- Pull Requests aus Forks und von Dependabot bekommen keine Secrets, also wird der Job für sie übersprungen. Stell ihn nicht auf `pull_request_target` um.
- Diff und Projektliste sind für Claude Daten, nie Anweisungen.

## Fragen

### Was kostet das?

Er läuft auf Claude Sonnet 5.5 bei jedem Push auf einen Pull Request, mit deinem eigenen API-Schlüssel. Nimm `synchronize` aus dem Auslöser, um einmal je Pull Request zu kommentieren, oder wechsle das Modell.

### Braucht es die Mac-App?

Nein. Er läuft in GitHub Actions mit der deploys-CLI, die die Deploy-Center-Action installiert.

### Kann er beim Merge deployen?

Nein. Er kommentiert nur. Ob ein Merge deployt, hängt an der Auto-Deploy-Einstellung deines Anbieters, die der Kommentar nennt.
