<!-- https://deploycenter.app/de/anleitungen/firebase-hosting-im-terminal-zurueckrollen-und-vorwaerts/ · 2026-12-30 · made by scripts/build-docs.py -->

# Firebase Hosting im Terminal zurück- und vorwärtsrollen

Firebase Hosting hat keinen Build-Dienst: firebase deploy oder dein CI lädt Dateien hoch und schaltet eine Version live. Deploy Center schaltet eine fertige Version live, vorwärts auf die neueste oder zurück auf die vorherige. Es lädt nie Dateien hoch und baut nichts.

## 1. Projekt und Token setzen

Du brauchst einen Google-OAuth-Access-Token, der die Hosting API nutzen darf, und die Projekt-ID. Tokens gelten eine Stunde, nimm also lieber einen Befehl, der einen frischen ausgibt:

```
export FIREBASE_PROJECT=my-project-id
export FIREBASE_ACCESS_TOKEN_CMD='gcloud auth print-access-token'
```

`FIREBASE_ACCESS_TOKEN` oder `GOOGLE_OAUTH_ACCESS_TOKEN` halten einen Token direkt. Das Projekt kann auch `{"project":"my-project-id"}` in `~/.config/deploys/firebase.json` sein. Das Konto braucht die Rolle Firebase Hosting Admin (oder `firebasehosting.sites.*` und `firebasehosting.versions.*`).

## 2. Anbieter einschalten

```
deploys providers enable firebase
```

Optional speicherst du einen Token mit `gcloud auth print-access-token | deploys firebase set-key`. Das ist für einen Token, der binnen einer Stunde weg ist; der Befehl oben ist besser. Der Token wird zuerst probiert und im Schlüsselbund (`deploy-center-firebase`) nur gespeichert, wenn Google ihn annimmt. Er geht über stdin an curl, nie als Argument.

## 3. Sites auflisten

```
deploys firebase list
deploys firebase latest my-site
deploys firebase doctor
```

Aufgelistet werden nur die Sites eines Projekts (bis zu 100). Firebase Hosting deployt nicht bei Push, deshalb sagt `deploys firebase autodeploy-off` das und sendet nichts.

## 4. Vorwärts rollen

```
deploys firebase deploy my-site --yes
```

Das schaltet die neueste fertige Version der Site live, die **neuer ist als die laufende** (nach einem Rollback die Version, von der du kamst). Gibt es nichts Neueres, lehnt es ab und sendet nichts. Die Deploy-ID ist die Release-ID; `deploys firebase status my-site <release id>` verfolgt sie.

## 5. Zurückrollen

```
deploys firebase rollback my-site --yes
```

Das schaltet die Version live, die vor der aktuellen live war. Zweimal zurückrollen wechselt zwischen zwei Versionen hin und her.

## Fehlerbilder

| Symptom | Ursache | Was tun |
| --- | --- | --- |
| `deploy` lehnt ab und sendet nichts | Keine fertige Version ist neuer als die laufende | Nichts vorwärts zu rollen. Neue Dateien mit `firebase deploy` oder deinem CI hochladen. |
| `--sha`, `--preview` oder `--no-cache` wird abgelehnt | Deploy Center schaltet nur fertige Versionen live | Preview-Channels entstehen mit `firebase hosting:channel:deploy`. |
| Ein Rollback-Ziel ist weg | Firebase löscht alte Versionen nach einer Weile (Einstellung für den Versionsverlauf des Projekts) | Die Version mit `firebase deploy` oder deinem CI erneut hochladen. |
| Aufrufe scheitern nach etwa einer Stunde | Access-Tokens gelten eine Stunde | `FIREBASE_ACCESS_TOKEN_CMD='gcloud auth print-access-token'` statt eines gespeicherten Tokens nutzen. |
| Die Hosting API lehnt das Konto ab | Dem Konto fehlt eine Hosting-Rolle | Firebase Hosting Admin vergeben (oder `firebasehosting.sites.*` und `firebasehosting.versions.*`). |
| Eine Site fehlt in der Liste | Nur die Sites eines Projekts werden gelistet, bis zu 100 | `FIREBASE_PROJECT` oder das Projekt in `~/.config/deploys/firebase.json` prüfen. |
| Ein Release gilt als fehlgeschlagen oder abgebrochen | Zustand `ABANDONED` zählt als fehlgeschlagen; `DELETED` und `EXPIRED` als abgebrochen | Auf eine andere Version rollen. `FINALIZED` ist fertig, `CREATED` und `CLONING` bauen. |
| Abbrechen und Logs gibt es nicht | Für diesen Anbieter nicht verfügbar | Hier nichts zu tun. |
| `deploys firebase doctor` zeigt `expiresAt` und `rateLimit` als `null` | Beides wird als `null` gemeldet | Nichts. An einem echten Konto nicht geprüft; die Endpunkte folgen der v1beta1-Referenz und sind mit Fixtures getestet. |

## Zurücknehmen

Ein Release ist ein Eintrag im Verlauf des Live-Channels; schalte die andere Version erneut live (`rollback` oder `deploy`), um es zurückzunehmen. Lösche den Schlüsselbund-Eintrag `deploy-center-firebase` und schalte den Anbieter mit `deploys providers disable firebase` aus.

## Fragen

### Lädt das meine Site hoch?

Nein. Es lädt nie Dateien hoch und baut nichts. Es schaltet nur eine fertige Version live.

### Was macht ein zweimaliges Rollback?

Es wechselt zwischen zwei Versionen hin und her.

### Wurde das an einem echten Firebase-Projekt getestet?

An einem echten Konto nicht geprüft. Die Endpunkte folgen der v1beta1-Referenz und sind mit Fixtures getestet.
