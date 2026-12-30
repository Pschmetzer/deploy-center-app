<!-- https://deploycenter.app/de/blog/nichts-startet-ohne-ein-ja/ · 2026-12-30 · made by scripts/build-docs.py -->

# Nichts startet ohne ein Ja

Deploy Center gibt es, damit ein Push keinen Build mehr startet. Das klappt nur, wenn Deploy Center selbst nie von allein einen startet. Jedes Deploy, jeder Rollback und jeder Abbruch wartet auf einen Menschen: einen Klick, einen Befehl mit `--yes`, Face ID oder einen Zeitplan, den du eingerichtet hast.

## Warum das die Regel ist

Der ganze Sinn, Auto-Deploy abzuschalten, ist, dass ein Push keinen Build mehr startet. Ein Werkzeug, das dann nach eigenem Ermessen Builds startet, brächte die Rechnung und die Überraschung zurück. Deshalb braucht jede Aktion, die Geld kostet oder ändert, was live ist, ein Ja von einem Menschen: einen Klick, einen Befehl mit `--yes`, Face ID auf dem Telefon oder einen Zeitplan, den du selbst eingerichtet hast.

## Im Terminal: zuerst die Liste

```
deploys deploy-changed              # die Liste: was live ginge, und warum
deploys deploy-changed --yes        # jetzt startet es
deploys rollback shop-web --dry-run # wohin ein Rollback zurückginge
deploys rollback shop-web           # fragt vorher [y/N]
```

`deploy-changed` ohne `--yes` zeigt, was gehen würde, und startet nichts. Ein einfaches `deploys deploy shop-web` oder `deploys rollback shop-web` nennt ein Projekt und fragt im Terminal [y/N]; `--dry-run` zeigt vorher das Ziel eines Rollbacks. Ohne Terminal, etwa in einem Skript, startet nichts, außer der Befehl enthält `--yes`.

## Zeitpläne sind ein Ja, das du einmal gibst

```
deploys schedule daily 09:00 --when-green   # das hast du einmal so gewählt
deploys prepare on 08:30                    # prüft und speichert die Liste; startet nichts
deploys speed set deploy off                # der Speed-Modus mergt, du deployst
```

Ein tägliches Deploy führt `deploy-changed --yes` aus, weil du es eingerichtet hast, und es bleibt aus, bis du das tust. `prepare` prüft morgens CI und das Deploy-Fenster und speichert, was live ginge, startet aber nichts, außer `--yes` steht im Eintrag. Die Pull-Request-Pflege und ihr Speed-Modus sind standardmäßig aus; der Speed-Modus deployt nach einer Runde nur, wenn du das mit seinem eigenen Schalter einschaltest.

## Agenten und das Telefon

Claude liest über den [MCP-Server](https://deploycenter.app/de/docs/integrations/mcp/) alles, deployt, rollt zurück oder bricht aber nur ab, wenn `DEPLOYS_MCP_ALLOW_DEPLOY=1` gesetzt ist, und dann fragt der Server dich selbst vor jedem Aufruf, mit einem Kästchen „Yes, do it“, das das Projekt nennt, auch wenn die Werkzeugaufrufe des Agenten automatisch erlaubt sind. [Autofix](https://deploycenter.app/de/docs/autofix/) öffnet einen Pull Request mit einer Lösung und mergt ihn nie. Ist dieser PR gemergt und der Build noch rot, deployt Deploy Center genau diesen Commit selbst. Auf dem iPhone wartet ein Deploy, ein Rollback oder ein Abbruch auf Face ID.

## Was es nicht ist

Es ist keine Grenze und keine Sperre für deine eigenen Entscheidungen: Sagst du Ja, geht es los, auch für viele Projekte auf einmal. Und es schützt nicht vor anderen Werkzeugen. Ein Vercel-Deploy-Hook, ein GitHub-Workflow oder der Klick eines Teammitglieds im Dashboard baut weiter; `deploys triggers` listet die Hooks und Workflows, die es sieht.

## Fragen

### Fragt deploys rollback, bevor es startet?

Ja. Im Terminal fragt es [y/N]; ohne Terminal (Skript, Cron, CI) bricht es ab, außer du gibst `--yes` an. Führ es vorher mit `--dry-run` aus, um das Deploy zu sehen, zu dem es zurückginge.

### Kann Claude ohne mich deployen?

Nur, wenn du `DEPLOYS_MCP_ALLOW_DEPLOY=1` setzt, und dann fragt der Server dich selbst vor jedem Deploy oder Rollback; ein Agent kann nicht für dich antworten.

### Ist ein täglicher Zeitplan eine Ausnahme?

Nein. Er ist das Ja, das du beim Einrichten einmal gegeben hast. `deploys schedule daily` ist aus, bis du es einschaltest, und `schedule skip-next` lässt einen Lauf aus.
