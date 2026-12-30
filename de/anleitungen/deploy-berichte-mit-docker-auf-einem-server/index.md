<!-- https://deploycenter.app/de/anleitungen/deploy-berichte-mit-docker-auf-einem-server/ · 2026-12-30 · made by scripts/build-docs.py -->

# Deploy-Berichte, Badges und eine Statusseite mit Docker auf einem Server, nur lesend

`integrations/docker` hat zwei Images. Das CLI-Image enthält `deploys` und was es unter Linux braucht, also klappt jedes Lesen im Container: `deploys changed --json`, `deploys digest`. Das Cron-Image ergänzt einen kleinen Scheduler, der Nur-Lese-Jobs aus `jobs.conf` ausführt, etwa die Statusseite, Badges, den Wochenbericht und die Tageszusammenfassung. Deployen kann es nicht: Eine Zeile mit `--yes`, `deploy` oder `rollback` wird abgelehnt, bevor ein Job läuft.

## 1. Das CLI-Image bauen und lesen

```
docker build -f integrations/docker/Dockerfile -t deploys .     # im Wurzelordner des Repos
docker run --rm -e VERCEL_TOKEN -e RENDER_API_KEY -e GH_TOKEN \
  -v "$PWD/deploys-config:/config" deploys changed --json
```

Schlüssel kommen aus der Umgebung und werden nie ins Image geschrieben. `/config` ist der Konfigurationsordner: Leg deine `vercel-repos.json` dorthin. Das Image läuft als Benutzer ohne Sonderrechte; ein eingebundener Ordner behält seinen Besitzer vom Anbieter, also gib `--user "$(id -u):$(id -g)"` mit, wenn ein Befehl dort schreiben muss. Ohne Vercel lässt `--build-arg WITH_VERCEL=0` dessen CLI weg: 567 MB statt 1,09 GB.

## 2. Den Plan schreiben

```
every 30m out=/data/changed.json deploys changed --json
every 6h  statuspage --config /config/statuspage.json --out /data/status
daily 06:10 badge-stats /data/badges --days 30
weekly mon 07:30 report --out /data/reports --period week
```

Eine Zeile beginnt mit `every 30m|6h|1d`, `daily HH:MM` oder `weekly mon HH:MM` (UTC), dann optional `out=DATEI`, dann der Job. Jobs sind `deploys`-Lesebefehle wie `changed`, `status`, `plan`, `digest` oder `costs`, dazu `statuspage`, `badges`, `badge-stats`, `report` und `notify`. Jeder läuft mit `DEPLOYS_READONLY=1`.

## 3. Starten und gesund halten

```
docker build -f integrations/docker/Dockerfile.cron -t deploys-cron .
cp integrations/docker/jobs.example.conf deploys-config/jobs.conf   # dann anpassen
docker run --rm -v "$PWD/deploys-config:/config" deploys-cron --check   # der Plan; führt nichts aus
docker run -d --name deploys-cron -e VERCEL_TOKEN -e RENDER_API_KEY -e GH_TOKEN \
  -v "$PWD/deploys-config:/config" -v "$PWD/deploys-data:/data" deploys-cron
```

`--check` gibt den Plan aus, `--once` führt jeden Job sofort aus und endet. Ein fehlgeschlagener Job wird protokolliert und zu seiner nächsten Zeit erneut versucht; einer, der länger als `DEPLOYS_JOB_TIMEOUT` (600 s) läuft, wird gestoppt. Der Scheduler schreibt einen Herzschlag, und der Healthcheck des Images meldet „unhealthy“, wenn er älter als 5 Minuten ist; er fragt nie das Netz, damit ein ausgefallener Anbieter den Container nicht neu startet. `DEPLOYS_PING_URL` wird nach jedem gelungenen Job aufgerufen, als Totmannschalter. `compose.example.yml` startet ihn mit schreibgeschütztem Root-Dateisystem und ohne Capabilities.

## Fragen

### Kann das Cron-Image einen Deploy starten?

Nein. Erlaubt sind nur Lese-Jobs, jeder mit `DEPLOYS_READONLY=1`; eine Zeile mit `--yes`, `deploy`, `rollback` oder einem Schalter, der etwas ändert, wird beim Lesen der Datei abgelehnt.

### Wohin kommen die Schlüssel?

In die Umgebung des Containers, per Name aus deiner Shell übergeben. Keiner landet im Image oder im Log.

### Läuft ein täglicher Job nach einem Neustart doppelt?

Nein. `daily`- und `weekly`-Jobs merken sich den Tag ihres letzten Laufs im Konfigurationsordner.
