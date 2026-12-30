<!-- https://deploycenter.app/de/anleitungen/heroku-dynos-neu-starten-und-zurueckrollen/ · 2026-12-30 · made by scripts/build-docs.py -->

# Heroku-Dynos neu starten und im Terminal zurückrollen

Heroku baut bei git push heroku, über die GitHub-Integration oder ein CI, das die Build API nutzt. Deploy Center startet die Dynos neu, geht auf ein früheres Release zurück und liest das Log des neuesten Builds. Es baut nie neuen Code und nimmt keinen Commit.

## 1. API-Key anlegen

Du brauchst eine Authorization (API-Key) für die Platform API. Am besten eine, die abläuft:

```
heroku authorizations:create -d deploy-center -e 31536000
```

## 2. Anbieter einschalten und Key speichern

```
deploys providers enable heroku
pbpaste | deploys heroku set-key
```

Der Key wird probiert (`GET /apps`) und im Schlüsselbund (`deploy-center-heroku`) nur gespeichert, wenn Heroku ihn annimmt. `HEROKU_API_KEY` in der Umgebung geht vor. Der Key geht über stdin an curl, nie als Argument.

## 3. Push-Deploys in Heroku stoppen

Das geht von hier aus nicht, weil die GitHub-Verbindung nicht in der Platform API steckt: `deploys heroku autodeploy-off` wird ohne Aufruf abgelehnt. Trenne GitHub im Deploy-Tab der App.

## 4. Dynos neu starten

```
deploys heroku deploy my-app --yes
```

Das startet alle Dynos neu (`DELETE /apps/{app}/dynos`) auf dem Release, das live ist. Die Deploy-ID ist dieses Release. `deploys heroku status my-app <release id>` liest das Release und die Dynos: Ein Release, das erfolgreich war, dessen Dynos aber `starting` sind, baut noch, und `crashed`-Dynos machen es fehlgeschlagen.

## 5. Zurückrollen und Build-Log lesen

```
deploys heroku rollback my-app
deploys heroku logs my-app 100
```

`rollback` macht das nächstältere Release, das erfolgreich war und Code hat, wieder live. Heroku tut das als **neues Release** (neue Versionsnummer) und bringt auch die Config-Variablen jenes Releases zurück. `logs` gibt das Ende des Logs des neuesten Builds aus, für Builds über die Build API: `git push`, GitHub-Integration, CI.

## Fehlerbilder

| Symptom | Ursache | Was tun |
| --- | --- | --- |
| `deploys heroku autodeploy-off` wird abgelehnt | Die GitHub-Verbindung steckt nicht in der Platform API | GitHub im Deploy-Tab der App trennen. |
| `--sha`, `--preview` oder `--no-cache` wird abgelehnt | Ein Neustart baut nichts | Code mit `git push heroku`, der GitHub-Integration oder deinem CI liefern. |
| Abbrechen gibt es nicht | Nicht Teil dieses Anbieters | Hier nichts zu tun. |
| `deploys heroku logs` zeigt nichts | Ein Container-Deploy hat kein Build-Log der Build API | Das Laufzeit-Log ist `heroku logs`. |
| Ein Release gilt als im Bau, obwohl es erfolgreich war | Seine Dynos sind noch `starting` | Warten und `deploys heroku status` erneut ausführen. |
| Ein Release gilt als fehlgeschlagen | Seine Dynos sind `crashed` | Das Laufzeit-Log der App mit `heroku logs` ansehen. |
| Die Versionsnummer ist nach einem Rollback gestiegen | Heroku rollt als neues Release zurück und stellt die Config-Variablen jenes Releases wieder her | Zu erwarten. Zum Zurücknehmen erneut zurückrollen oder wie gewohnt deployen. |
| `lastSha` ist bei einem Release leer | Er wird aus `Deploy <sha>` des neuesten erfolgreichen Releases gelesen; Config-Änderungen geben keinen | Nichts. Zu erwarten. |
| `deploys heroku doctor` zeigt `expiresAt` als `null` | Heroku sendet kein Ablaufdatum; `rateLimit.remaining` kommt aus dem Header `RateLimit-Remaining`, eine Reset-Zeit gibt es nicht | Nichts. An einem echten Konto nicht geprüft. |

## Zurücknehmen

Ein Neustart ändert nichts. Ein Rollback ist ein Release; zum Zurücknehmen erneut zurückrollen oder wie gewohnt deployen. Widerrufe den Key mit `heroku authorizations:revoke` und lösche den Schlüsselbund-Eintrag `deploy-center-heroku`.

## Fragen

### Ändert ein Rollback meine Config-Variablen?

Ja. Heroku rollt als neues Release zurück und bringt auch die Config-Variablen jenes Releases zurück.

### Kann Deploy Center einen Heroku-Build abbrechen?

Nein. Abbrechen gibt es für Heroku nicht.

### Wurde das an einem echten Heroku-Konto getestet?

An einem echten Konto nicht geprüft.
