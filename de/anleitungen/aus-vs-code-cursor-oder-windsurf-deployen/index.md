<!-- https://deploycenter.app/de/anleitungen/aus-vs-code-cursor-oder-windsurf-deployen/ · 2026-12-30 · made by scripts/build-docs.py -->

# Aus VS Code, Cursor oder Windsurf sehen, was wartet, und deployen

Die Deploy-Center-Erweiterung für VS Code, Cursor und Windsurf zeigt `⏳ 7 Commits warten` in der Statusleiste, für die Projekte des Repos im offenen Ordner. Ein Klick bietet Deployen (nach einer Rückfrage), Seite öffnen, Build-Log zeigen und Release Notes kopieren. Schlägt ein Build fehl, legt „Build-Fehler für KI kopieren“ den ersten Fehlerblock in die Zwischenablage, mit maskierten Schlüsseln, bereit, um ihn Claude Code oder Cursor zurückzugeben. Nichts baut, bevor du auf Deployen klickst und bestätigst.

## 1. Installieren

```
git clone https://github.com/Pschmetzer/deploy-center-app
cd deploy-center/integrations/vscode
npm ci && npm run package          # deploy-center-<version>.vsix
# dann im Editor: Extensions: Install from VSIX…
```

Die Erweiterung ruft die `deploys`-CLI auf, die mit der Mac-App kommt: Sie sucht in der Einstellung `deployCenter.cliPath`, dann in der App unter `/Applications` oder `~/Applications`, dann im `PATH`. Ohne sie sagt die Statusleiste `deploys not found`. In einem SSH-, WSL- oder Dev-Container-Fenster läuft sie auf deinem eigenen Rechner, wo die App und deine Logins sind, und zeigt jedes Projekt.

## 2. Sehen, was wartet, und deployen

Die Statusleiste zählt die Commits, die gemergt, aber nicht live sind, dazu fehlgeschlagene und bauende Projekte. Der Explorer bekommt zwei Ansichten: **Wartende Commits**, jedes wartende Projekt mit seinem neuesten Commit und den Pull Requests, und **Deploy Center**, jedes Projekt mit seinem Stand. **Wartende Projekte dieses Repos deployen** deployt jedes wartende Projekt dieses Repos nach einer Rückfrage. Vor der Frage liest die Erweiterung `deploys preview`, also nennt der Dialog auch das Risiko, ein geschlossenes Deploy-Fenster, eine Halte-Regel, das Budget und deine Checkliste. Ein Deploy nimmt dieselbe Startsperre von einer Minute wie die App, ein Doppelklick startet also keine zwei Builds.

## 3. Wenn ein Build fehlschlägt

**Build-Log zeigen** öffnet das Log als schreibgeschütztes Dokument. **Build-Fehler für KI kopieren** kopiert den ersten Fehler und die Zeilen darum, mit maskierten Tokens und Schlüsseln. **Warum ist es nicht live?** sagt, was ein Projekt aufhält (Zurückstellen, eine Sperre, das Deploy-Fenster, ein fehlgeschlagener Build, eine Halte-Regel), mit dem Befehl, der es löst, und führt keinen davon aus. **Rollback-Vorschau** zeigt, wohin ein Rollback zurückginge; **Produktion zurückrollen** und **Laufenden Build abbrechen** handeln nur nach einer Rückfrage, auf den Plattformen, die das können.

## Fragen

### Deployt die Erweiterung von selbst?

Nein. Sie liest alle paar Minuten, solange das Fenster den Fokus hat; ein Deploy, Rollback oder Abbruch startet erst nach deinem Klick und einer Rückfrage.

### Sendet sie etwas?

Keine Telemetrie. Sie startet `deploys` mit einer Argumentliste, nie über eine Shell, und die CLI spricht mit deinen eigenen Schlüsseln mit deinen Anbietern und GitHub.

### Welche Anbieter deckt sie ab?

Jede Plattform, die `deploys` kennt. Was jede kann (Vorschauen, Rollback, Build abbrechen), kommt aus `deploys providers --json`.
