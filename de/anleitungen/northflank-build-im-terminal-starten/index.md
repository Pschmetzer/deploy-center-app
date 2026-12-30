<!-- https://deploycenter.app/de/anleitungen/northflank-build-im-terminal-starten/ · 2026-12-30 · made by scripts/build-docs.py -->

# Northflank-Build im Terminal starten

Deploy Center startet einen Build des Branches eines Northflank-Services oder mit `--sha` eines bestimmten Commits. Es lädt nie Code hoch. Ein Service, der nur ein Image ausführt, hat keinen Build. Der Provider wurde mit Fixtures getestet, nicht an einem echten Konto.

## 1. Einschalten und Token speichern

Du brauchst ein Northflank-API-Token (Team-Einstellungen, API) mit den Rechten, Projekte, Services und Builds zu lesen und einen Build zu starten.

```
deploys providers enable northflank
pbpaste | deploys northflank set-key
```

Das Token wird zuerst bei der API geprüft und nur im Schlüsselbund (`deploy-center-northflank`) gespeichert, wenn Northflank es annimmt. `NORTHFLANK_TOKEN` in der Umgebung hat Vorrang vor dem Schlüsselbund. Das Token geht über stdin an curl, nie als Argument.

## 2. Services auflisten

Die Liste zeigt die Services aller deiner Projekte mit dem Zustand ihres neuesten Builds. Ein Service wird als `<project>/<service>` angesprochen, beides Slugs. Listen werden seitenweise gelesen, 100 Einträge pro Seite, höchstens 20 Seiten.

```
deploys northflank list
deploys northflank latest <project>/<service>
deploys northflank url <project>/<service>
```

Ein Service, der nur ein Image ausführt, hat keinen Build: Er steht in der Liste, ist aber nicht deploybar.

## 3. Build-Regeln bleiben in der Konsole

Push-Deploys abzuschalten geht von hier aus nicht. Die Build-Regeln eines Services änderst du in der Northflank-Konsole; `deploys northflank autodeploy-off` sagt das und sendet nichts.

## 4. Einen Build starten

Der Service wird zuerst gelesen (Branch, Typ), dann startet ein Build.

```
deploys northflank deploy <project>/<service> --yes
deploys northflank deploy <project>/<service> --sha <commit> --yes
```

## 5. Den Build verfolgen

Die ID des neuen Builds ist die Deploy-ID.

```
deploys northflank status <project>/<service> <build id>
```

`PENDING` heißt wartend, `IN_PROGRESS` im Bau, `SUCCESS` fertig, `FAILURE` fehlgeschlagen, `CANCELLED` abgebrochen.

## Fehlerbilder

| Symptom | Ursache | Was tun |
| --- | --- | --- |
| `--preview` oder `--no-cache` wird abgelehnt | Der Provider bietet sie nicht an | Ohne die Option ausführen |
| Cancel, Rollback oder Logs werden abgelehnt, bevor etwas gesendet wird | Der Provider bietet sie nicht an | Die Northflank-Konsole nutzen |
| Ein Service lässt sich nicht deployen | Er führt nur ein Image aus und hat daher keinen Build | Nichts zu starten; er bleibt in der Liste |
| `autodeploy-off` gibt nur eine Meldung aus | Build-Regeln liegen in der Northflank-Konsole | Dort ändern |
| Ein Feld fehlt oder stimmt beim ersten Einsatz nicht | Nach der API-Referenz geschrieben, nur mit Fixtures getestet | `deploys northflank doctor` ausführen und melden |
| Doctor zeigt `expiresAt` und `rateLimit` als `null` | Der Provider liest sie nicht | Nichts zu tun |

## Rückgängig

Bei Northflank wurde nichts geändert außer einem Build, den du gestartet hast. Widerrufe das Token in der Konsole oder entferne den Schlüsselbund-Eintrag `deploy-center-northflank`, dann führe `deploys providers disable northflank` aus.

## Fragen

### Kann ich einen bestimmten Commit bauen?

Ja: `deploys northflank deploy <project>/<service> --sha <commit> --yes`.

### Warum steht mein Service in der Liste, ist aber nicht deploybar?

Er führt nur ein Image aus. Von hier lässt sich nur ein Service mit Build starten.

### Wurde das an einem echten Konto getestet?

Nein. Es wurde nach der API-Referenz geschrieben und mit Fixtures getestet.
