<!-- https://deploycenter.app/de/blog/agenten-pushen-oft-deploye-einmal/ · 2026-12-30 · made by scripts/build-docs.py -->

# Agenten pushen oft. Deploye einmal.

Ein Agent, der 30- bis 50-mal am Tag pusht, ist nur teuer, wenn jeder Push baut. Schalte Auto-Deploy ab, dann häufen sich die Pushes als Commits; `deploy-changed` macht aus dem Haufen einen Build pro Projekt, wenn du es sagst.

## Lass die Pushes sich häufen

Der Code ist nach jedem Push auf GitHub sicher. Nichts muss live sein. Was wartet, ist eine Liste pro Projekt, und `deploys changed` zeigt sie: gemergte, noch nicht live gegangene Commits und Pull Requests, mit `--min-age 1d` nur das, was seit einem Tag wartet.

## Mach aus dem Haufen einen Deploy

```
deploys plan
deploys deploy-changed --yes
```

`plan` zeigt dieselbe Liste mit einer Schätzung pro Build und der Summe und startet nichts. `deploy-changed` ohne `--yes` zeigt nur, was es tun würde. Mit `--yes` startet es einen Deploy pro Projekt mit Änderungen, egal wie viele Commits darin stecken.

## Vier Prüfungen um diesen Deploy

- `--when-green`: nur Commits, deren Checks bestanden haben (Rot wird übersprungen, Ausstehendes abgewartet).
- `--skip-failed`: ein Projekt auslassen, dessen neuester Build bei diesem Commit schon gescheitert ist.
- `verify`: danach die Seite fragen und bei 5xx zurückrollen.
- Ein Deploy-Fenster und die Risiko-Ampel für Migrationen und große Diffs.

Wie sich jede verhält, steht in [Sicher deployen](https://deploycenter.app/de/docs/safe-deploy/).

## Wer den Knopf drückt

Du, oder ein Job, den du eingerichtet hast. Nichts in Deploy Center deployt von selbst: Es deployt per Klick oder per Befehl mit `--yes`. Soll ein Agent den Befehl ausführen, siehe den [MCP-Ablauf](https://deploycenter.app/de/blog/claude-code-und-mcp-deploy-ablauf/).

## Fragen

### Enthält ein Deploy jeden Commit?

Er deployt den Branch-Kopf, mit `--when-green` den Commit, dessen CI bestanden hat; Commits bis dahin gehen also gemeinsam live.

### Und Previews?

Sie sind eine eigene Einstellung. Siehe Previews sind für Menschen.

### Was, wenn während des Wartens ein Push eintrifft?

Mit `--when-green` deployt der geprüfte Commit, der spätere Push geht also im nächsten Lauf raus, nicht ungeprüft in diesem.
