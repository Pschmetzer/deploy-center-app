<!-- https://deploycenter.app/de/anleitungen/railway-autodeploy-abschalten/ · 2026-12-30 · made by scripts/build-docs.py -->

# Railway Autodeploy abschalten und von Hand deployen

Klicke in den Einstellungen des Dienstes beim GitHub-Autodeploy auf **Disable**, oder führe `deploys railway autodeploy-off <service>` aus. Neue Commits deployen dann nicht mehr. Von Hand deployst du über die Command Palette (`CMD + K`) mit **Deploy Latest Commit** oder mit `deploys railway deploy <service> --yes`.

## 1. Autodeploy abschalten

1. Öffne den Dienst bei Railway und gehe in seine Einstellungen.
2. Klicke beim verbundenen GitHub-Branch auf **Disable**.

## Oder im Terminal: autodeploy-off

[Deploy Center](https://deploycenter.app/de/) schaltet es mit einem Railway-Token selbst ab: `deploys railway autodeploy-off <service>` merkt sich den Deployment-Trigger des Services und löscht ihn; `deploys railway autodeploy-on <service>` legt ihn wieder an. `--all` statt eines Services nimmt alle. Deploys aus dem Terminal nennen den Commit selbst und brauchen keinen Trigger. Das startet keinen Build.

### Token anlegen

Du brauchst einen **Account**- oder **Workspace**-Token von railway.com/account/tokens. Ein Projekt-Token kann keine Projekte auflisten und wird nicht verwendet.

Ein Service in einer Umgebung ist ein Eintrag. Die Umgebung ist `production`, wenn das Projekt eine hat, sonst die erste. Die ID des Eintrags ist `<service id>:<environment id>`; sein Name ist der Service-Name oder `project/service`, wo zwei Projekte denselben Namen nutzen.

### Anbieter einschalten und Token speichern

```
deploys providers enable railway
pbpaste | deploys railway set-key
```

Der Token wird zuerst probiert (eine `projects`-Abfrage) und im Schlüsselbund (`deploy-center-railway`) nur gespeichert, wenn Railway ihn annimmt. `RAILWAY_API_TOKEN` in der Umgebung geht vor. Der Token geht über stdin an curl, nie als Argument.

## 2. Von Hand deployen

Öffne die Command Palette mit `CMD + K` und wähle **Deploy Latest Commit**. Das deployt den neuesten Commit des verbundenen Branches.

Im Terminal: `deploys railway deploy <service> --yes`. Bei einem Service aus einem Repository wird der neueste Commit seines Branches gebaut (`--sha` mit der vollen Commit-ID baut genau diesen). Ohne Repository, oder wenn `gh` den Branch nicht lesen kann, ist es Railways Redeploy derselben Quelle, und der Befehl sagt das.

## 3. Abbrechen, zurückrollen, Log lesen

- `deploys railway cancel my-service <deployment id>` bricht ein Deployment ab, das wartet oder baut.
- `deploys railway rollback my-service` geht zum neuesten Deployment nach dem laufenden zurück, das Railway noch erlaubt (`canRollback`).
- `deploys railway logs my-service 100 [deployment id]` gibt das Ende des Build-Logs aus.
- `deploys railway status my-service <deployment id>` verfolgt ein Deployment.

## 4. Oder Autodeploy behalten und eingrenzen

[Watch Paths](https://docs.railway.com/builds/build-configuration) sind Muster im gitignore-Stil. Ein Push ohne passende Datei erzeugt kein Deployment:

```
/packages/backend/**
```

Die Muster gelten ab der Wurzel des Repositorys, auch wenn der Dienst ein Root Directory hat.

**Nachteile.** Ohne Autodeploy ist ein gemergter Fix erst live, wenn jemand deployt.

## Fehlerbilder

| Symptom | Ursache | Was tun |
| --- | --- | --- |
| `--preview` oder `--no-cache` wird abgelehnt | Beides bietet Railway von hier aus nicht | Auf den verbundenen Branch pushen oder wie oben neu deployen. |
| Ein Redeploy antwortet ohne Deployment-ID | Das neue Deployment ist nach den Abfragen noch nicht gelistet | Später `deploys railway latest <service>`; bei Wiederholung `DEPLOYS_RAILWAY_POLLS` erhöhen. |
| Der Schlüssel wird abgelehnt oder keine Projekte erscheinen | Es wurde ein Projekt-Token benutzt; nur Account- oder Workspace-Token listen Projekte | Einen Account- oder Workspace-Token anlegen und `pbpaste \| deploys railway set-key` ausführen. |
| Ein Timeout wird gemeldet und nichts wiederholt | Jeder Aufruf ist ein einzelner POST, der nie wiederholt wird | Mit `deploys railway latest <service>` prüfen, bevor du es erneut versuchst. |
| Eine Meldung von Railway bei HTTP 200 | Ein GraphQL-Fehler (`errors` in der Antwort) | Die erste Meldung wird angezeigt; sie nennt die Ursache. |
| `lastSha` ist leer | Er wird nur gezeigt, solange das neueste Deployment live ist | Warten, bis das Deployment live ist. |
| `deploys railway doctor` zeigt `expiresAt` und `rateLimit` als `null` | Beides wird als `null` gemeldet | Nichts. An einem echten Konto nicht geprüft; die GraphQL-Feldnamen folgen Railways öffentlichem Schema und sind mit Fixtures getestet. |

## Wieder einschalten

Klicke an derselben Stelle auf **Enable**. Hast du im Terminal abgeschaltet: `deploys railway autodeploy-on <service>`. Das legt nur Trigger wieder an, die Deploy Center selbst entfernt hat; einen in Railway abgeschalteten schaltest du dort wieder ein.

Redeploys und Rollbacks sind gewöhnliche Railway-Deployments; vorwärts geht es mit einem neuen Redeploy. Widerrufe den Token unter railway.com/account/tokens und lösche den Schlüsselbund-Eintrag `deploy-center-railway`.

## Fragen

### Wird das Repository getrennt?

Nein. Der Dienst bleibt mit dem GitHub-Repository verbunden.

### Warum ist der Autodeploy aus, ohne dass ich etwas getan habe?

Laut Railway kann er aus sein, weil GitHub-Berechtigungen fehlten oder ein Projektmitglied ihn abgeschaltet hat.

### Gibt es einen Mittelweg?

Ja. Wait for CI wartet, bis die GitHub-Workflows des Commits fertig sind, und Watch Paths lassen unbeteiligte Änderungen aus.

### Kann Deploy Center Railways Push-Deploys abschalten?

Ja. `deploys railway autodeploy-off` löscht den Deployment-Trigger des Services und merkt ihn sich, `deploys railway autodeploy-on` legt ihn wieder an.

### Nimmt ein Redeploy einen neuen Commit?

Ja, bei einem Service aus einem Repository: Der neueste Commit seines Branches wird gebaut. Ohne Repository ist es Railways Redeploy derselben Quelle.

### Wurde das an einem echten Railway-Konto getestet?

An einem echten Konto nicht geprüft. Die GraphQL-Feldnamen folgen Railways öffentlichem Schema und sind mit Fixtures getestet.
