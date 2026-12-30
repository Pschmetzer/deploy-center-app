<!-- https://deploycenter.app/de/anleitungen/deploys-in-skripten-exit-codes-und-json/ · 2026-12-30 · made by scripts/build-docs.py -->

# deploys in Skripten: Exit-Codes und --json

Jeder deploys-Befehl endet mit `0`, wenn er fertig ist, mit `2` bei einem falschen Aufruf und mit `1` bei einem Fehler. Einige sagen mehr: `watch` und `deploy --wait` liefern `1` für fehlgeschlagen, `3`, wenn sich das Deploy nicht verfolgen ließ, und `4`, wenn `--timeout` abgelaufen ist. `ci` liefert `2`, solange Checks laufen, und `window` `1`, solange es zu ist. `--json` gibt es bei jedem Befehl, der etwas auflistet.

## 1. Auf das Ergebnis verzweigen

```
deploys window || { echo "Fenster zu"; exit 0; }
deploys ci example-org/shop-web || exit 1      # 0 grün, 1 rot, 2 läuft noch
deploys deploy shop-web --wait --yes
case $? in
  0) echo "live" ;;
  1) echo "fehlgeschlagen oder abgebrochen" ;;
  3) echo "konnte nicht verfolgt werden" ;;
  *) echo "etwas anderes" ;;
esac
```

`deploy` und `rollback` fragen im Terminal `[y/N]`, bevor sie etwas ändern. Ohne Terminal (Cron, CI) ändern sie nichts und enden mit `1`, wenn `--yes` fehlt.

Ein Projekt, dessen Stand sich nicht lesen ließ, wird genannt und zählt als Fehler (`1`), nie als aktuell. „Nichts zu deployen“ ist `0`.

## 2. Details mit --json lesen

```
deploys watch shop-web --timeout 20m --json | jq -r '.phase'   # ready, failed, canceled, timeout, unreachable
deploys certs --days 14 --json | jq '.'
deploys ci example-org/shop-web --json --exit-code     # JSON und der Exit-Code
```

`watch --json` gibt am Ende eine Zeile mit `project`, `id`, `phase`, `state` und `url` aus. Mit `--json` enden `ci` und `window` mit `0` (`ci --exit-code` behält seine Codes), das Skript liest das Ergebnis also aus dem JSON.

## 3. Prüfungen, die absichtlich scheitern

```
deploys certs --days 14 || echo "ein Zertifikat läuft bald ab"
deploys creds || echo "ein Schlüssel wird nicht angenommen"
deploys journal verify || echo "die Journal-Kette ist gebrochen"
deploys doctor --text --strict || echo "eine Zeile sagt FIX"
```

Diese enden mit `1`, wenn sie etwas finden; das passt zu Cron und CI. `doctor` tut das nur mit `--strict`. Ein Aufruf der GitHub-, GitLab- oder Vercel-CLI, der nicht rechtzeitig antwortet, endet mit `124`. Die ganze Tabelle steht in der [CLI-Referenz](https://deploycenter.app/de/docs/cli/).

## Fragen

### Startet ein Skript von selbst Deploys?

Nur die Befehle, die du schreibst. `deploy` fragt, bevor es eines startet, und braucht ohne Terminal (Cron, CI) `--yes`; `deploy-changed` zeigt nur die Liste, bis du `--yes` anhängst.

### Was bedeutet Exit-Code 4?

`--timeout` ist abgelaufen, bevor das Deploy fertig war. Es kann trotzdem noch live gehen, also schau mit `deploys watch` nach.

### Lässt sich die Wartezeit einstellen?

Setz `DEPLOYS_CLI_TIMEOUT` in Sekunden für die Anbieter-CLIs; ein Aufruf, der sie überschreitet, endet mit `124`.
