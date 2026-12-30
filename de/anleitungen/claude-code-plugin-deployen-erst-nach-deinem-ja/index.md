<!-- https://deploycenter.app/de/anleitungen/claude-code-plugin-deployen-erst-nach-deinem-ja/ · 2026-12-30 · made by scripts/build-docs.py -->

# Das Claude-Code-Plugin: Claude sagt, was wartet, repariert Builds und deployt erst nach deinem Ja

Das Deploy-Center-Plugin für Claude Code bringt Claude bei, wie die `deploys`-CLI in deine Arbeit passt. Nachdem Claude gepusht hat, sagt eine Zeile, was darauf wartet, live zu gehen. Bei einem fehlgeschlagenen Build liest Claude das Log und behebt die Ursache. Bevor Claude einen Deploy oder Rollback ausführt, lässt ein Hook Claude Code dich fragen, mit dem Risiko und dem Deploy-Fenster in der Frage. Nichts darin schaltet Auto-Deploy wieder ein.

## 1. Installieren

```
/plugin marketplace add Pschmetzer/deploy-center
/plugin install deploy-center@deploy-center
```

Tipp beide Zeilen in einer Claude-Code-Sitzung; neuere Versionen nehmen auch `/plugin install deploy-center --marketplace Pschmetzer/deploy-center` in einer Zeile. Du brauchst die `deploys`-CLI, die mit der Mac-App kommt; das Plugin findet sie in der App, ein `PATH`-Eintrag ist also nicht nötig.

## 2. Was Claude damit tut

```
3 commits waiting on shop-web: deploy when ready (deploys changed)
/deploy-center:deploys-precheck shop-web    # ship now, check first oder wait; deployt nie
/deploy-center:deploys-diagnose shop-web    # der erste Fehler und seine wahrscheinliche Ursache; ändert nichts
/deploy-center:deploys-ship shop-web        # fragt „Deploy shop-web now? (yes/no)“, deployt nur bei yes
```

Die erste Zeile siehst du, nachdem Claude auf einen Branch gepusht hat, von dem ein Projekt deployt; ein Push auf einen Feature-Branch sagt nichts. Die Befehle tragen den Namen des Plugins, also tipp `/deploys` und wähl aus dem Menü; starten kannst nur du sie. Weitere zeigen die Wochenübersicht, die Release Notes, die Seiten- und Repo-Prüfungen und einen Rollback, der vorher fragt. Will Claude `deploys deploy`, `deploy-changed --yes`, `rollback` oder einen anderen Befehl ausführen, der etwas ändert, antwortet der Hook mit ask: Claude Code zeigt seine Berechtigungsfrage, und der Hook erlaubt oder verbietet nie selbst.

## 3. Teile abschalten

```
DEPLOYS_PUSH_REMINDER=off     # keine Zeile nach einem Push
DEPLOYS_SESSION_HINT=off      # keine Zeile beim Sitzungsstart (die Option ist standardmäßig aus)
DEPLOYS_DEPLOY_GATE=off       # keine zusätzliche Frage vor einem Deploy
DEPLOYS_FAILURE_HINT=off      # keine Zeile nach einem fehlgeschlagenen Deploy
```

Jeder Teil hat auch eine Plugin-Option (`/plugin` > Installed > deploy-center > Configure options): `push_reminder`, `session_hint`, `deploy_gate`, `failure_hint` und `session_control`, die letzte standardmäßig aus. Die Hooks lesen nur, geben nach ein paar Sekunden auf und bleiben still, wenn die CLI nicht antwortet, sie blockieren also nie einen Push. Einen Deploy, den du selbst im Terminal startest, fragt niemand ab: Die Hooks sehen nur, was Claude ausführt.

## Fragen

### Kann Claude ohne Frage deployen?

Nicht nach den Regeln des Plugins: Der Skill sagt, nie ohne dein OK zu deployen, und der Hook lässt Claude Code vor jedem Deploy oder Rollback fragen, den er sieht.

### Braucht es den MCP-Server?

Nein. Das Plugin arbeitet allein mit der CLI; der MCP-Server ist eine eigene, optionale Einrichtung.

### Schaltet das Plugin Auto-Deploy wieder ein?

Nein. Es liest, was wartet, und deployt nur, was du freigibst, von Hand.
