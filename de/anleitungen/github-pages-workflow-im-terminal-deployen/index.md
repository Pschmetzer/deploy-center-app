<!-- https://deploycenter.app/de/anleitungen/github-pages-workflow-im-terminal-deployen/ · 2026-12-30 · made by scripts/build-docs.py -->

# GitHub Pages im Terminal deployen

Deploy Center startet ein GitHub-Pages-Deploy, indem es den Workflow der Seite auf ihrem Branch auslöst. Der Workflow braucht `on: workflow_dispatch`. Rollback, Logs und das Abschalten des Push-Triggers werden abgelehnt. Der Provider wurde nicht an einem echten Konto geprüft.

## 1. Einschalten und Token speichern

Die Pages-Quelle des Repositorys muss "GitHub Actions" sein, und sein Workflow braucht `on: workflow_dispatch`. Nimm ein fein abgestuftes Token mit Actions lesen und schreiben, Pages lesen und Metadata lesen, oder ein klassisches Token mit `repo`.

```
deploys providers enable ghpages
pbpaste | deploys ghpages set-key
```

Das Token wird mit `GET /rate_limit` geprüft und nur im Schlüsselbund (`deploy-center-ghpages`) gespeichert, wenn GitHub es annimmt. Es geht über stdin an curl, nie als Argument. Gelesen werden `GITHUB_PAGES_TOKEN`, `GH_TOKEN` und `GITHUB_TOKEN` in dieser Reihenfolge.

## 2. Seiten benennen

Format: `owner/repo[:workflow.yml[@branch]]`. Der Workflow ist standardmäßig `pages.yml`, der Branch `main`.

```
export DEPLOYS_GHPAGES_SITES="example/docs:deploy.yml@main example/blog"
# oder gespeichert in ~/.config/deploys/ghpages.json:
deploys ghpages add example/docs deploy.yml main
deploys ghpages list
```

Mit `deploys ghpages remove example/docs` nimmst du eine Seite wieder heraus.

## 3. Push-Deploys selbst abschalten

Von hier aus geht das nicht: Die API von GitHub kann die Trigger eines Workflows nicht ändern. Entferne den `push`-Trigger selbst aus der Workflow-Datei. `deploys ghpages autodeploy-off` wird ohne Aufruf abgelehnt, und eine Seite zeigt `auto: false`, weil ihre Trigger nicht gelesen werden.

## 4. Von Hand deployen

Das löst den Workflow auf dem Branch der Seite aus.

```
deploys ghpages deploy example/docs --yes
```

Der neue Run wird mehrmals gesucht (`DEPLOYS_GHPAGES_POLLS`, Standard 6, im Abstand von 3 Sekunden). Die Deploy-ID ist die Run-ID. Ist der Run noch nicht gelistet, hat die Antwort keine ID und sagt das.

## 5. Run verfolgen oder abbrechen

Verfolge ihn oder brich einen Run ab, der in der Warteschlange steht oder läuft:

```
deploys ghpages status example/docs <run id>
deploys ghpages cancel example/docs <run id>
deploys ghpages latest example/docs
deploys ghpages doctor
```

`queued`, `waiting`, `requested` und `pending` gelten als wartend, `in_progress` als im Bau, `success` oder `neutral` als fertig, `cancelled` und `skipped` als abgebrochen, alles andere als fehlgeschlagen.

## Fehlerbilder

| Symptom | Ursache | Was tun |
| --- | --- | --- |
| `autodeploy-off` wird abgelehnt | Die API von GitHub kann Trigger eines Workflows nicht ändern | Den `push`-Trigger selbst aus der Workflow-Datei entfernen |
| `--sha`, `--preview` oder `--no-cache` wird abgelehnt | Ein Dispatch läuft auf einem Branch | Ohne die Option deployen; den Branch mit `deploys ghpages add` setzen |
| Rollback oder Logs werden abgelehnt | GitHub liefert Logs als Zip oder gar nicht | Einen älteren Run in GitHub erneut ausführen |
| Die Antwort hat keine Deploy-ID | Der Run war nach den Abfragen noch nicht gelistet | `deploys ghpages latest example/docs` ausführen oder `DEPLOYS_GHPAGES_POLLS` erhöhen |
| Eine Seite steht mit Warnung in der Liste | Ihre Pages-Einstellungen sind nicht lesbar | Nur eine Warnung, kein Fehler |

## Rückgängig

Ein Dispatch ist ein gewöhnlicher Workflow-Run. Für eine ältere Version führst du in GitHub (Actions) einen älteren erfolgreichen Run erneut aus. Um den Zugang von Deploy Center zu entfernen, führe `deploys ghpages remove` für jede Seite aus, lösche den Schlüsselbund-Eintrag `deploy-center-ghpages` und widerrufe das Token in GitHub.

## Fragen

### Geht das auch für Pages-Seiten ohne Workflow?

Nein. Die Pages-Quelle muss "GitHub Actions" sein, und der Workflow braucht `on: workflow_dispatch`.

### Wurde das an einem echten Konto getestet?

Nein. Laut Provider-Doku wurde es nicht an einem echten Konto geprüft.

### Kann es eine Pages-Seite zurückrollen?

Nein, Rollback wird abgelehnt. Führe in GitHub einen älteren erfolgreichen Run erneut aus.
