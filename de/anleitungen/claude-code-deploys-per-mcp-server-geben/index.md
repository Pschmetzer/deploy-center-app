<!-- https://deploycenter.app/de/anleitungen/claude-code-deploys-per-mcp-server-geben/ · 2026-12-30 · made by scripts/build-docs.py -->

# Claude Code deine Deploys per MCP-Server geben

Führe `claude mcp add deploys -- deploys mcp` aus. Claude Code kann dann fragen, was auf den Live-Gang wartet, und Build-Logs lesen. Der Server liest nur: Die Werkzeuge für Deploy und Rollback gibt es erst, wenn du ihn mit `DEPLOYS_MCP_ALLOW_DEPLOY=1` startest, und auch dann fragt er vor jedem Start.

Du brauchst Node 22 oder neuer und den Befehl `deploys`, der bei Deploy Center dabei ist.

## 1. Den Server hinzufügen

```
claude mcp add deploys -- deploys mcp
claude mcp list
```

Mit `--scope user` steht er in jedem Projekt bereit. Frag Claude Code dann, was auf den Live-Gang wartet. Durch das Fragen startet nichts.

## 2. Deploys erlauben, wenn du willst

```
claude mcp add deploys -e DEPLOYS_MCP_ALLOW_DEPLOY=1 -- deploys mcp
```

Vor jedem Deploy oder Rollback stellt der Server in deinem Client eine Frage, die das Projekt nennt und was live ginge. Ohne Haken startet nichts. Ein Client, der nicht fragen kann, wird abgelehnt. Ein Serverprozess startet höchstens 3 Deploys und Rollbacks, solange du die Grenze nicht änderst.

## 3. Mit einer Regeldatei einschränken

```
deploys mcp-policy
deploys mcp-policy set writes preview
deploys mcp-policy set projects web,vercel:api
```

Die Datei gilt für jeden Client. Sie kann nur einschränken, was die Umgebung des Clients erlaubt: `writes` ist `off`, `preview` oder `on`; `projects`, `max-deploys` und `max-per-hour` begrenzen, welche und wie viele.

**Der Preis dafür.** Ein Agent, der deployen darf, gibt Build-Geld aus, sobald du ja sagst. Commit-Texte und Build-Logs schreiben andere: Der Server kennzeichnet sie als Daten, lies trotzdem die Frage, bevor du den Haken setzt.

## Wieder entfernen

```
claude mcp remove deploys
```

Soll der Server bleiben, aber nichts mehr starten, führe `deploys mcp-policy set writes off` aus.

## Fragen

### Kann der Agent ohne mein Ja deployen?

Standardmäßig nicht. Der Server fragt dich selbst vor jedem Deploy oder Rollback. Nur wenn du `DEPLOYS_MCP_CONFIRM=client` setzt, ist die Freigabe deines Clients das einzige Ja.

### Schaltet der Server Auto-Deploy wieder ein?

Nein. Nichts darin schaltet Auto-Deploy ein.

### Geht das auch mit anderen Agenten?

Ja. Es ist ein normaler MCP-Server über stdio; Cursor, Codex, Gemini CLI und VS Code nehmen denselben Befehl.
