<!-- https://deploycenter.app/de/anleitungen/github-pages-nur-von-hand-veroeffentlichen/ · 2026-12-30 · made by scripts/build-docs.py -->

# GitHub Pages nur dann veröffentlichen, wenn du es startest

Stelle bei Pages die **Source** auf **GitHub Actions** und gib dem Workflow nur den Auslöser `workflow_dispatch`. Ein Push veröffentlicht dann nichts; du startest den Workflow, wenn sich die Seite ändern soll.

Eine Seite, die aus einem Branch veröffentlicht, tut das bei jedem Push dorthin. Ein Workflow gibt dir den Auslöser in die Hand.

## 1. Quelle ändern

1. Öffne das Repository bei GitHub und klicke **Settings**.
2. Klicke **Pages**.
3. Stelle unter **Build and deployment** die **Source** auf **GitHub Actions**.

GitHub schlägt Workflow-Vorlagen vor. Nimm eine oder deinen vorhandenen Workflow.

## 2. Nur den Hand-Auslöser behalten

Ersetze in der Workflow-Datei den Auslöser `push`:

```
on:
  workflow_dispatch:
```

[`workflow_dispatch`](https://docs.github.com/en/actions/reference/workflows-and-actions/events-that-trigger-workflows#workflow_dispatch) wirkt nur, wenn die Datei im Standard-Branch liegt.

## 3. Veröffentlichen

Klicke im Reiter Actions auf **Run workflow** oder nimm die GitHub CLI:

```
gh workflow run pages.yml
```

Das startet eine echte Veröffentlichung.

**Nachteile.** Eine gemergte Änderung steht erst auf der Seite, wenn jemand den Workflow startet. Der Lauf verbraucht weiter Actions-Minuten, wo dein Tarif sie zählt.

## Wieder einschalten

Trage den Auslöser `push` wieder ein oder stelle die **Source** zurück auf Veröffentlichen aus einem Branch.

## Fragen

### Geht die Seite durch die Änderung offline?

Nein. Die veröffentlichte Seite bleibt, bis der nächste Lauf erfolgreich war.

### Welchen Branch nimmt ein Lauf von Hand?

Den, den du beim Start wählst. Ohne Wahl den Standard-Branch.

### Und wenn ein Push trotzdem veröffentlicht?

Dann veröffentlicht noch ein anderer Workflow oder die Branch-Quelle. Prüfe die Pages-Quelle und die Auslöser der anderen Workflow-Dateien.
