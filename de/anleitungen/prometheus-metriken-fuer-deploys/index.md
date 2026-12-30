<!-- https://deploycenter.app/de/anleitungen/prometheus-metriken-fuer-deploys/ · 2026-12-30 · made by scripts/build-docs.py -->

# Deploy-Metriken in Grafana, ohne Server

`deploys metrics` gibt im Prometheus-Textformat aus, wie viele Commits je Projekt warten, wie alt der älteste ist, ob der neueste Deploy fehlschlug und ob ein Push noch von selbst baut. Mit `--out` schreibt es eine Datei, die der Textfile-Collector von node_exporter liest. Ein Server von uns ist nicht beteiligt.

## 1. Aufrufen

```
deploys metrics                                  # den Text ausgeben
deploys metrics --out /var/lib/node_exporter/deploys.prom
```

Die Datei wird unter einem temporären Namen geschrieben und dann an ihren Platz verschoben, ein Scraper liest also nie eine halbe Datei. Sie ist für andere Konten lesbar (Modus 644), weil node_exporter meist als anderer Benutzer läuft.

## 2. Was es schreibt

Je Projekt, mit den Labels `platform` und `project`:

- `deploycenter_waiting_commits`: Commits auf dem Branch, die noch nicht live sind.
- `deploycenter_oldest_waiting_seconds`: Alter des ältesten davon.
- `deploycenter_auto_deploy`: 1, wenn ein Push von selbst baut.
- `deploycenter_building`: 1, solange ein Deploy läuft oder wartet.
- `deploycenter_failed`: 1, wenn der neueste Deploy fehlschlug.

Und für den ganzen Lauf: `deploycenter_up` (0, wenn ein Anbieter nicht antwortete, dann können die Zahlen lückenhaft sein), `deploycenter_scrape_timestamp_seconds` und `deploycenter_projects` je Anbieter. Der Exit-Code ist 1, wenn ein Anbieter nicht antwortete.

Nur die Summen? Läuft die [Prompt-Erweiterung](https://deploycenter.app/de/docs/integrations/prompt/) schon, schreibt `deploys-prompt.sh --refresh --prometheus` drei davon aus ihrem Cache: `deploycenter_prompt_projects` je Zustand (fehlgeschlagen, baut, wartet), `deploycenter_prompt_waiting_known` und `deploycenter_prompt_read_timestamp_seconds`. Sie stoßen nicht mit den Namen oben zusammen, beide Dateien können im selben Ordner liegen.

## 3. Nach Zeitplan laufen lassen

Starte den Befehl alle paar Minuten aus cron oder launchd und lass node_exporter den Ordner mit `--collector.textfile.directory` lesen:

```
*/5 * * * * deploys metrics --out /var/lib/node_exporter/deploys.prom
```

Nimm `deploycenter_scrape_timestamp_seconds`, um bei einer veralteten Datei zu alarmieren. Projektnamen sind Labels, nimm in öffentlichen Dashboards und Screenshots also ausgedachte Namen.

## 4. Alarme, die sich lohnen

- `deploycenter_failed == 1` seit 30 Minuten: Der neueste Deploy eines Projekts schlug fehl und niemand behob es.
- `deploycenter_oldest_waiting_seconds > 3 * 86400`: Eine Änderung wartet seit drei Tagen.
- `deploycenter_auto_deploy == 1`: Ein Push baut wieder von selbst. Der Wächter in der App schaltet es ab, siehe [Vercel nicht bei jedem Push bauen](https://deploycenter.app/de/anleitungen/vercel-bei-jedem-push-nicht-bauen/).

## Fragen

### Startet es einen Deploy oder schreibt es bei den Anbietern?

Nein. Es liest den Zustand der Projekte und gibt Text aus. Nichts startet einen Build, einen Deploy oder einen Rollback ohne Klick oder einen Befehl mit `--yes`.

### Braucht es einen Prometheus-Server?

Nur zum Abholen der Datei. Die CLI selbst braucht keinen. Der Textfile-Collector von node_exporter liest den Ordner.

### Was heißt deploycenter_up 0?

Ein Anbieter antwortete nicht, die Zahlen können also lückenhaft sein. Lies ein fehlendes Projekt nicht als gesund.

### Schickt es meine Daten irgendwohin?

Nein. Die Datei bleibt dort, wo du sie schreibst.
