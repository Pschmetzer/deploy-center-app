<!-- https://deploycenter.app/de/anleitungen/notfallschalter-wartungsmodus-attack-mode-cache-promote/ · 2026-12-30 · made by scripts/build-docs.py -->

# Notfallschalter: Wartungsmodus, Attack-Mode, Cache leeren und Promote

Eine laufende Seite hat ein Problem, und du brauchst einen Schalter, keinen neuen Commit. Deploy Center hat dafür fünf in der CLI, und jeder fragt, bevor er etwas ändert.

Alle wirken auf die Produktion. Ohne Terminal brauchen sie `--yes`, damit ein Skript sie nicht aus Versehen umlegt. Wie du auf einen früheren Deploy zurückgehst, steht in der Rollback-Anleitung unter Verwandt.

| Problem | Befehl | Wo |
| --- | --- | --- |
| Der Dienst soll nicht antworten, während du ihn reparierst | `deploys maintenance` | Webdienste bei Render |
| Eine Flut von Anfragen oder Bots | `deploys attack-mode` | Vercel |
| Besucher sehen alte Inhalte | `deploys purge` | Vercel |
| Ein fertiger Build ist noch nicht live | `deploys vercel promote` | Vercel |
| Der laufende Stand muss neu gebaut werden | `deploys redeploy` | Anbieter, die einen bestimmten Commit bauen können |

## Wartungsmodus (Render)

```
deploys maintenance example-api                 # an oder aus, und welche Seite
deploys maintenance example-api on              # Besucher sehen die Wartungsseite
deploys maintenance example-api on --url https://status.example.com
deploys maintenance example-api off
```

Ohne `--url` bleibt die bei Render eingestellte Seite. Ausschalten ist der Weg zurück.

## Attack Challenge Mode (Vercel)

```
deploys attack-mode example-web on --hours 2    # Besucher sehen erst eine Prüfseite
deploys attack-mode example-web status
deploys attack-mode example-web off
```

Er hat immer ein Ende: eine Stunde, wenn du nichts anderes sagst, höchstens eine Woche. Dann schaltet Vercel ihn selbst ab.

## Cache leeren (Vercel)

```
deploys purge example-web                       # CDN-, Runtime- und Data-Cache
deploys purge example-web --type cdn
```

Zurücknehmen lässt sich das nicht: Der Cache füllt sich mit den nächsten Anfragen neu, die dabei langsamer sind. Laut Vercel wird in manchen Tarifen ein gemeinsamer Cache für alle Projekte des Teams geleert. Der Befehl braucht die Vercel-CLI und startet keinen Deploy.

## Einen fertigen Build promoten (Vercel)

```
deploys vercel promote example-web --dry-run    # zeigt, welcher Build live ginge
deploys vercel promote example-web
```

Das stellt einen Build, der fertig, aber nicht live ist, in die Produktion. Ein Deploy-Freeze oder Zeitfenster gilt wie bei einem Deploy. Zurück geht es mit einem Rollback.

## Den laufenden Commit neu bauen

```
deploys redeploy example-web --dry-run
deploys redeploy example-web
deploys redeploy example-api --no-cache         # nur Render und Coolify
```

Das **startet einen Build**, den dein Anbieter berechnen kann. Freeze, Team-Regeln und Journal gelten wie bei jedem Start. Anbieter, die nur den neuesten Commit bauen können, werden abgelehnt.

## Einen Befehl auf einem Render-Dienst ausführen

```
deploys render-job example-api "npm run repair-index"
```

Render führt den Befehl einmal im Image des Dienstes aus und berechnet den Job. Deploy Center kann einen Job nicht zurücknehmen, also lies den Befehl zweimal. Schreib nie ein Passwort oder einen Schlüssel hinein.

## Fragen

### Starten diese Schalter einen Build?

Nur `deploys redeploy`. Wartungsmodus, Attack-Mode, Cache leeren und Promote starten keinen; ein Render-Job führt deinen Befehl im vorhandenen Image aus.

### Kann ein Skript oder Agent sie aus Versehen umlegen?

Ohne Terminal verweigert jeder von ihnen, wenn der Befehl kein `--yes` trägt. Im Terminal fragt er vorher.

### Stehen sie im Journal?

Attack-Mode und Render-Jobs stehen im Deploy-Journal. Der Befehl eines Jobs fehlt dort, weil er ein Geheimnis enthalten kann.
