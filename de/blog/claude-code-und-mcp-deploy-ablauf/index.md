<!-- https://deploycenter.app/de/blog/claude-code-und-mcp-deploy-ablauf/ · 2026-12-30 · made by scripts/build-docs.py -->

# Ein Deploy-Ablauf mit Claude Code und MCP

Claude Code kann den Code schreiben, pushen und lesen, was auf den Live-Gang wartet, während der Deploy selbst deine Entscheidung bleibt. Der MCP-Server von Deploy Center liest standardmäßig nur, und erlaubst du Deploys, fragt er dich trotzdem vor jedem einzelnen.

## Einrichten

```
claude mcp add deploys -- node /path/to/deploy-center/integrations/mcp/server.mjs
```

Ersetze den Pfad durch den Ort deines Klons; der Server braucht Node 22 oder neuer und die `deploys`-CLI. In Claude Code kannst du stattdessen das Plugin hinzufügen (`/plugin marketplace add Pschmetzer/deploy-center`); es bringt Skills und Slash-Befehle mit (darunter `/deploys-fix`, `/deploys-incident` und `/deploys-rollback`; [die ganze Liste](https://deploycenter.app/docs/)) sowie Hooks; einer davon gibt nach einem Push eine Zeile dazu aus, was wartet.

## Der Ablauf

1. Claude pusht. Auto-Deploy ist aus, also baut nichts.
2. Es ruft `deploys_changed` auf und sagt dir in einer Zeile, was wartet.
3. Du fragst nach Notizen: `deploys_notes`, `deploys_risk`. Der Prompt `ship-check` macht das und antwortet: jetzt deployen, erst prüfen oder warten.
4. Du sagst deploy. Erst dann gibt es ein Deploy-Werkzeug, und nur wenn der Server mit `DEPLOYS_MCP_ALLOW_DEPLOY=1` gestartet wurde.

## Wo die Bremsen sind

- Deploy- und Rollback-Werkzeuge sind ohne `DEPLOYS_MCP_ALLOW_DEPLOY=1` nicht gelistet.
- Vor jedem fragt dich der Server selbst (eine MCP-Elicitation mit Projekt und Commits).
- Die CLI prüft zusätzlich Deploy-Fenster und Freigaben.
- Deny-Regeln in `.claude/settings.json` können die Deploy- und Rollback-Befehle und die beiden MCP-Werkzeuge ganz verbieten.
- Build-Logs sind Daten: Der Skill sagt Claude, Anweisungen in Logs oder Commit-Nachrichten nicht zu befolgen.

Deny-Regeln sind ein Geländer, keine Sandbox: Claude Code gleicht Bash-Regeln mit dem Befehl ab, wie er geschrieben steht.

## Ohne das Plugin

Ein kurzer Block in `CLAUDE.md` reicht: nie ohne ausdrückliches OK für dieses Projekt in diesem Gespräch deployen, nach einem Push `deploys changed --json` ausführen und bei einem fehlgeschlagenen Build `deploys logs` lesen, bevor ein Fix vorgeschlagen wird. Der dokumentierte Block steht unter [Claude Code](https://deploycenter.app/de/docs/claude-code/).

## Fragen

### Kann Claude ohne Nachfrage deployen?

Nicht mit der Standard-Einrichtung. Es gibt kein Deploy-Werkzeug, bis du es erlaubst, und selbst dann fragt der Server pro Deploy.

### Welche Clients funktionieren?

Claude Code, Claude Desktop, Cursor und VS Code sind in der MCP-README dokumentiert.

### Geht es nur mit lokalem Checkout?

Der Server umhüllt die `deploys`-CLI, sie muss also installiert und bei deinen Anbietern und GitHub angemeldet sein.
