<!-- https://deploycenter.app/de/anleitungen/koyeb-service-im-terminal-neu-deployen/ · 2026-12-30 · made by scripts/build-docs.py -->

# Koyeb-Service im Terminal neu deployen

Deploy Center deployt einen Koyeb-Service mit seiner aktuellen Definition neu. Es baut nie einen anderen Commit und lädt nie Code hoch. Der Provider wurde nach der API-Referenz geschrieben und mit Fixtures getestet, nicht an einem echten Konto geprüft.

## 1. Einschalten und Token speichern

Du brauchst ein Koyeb-API-Token (Organisationseinstellungen, API), das Services und Deployments lesen und einen Service neu deployen darf.

```
deploys providers enable koyeb
pbpaste | deploys koyeb set-key
```

Das Token wird zuerst bei der API geprüft und nur im Schlüsselbund (`deploy-center-koyeb`) gespeichert, wenn Koyeb es annimmt. `KOYEB_TOKEN` in der Umgebung hat Vorrang vor dem Schlüsselbund. Das Token geht über stdin an curl, nie als Argument.

## 2. Services auflisten

Jeder Service erscheint mit dem Zustand seines neuesten Deployments. Die Liste liest 100 Services auf einmal, bis zu 2000.

```
deploys koyeb list
deploys koyeb latest <service id>
deploys koyeb url <service id>
```

## 3. Push-Deploys bleiben, wie sie sind

Abschalten geht von hier aus nicht. Die Git-Integration änderst du in der Koyeb-Konsole; `deploys koyeb autodeploy-off` sagt das und sendet nichts.

## 4. Von Hand neu deployen

Der Service wird zuerst gelesen und dann mit seiner aktuellen Definition neu deployt.

```
deploys koyeb deploy <service> --yes
```

## 5. Das neue Deployment verfolgen

Die Deploy-ID ist das neue Deployment.

```
deploys koyeb status <service id> <deployment id>
```

`PENDING`, `STARTING` und Ähnliches gelten als im Bau, `HEALTHY` als fertig, `ERROR` als fehlgeschlagen.

## Fehlerbilder

| Symptom | Ursache | Was tun |
| --- | --- | --- |
| `--sha`, `--preview` oder `--no-cache` wird abgelehnt | Ein Neu-Deploy nutzt die aktuelle Definition des Services | Ohne die Option ausführen |
| Cancel, Rollback oder Logs werden abgelehnt, bevor etwas gesendet wird | Der Provider bietet sie nicht an | Für Logs `koyeb services logs` nutzen |
| `autodeploy-off` gibt nur eine Meldung aus | Die Git-Integration liegt in der Koyeb-Konsole | Dort ändern |
| Ein Feld fehlt oder stimmt beim ersten Einsatz nicht | Nach der API-Referenz geschrieben, nur mit Fixtures getestet | `deploys koyeb doctor` ausführen und melden; eine kleine Korrektur kann nötig sein |
| Doctor zeigt `expiresAt` und `rateLimit` als `null` | Der Provider liest sie nicht | Nichts zu tun |
| Das Token wird nicht gespeichert | Koyeb hat es nicht angenommen | Neues Token erzeugen und `set-key` erneut ausführen |

## Rückgängig

Bei Koyeb wurde nichts geändert außer einem Neu-Deploy. Widerrufe das Token in der Konsole oder entferne den Schlüsselbund-Eintrag `deploy-center-koyeb`, dann führe `deploys providers disable koyeb` aus.

## Fragen

### Kann Deploy Center bei Koyeb einen anderen Commit bauen?

Nein. Es deployt den Service mit seiner aktuellen Definition neu und baut nie einen anderen Commit und lädt keinen Code hoch.

### Wurde das an einem echten Koyeb-Konto getestet?

Nein. Es wurde nach der API-Referenz geschrieben und mit Fixtures getestet, ein Feldname braucht beim ersten Einsatz also vielleicht eine kleine Korrektur.

### Wohin kommt das Token?

In den Schlüsselbund-Eintrag `deploy-center-koyeb` oder in `KOYEB_TOKEN` in der Umgebung. Es geht über stdin, nie als Argument.
