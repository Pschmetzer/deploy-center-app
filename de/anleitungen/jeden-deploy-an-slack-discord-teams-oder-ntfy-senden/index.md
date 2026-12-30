<!-- https://deploycenter.app/de/anleitungen/jeden-deploy-an-slack-discord-teams-oder-ntfy-senden/ · 2026-12-30 · made by scripts/build-docs.py -->

# Jeden Deploy an Slack, Discord, Teams oder ntfy senden

`integrations/notify/notify.sh` sendet eine Zusammenfassung an einen Webhook: was heute live ging, was wartet und was fehlschlug. `watch.sh` sendet jeden Deploy, der seit seinem letzten Lauf endete, gelesen aus dem Journal, das die Mac-App und `deploys` schreiben. Das Format folgt dem Host der URL: Slack, Discord, Microsoft Teams, ntfy, Telegram, Google Chat, E-Mail und mehr. Eine Routendatei schickt Projekte und Ereignisse an verschiedene Ziele, mit Ruhezeiten. Das Senden deployt nichts und rollt nichts zurück.

## 1. Den Webhook testen und die Zusammenfassung senden

```
printf '%s\n' 'https://hooks.slack.com/services/…' > ~/.config/deploys/notify-url
chmod 600 ~/.config/deploys/notify-url        # eine Datei, die andere lesen können, wird abgelehnt
export DEPLOYS_NOTIFY_URL_FILE=~/.config/deploys/notify-url
integrations/notify/notify.sh --test          # eine Testnachricht je Ziel: ok oder failed
integrations/notify/notify.sh --dry-run       # die Tageszusammenfassung, ausgegeben statt gesendet
integrations/notify/notify.sh                 # senden
```

Die URL ist ein Geheimnis: Leg sie in eine Datei, die nur du lesen kannst, nicht in eine Crontab oder eine Plist. Sie geht über stdin an curl, steht also nie in der Prozessliste, und sie muss mit `https://` beginnen. Das Format wird aus dem Host erraten; `DEPLOYS_NOTIFY_FORMAT` legt es fest, und `DEPLOYS_NOTIFY_URLS` nimmt mehrere Ziele auf einmal. Lässt sich `deploys` nicht lesen, wird nichts gesendet und das Skript endet mit `1`, damit eine kaputte Einrichtung nie wie „nichts wartet“ aussieht.

## 2. Jeden Deploy senden, sobald er endet

```
integrations/notify/watch.sh --dry-run        # was es senden würde; merkt sich nichts
# crontab: alle 5 Minuten jeder Deploy, der seit dem letzten Lauf endete
*/5 * * * * DEPLOYS_NOTIFY_URL_FILE=$HOME/.config/deploys/notify-url $HOME/deploy-center/integrations/notify/watch.sh
```

Der erste Lauf merkt sich nur, wo das Journal endet, also schickt das Einschalten nie die Vergangenheit, und eine Zeile, die älter als ein Tag ist, wird nie gesendet. Slack bekommt Blöcke mit einem Knopf, Discord ein Embed, Teams eine Adaptive Card. Eine Nachricht zu live oder fehlgeschlagen nennt die Befehle, die du zuerst ansiehst (`deploys history`, dann `deploys rollback … --yes`), und sagt, dass die Nachricht selbst nichts zurückrollt. Drei oder mehr Deploys in einem Lauf kommen als eine Liste.

## 3. Routen und Ruhezeiten

```
{"routes": [
   {"to": "OPS_CHAT_URL", "projects": ["shop-api", "shop-*"], "events": ["failed", "failed-twice", "rolledback"]},
   {"to": "DEPLOYS_NOTIFY_URL"}],
 "quiet": {"from": "22:00", "to": "07:00", "except": ["failed"]}}
```

Speichere das als `~/.config/deploys/notify-routes.json`. Eine Route nennt eine Umgebungsvariable, die die URL hält, nie die URL selbst, also enthält die Datei kein Geheimnis. Jede passende Route bekommt die Nachricht. Neben `live`, `failed` und `rolledback` gibt es `failed-twice` und `slower` (ein Build, der viel langsamer war als sonst), für die Person in Bereitschaft. In den Ruhezeiten wartet eine Nachricht, deren Ereignis nicht in `except` steht, und kommt danach. Eine Nachricht, die kein Ziel angenommen hat, wird bei jedem Lauf erneut versucht, bis zu einem Tag lang.

## Fragen

### Kann eine Nachricht einen Deploy oder Rollback starten?

Nein. Die Skripte senden nur. Eine Nachricht zu einem Fehlschlag nennt den Rollback-Befehl; ausführen tut ihn ein Mensch.

### An welche Dienste sendet es?

Slack und kompatible Hooks, Discord, Microsoft Teams, Google Chat, Telegram, ntfy, Gotify, Pushover, Bark, Webex, Feishu, DingTalk, Matrix über matrix-hookshot, Signal über signal-cli-rest-api, PagerDuty und E-Mail über SMTP, und jeden anderen mit einer eigenen jq-Vorlage.

### Braucht es die Mac-App?

Nein. Beides sind Shell-Skripte im Repository, gestartet von cron oder launchd. `watch.sh` liest das Journal, das die Mac-App und die `deploys`-CLI auf demselben Rechner schreiben.
