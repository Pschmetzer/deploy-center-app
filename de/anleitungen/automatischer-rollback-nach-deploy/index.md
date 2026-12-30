<!-- https://deploycenter.app/de/anleitungen/automatischer-rollback-nach-deploy/ · 2026-12-30 · made by scripts/build-docs.py -->

# Automatisch zurückrollen, wenn ein Deploy die Seite kaputt macht

Führe nach einem Deploy `deploys verify <project> --path /health` aus. Es fragt die Seite dreimal ab und rollt Production nach 10 Sekunden Countdown zurück, wenn alle drei Antworten 5xx oder gar keine sind, außer du drückst Ctrl-C oder gibst `--no-rollback` an.

## 1. Führe die Prüfung nach dem Deploy aus

```
deploys deploy web --yes && deploys verify web --path /api/health
```

`verify` wartet zuerst, bis der neueste Production-Deploy live ist. Ist dieser Deploy fehlgeschlagen, gibt es nichts zu prüfen. Danach fragt es die Seite, plus `--path`, wenn du einen angibst, dreimal im Abstand von fünf Sekunden ab. Weiterleitungen werden verfolgt.

## 2. Was als kaputt zählt

- Die Prüfung schlägt nur fehl, wenn **alle drei** Antworten 5xx oder gar keine sind (Timeout oder keine Verbindung). Ein frischer Render-Dienst kann ein paar Sekunden lang mit 502 antworten, deshalb reicht eine schlechte Antwort nicht.
- Ohne `--path` ist ein 4xx kein Fehler: Meist steckt eine geschützte Seite dahinter, und ein Rollback würde daran nichts ändern.
- Mit `--path` muss die Adresse existieren. Ein 4xx dort, etwa bei einem fehlenden `/health`, zählt als Fehler.

Wähle einen Pfad, der das Wichtige berührt: deine Health-Route oder eine Seite, die aus der Datenbank liest.

## 3. Exit-Codes für Skripte und CI

| Exit | Bedeutung |
| --- | --- |
| 0 | gesund |
| 1 | die Prüfung schlug fehl und Production wurde zurückgerollt |
| 2 | die Prüfung schlug fehl und nichts wurde zurückgerollt (`--no-rollback`, Ctrl-C oder der Rollback schlug fehl) |
| 3 | nichts wurde geprüft: unbekanntes Projekt, der neueste Deploy ist nicht live, keine Adresse, eine falsche Option |

Der Rollback, oder der gestoppte Rollback, wird ins Journal geschrieben.

## 4. In der App

Öffne die Details eines Projekts und setze das Häkchen bei **Zurückrollen, wenn der Check fehlschlägt**. Es gilt je Projekt und bleibt auf diesem Mac. Ein 5xx oder keine Antwort startet dann einen 10-Sekunden-Countdown, als Benachrichtigung und als Zeile im Fenster, beide mit **Abbrechen**. Ein 404 startet keinen Rollback, und die Prüfung nach einem Rollback auch nicht.

**Was ein Rollback nicht rückgängig macht.** Er zeigt Production auf ein früheres Deployment. Datenbank-Migrationen und geänderte Umgebungsvariablen bleiben, wie sie sind; sieh dir deshalb vor dem Deploy an, [was ein Deploy ausliefern würde](https://deploycenter.app/de/anleitungen/vor-dem-deploy-pruefen/). Rollback und `verify` sind auch in einem [Deploy-Freeze](https://deploycenter.app/de/anleitungen/deploy-freeze-freitag/) erlaubt, denn ein Rollback ist ein Fix.

## Fragen

### Rollt `verify` bei jedem Anbieter zurück?

Der automatische Rollback ist für Vercel- und Render-Projekte gebaut. Bei anderen Anbietern ist ein Rollback ein eigener Befehl, `deploys <host> rollback <project>`; ein einfacher Deploy-Hook hat keinen Rollback. Siehe die Anbieter-Tabelle in den Docs.

### Kann ich nur melden und nie zurückrollen?

Ja. Mit `--no-rollback` meldet `verify` nur, mit Exit-Code 2, wenn die Prüfung fehlschlägt.

### Und wenn die Seite langsam, aber nicht down ist?

Eine langsame Antwort ist für `verify` kein Fehler. Die Einstellung "Seite nach dem Live-Gang beobachten" der App fragt einige Minuten lang weiter und sagt, wenn die Seite langsamer antwortet als vor dem Deploy.

### Zählt ein Rollback als Deploy für den Deploy-Freeze?

Nein. Previews, Rollbacks und `verify` stoppt das Deploy-Fenster nicht.
