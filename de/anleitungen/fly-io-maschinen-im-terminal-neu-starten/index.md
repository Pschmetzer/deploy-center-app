<!-- https://deploycenter.app/de/anleitungen/fly-io-maschinen-im-terminal-neu-starten/ · 2026-12-30 · made by scripts/build-docs.py -->

# Fly.io-Maschinen im Terminal neu starten

Ein Push baut bei Fly.io nur über dein CI oder die GitHub-Anbindung im Dashboard, und Deploy Center kann keins davon abschalten. Deploy Center startet die laufenden Maschinen einer App auf dem Image neu, das sie schon haben. Es baut und lädt nie Code hoch.

## 1. Token anlegen

Du brauchst einen Fly.io-Token, der die Apps einer Organisation lesen und ihre Maschinen neu starten darf: ein Org-Token oder ein Deploy-Token für eine App.

```
fly tokens create org
```

Die Organisation nennst du mit `FLY_ORG` (Standard `personal`) oder mit `{"org":"my-org"}` in `~/.config/deploys/fly.json`. Apps werden pro Organisation aufgelistet.

## 2. Anbieter einschalten und Token speichern

Fly.io ist aus, bis du es einschaltest, damit kein Befehl es versehentlich anspricht.

```
deploys providers enable fly
pbpaste | deploys fly set-key
```

`set-key` probiert den Token zuerst gegen die API und speichert ihn im Schlüsselbund (`deploy-center-fly`) nur, wenn Fly.io ihn annimmt. `FLY_API_TOKEN` in der Umgebung geht vor dem Schlüsselbund. Der Token geht über stdin an curl, nie als Argument.

## 3. Deine Apps ansehen

Liste die Apps und sieh den Zustand ihrer Maschinen.

```
deploys fly list
deploys fly latest my-app
deploys fly doctor
```

Die letzte Änderung einer App ist das neueste `updated_at` ihrer Maschinen.

## 4. Maschinen neu starten

```
deploys fly deploy my-app --yes
```

Das startet jede Maschine der App neu, die **gestartet** ist, eine nach der anderen und ohne dazwischen zu warten. Gestoppte Maschinen bleiben gestoppt, denn Autostop ist bei Fly normal. Bei nur einer Maschine ist die App für den Neustart nicht erreichbar.

## 5. Verfolgen

Die Deploy-ID ist die erste Maschine. Ihren Zustand verfolgst du so:

```
deploys fly status my-app <machine id>
```

`created`, `starting` und `replacing` zählen als im Bau, `started` und `stopped` als fertig, `failed` als fehlgeschlagen. Neuen Code liefert `fly deploy` oder dein CI.

## Fehlerbilder

| Symptom | Ursache | Was tun |
| --- | --- | --- |
| `deploys fly autodeploy-off` sendet nichts | Deploy Center kann die Push-Deploys von Fly.io nicht abschalten | Workflow ändern oder Auto-Deploy in den Deployment-Einstellungen der App im Dashboard ausschalten. |
| `--sha`, `--preview` oder `--no-cache` wird abgelehnt | Deploy Center startet Maschinen neu; es baut und lädt nichts hoch | `fly deploy` oder dein CI nutzen. Für Releases und Logs `fly releases` und `fly logs -a <app>`. Abbrechen, Rollback und Logs gibt es hier nicht. |
| Ein Befehl sagt, der Anbieter sei aus | Optionale Anbieter sind aus, bis du sie einschaltest | `deploys providers enable fly`; `deploys providers` listet, welche an sind. |
| Der Anbieter ist an, aber es wird kein Schlüssel gefunden | Es ist kein Token gespeichert | `pbpaste \| deploys fly set-key` |
| Die App ist nach dem Neustart kurz nicht erreichbar | Die App hat nur eine Maschine | Bei einer Maschine zu erwarten. Der Neustart ist nicht gestaffelt. |
| Eine gestoppte Maschine ist nicht gestartet | Nur gestartete Maschinen werden neu gestartet | Zu erwarten; Autostop ist bei Fly normal. |
| `deploys fly doctor` zeigt `expiresAt` und `rateLimit` als `null` | Fly.io sendet beides nicht in einer Form, die hier gelesen wird | Nichts. Dieser Anbieter wurde nach der API-Referenz geschrieben und mit Fixtures getestet, nicht an einem echten Konto geprüft. |

## Zurücknehmen

Bei Fly.io wurde nichts geändert außer Neustarts von Maschinen. Lösche den Token mit `fly tokens` oder entferne den Schlüsselbund-Eintrag `deploy-center-fly`, und schalte den Anbieter mit `deploys providers disable fly` aus.

## Fragen

### Liefert das neuen Code zu Fly.io?

Nein. Es startet die gestarteten Maschinen auf dem Image neu, das sie schon haben. Code liefert `fly deploy` oder dein CI.

### Wurde das an einem echten Fly.io-Konto getestet?

An einem echten Konto nicht geprüft. Es wurde nach der API-Referenz geschrieben und mit Fixtures getestet.

### Wo liegt der Token?

Im Schlüsselbund-Eintrag `deploy-center-fly`, außer `FLY_API_TOKEN` ist in der Umgebung gesetzt; das geht vor.
