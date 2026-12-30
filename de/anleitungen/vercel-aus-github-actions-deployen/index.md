<!-- https://deploycenter.app/de/anleitungen/vercel-aus-github-actions-deployen/ · 2026-12-30 · made by scripts/build-docs.py -->

# Aus GitHub Actions auf Vercel deployen: per Label oder Zeitplan

Schalte den Git-Auto-Deploy ab und lass einen Workflow deployen, wenn du es entscheidest: ein Deploy-Hook beim Merge eines Pull Requests mit dem Label `deploy`, ein Prebuilt-Deploy mit der Vercel-CLI oder ein täglicher Job, der nur die geänderten Projekte deployt.

Ist der Git-Auto-Deploy an, baut jeder Push. Ein Workflow gibt dir dieselbe Automatik nach einer Regel, die du wählst. Nimm eine der drei.

## 1. Ein Deploy-Hook per Label

Lege unter **Project → Settings → Git → Deploy Hooks** einen [Deploy-Hook](https://deploycenter.app/de/docs/glossary/#deploy-hook-plattform) an und speichere seine URL als Secret mit dem Namen `VERCEL_DEPLOY_HOOK`. Ein Hook baut immer den neuesten Commit seines Branches.

```
name: Deploy on label
on:
  pull_request:
    types: [closed, labeled]
permissions: {}
jobs:
  deploy:
    if: >-
      github.event.pull_request.merged == true &&
      ((github.event.action == 'closed' && contains(github.event.pull_request.labels.*.name, 'deploy')) ||
       (github.event.action == 'labeled' && github.event.label.name == 'deploy'))
    runs-on: ubuntu-latest
    steps:
      - env:
          HOOK: ${{ secrets.VERCEL_DEPLOY_HOOK }}
        run: curl -fsS --retry 3 --retry-all-errors -X POST "$HOOK"
```

Ein gemergter Pull Request mit dem Label `deploy` startet einen Build. Andere Merges kosten nichts. Die Hook-URL ist geheim: Wer sie hat, kann einen Build starten.

## 2. Ein Prebuilt-Deploy mit der Vercel-CLI

Baue im Runner und lade das Ergebnis hoch, dann baut Vercel gar nicht selbst. Der Token ist ein Secret mit dem Namen `VERCEL_TOKEN`. Lege die CLI-Version fest, die du getestet hast.

```
npm install -g vercel@VERSION
vercel pull --yes --environment=production --token "$VERCEL_TOKEN"
vercel build --prod --token "$VERCEL_TOKEN"
vercel deploy --prebuilt --prod --token "$VERCEL_TOKEN"
```

## 3. Einmal am Tag deployen, was sich geändert hat

Der Beispiel-Workflow von Deploy Center installiert die `deploys`-CLI aus dem Release-Tarball, prüft sie gegen die `checksums.txt` des Releases und führt `deploys deploy-changed --yes` nach Zeitplan aus, mit einem Probelauf für den ersten Versuch. Er braucht `VERCEL_TOKEN`, einen GitHub-Token, der deine App-Repos lesen darf, und die Datei `vercel-repos.json`. Sie sagt, woher jedes getrennte Projekt deployt. Der Workflow steht in [examples/daily-deploy.yml](https://deploycenter.app/docs/).

**Was du dafür in Kauf nimmst.** Einen geplanten Workflow in einem öffentlichen Repository kann GitHub nach einer Zeit ohne Aktivität abschalten, und die Cron-Zeit ist UTC. Beobachte die ersten Läufe und ergänze einen Schritt, der dir Bescheid gibt, wenn er scheitert.

## In Deploy Center

[Deploy Center](https://deploycenter.app/de/) bringt eine [GitHub Action](https://deploycenter.app/docs/) mit, die auflistet, was wartet, und nur mit `deploy: true` deployt. Binde sie an ein Release-Tag oder einen Commit, nie an `main`, denn der Workflow hält deine Deploy-Token. Die Variablen für CI stehen unter [CLI installieren](https://deploycenter.app/de/docs/install-cli/).

## Fragen

### Wie deploye ich nur, wenn ich es will?

Schalte den Git-Auto-Deploy ab. Rufe dann aus einem Workflow einen Deploy-Hook auf, wenn ein Pull Request mit Label gemergt wird, oder lass einen geplanten Job nur das Geänderte deployen.

### Was macht vercel deploy --prebuilt?

Es lädt einen Build hoch, der auf deinem Rechner oder im Runner entstanden ist. Vercel führt den Build also nicht selbst aus.

### Baut ein Deploy-Hook einen alten Commit?

Nein. Ein Deploy-Hook von Vercel baut immer den neuesten Commit seines Branches.

### Welche Secrets brauchen die Workflows?

VERCEL_TOKEN oder die URL des Deploy-Hooks, und für den täglichen Job einen GitHub-Token, der deine App-Repos lesen darf.
