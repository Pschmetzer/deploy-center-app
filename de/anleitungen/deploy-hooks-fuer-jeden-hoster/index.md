<!-- https://deploycenter.app/de/anleitungen/deploy-hooks-fuer-jeden-hoster/ · 2026-12-30 · made by scripts/build-docs.py -->

# Deploy-Hooks: jeden Anbieter mit einer URL deployen

Ein Deploy-Hook ist eine geheime URL deines Anbieters: Eine Anfrage darauf startet einen Build eines Branches, den du gewählt hast. Leg ihn in den Einstellungen des Anbieters an, rufe ihn mit `curl` auf, wenn du deployen willst, und schalte den Build bei jedem Push ab. Dann baut nur noch der Hook.

| Anbieter | Wo der Hook liegt | Builds bei Push stoppen |
| --- | --- | --- |
| Vercel | Project → Settings → Git → **Deploy Hooks** | Braucht die Git-Verbindung, siehe [unten](#vercel) |
| Netlify | Project configuration → Developer settings → Continuous deployment → **Build hooks** | Ein `ignore`-Befehl oder **Stop builds** (das stoppt auch die Hooks) |
| Cloudflare Pages | Workers & Pages → Projekt → Settings → Builds → **Deploy hooks** | Settings → Builds → **Branch control** |
| Coolify | Die Ressource → **Webhooks** (braucht einen API-Token) | **Auto Deploy** in den Einstellungen der Ressource aus |
| DigitalOcean App Platform | Kein anonymer Hook: der API-Endpunkt für neue Deployments dient als solcher | Die Komponente → Source → **Autodeploy** abwählen |
| GitHub Actions | Ein Workflow mit `on: workflow_dispatch` und sein Dispatches-Endpunkt | Den `push`-Trigger aus dem Workflow entfernen |

## Einen Hook aufrufen

Die meisten Hooks nehmen ein leeres POST an. Halte die URL in einer Variable oder in einem Secret-Speicher, nie im Repository:

```
curl -fsS -X POST "$DEPLOY_HOOK_URL"
```

Eine 2xx-Antwort heißt, dass der Build **gestartet** wurde, mehr nicht. Er kann beim Anbieter trotzdem scheitern, also prüfe ihn dort. Wiederhole bei einem Timeout nicht blind: Die erste Anfrage hat vielleicht schon einen Build gestartet, und die Wiederholung startet einen zweiten.

Manche Endpunkte brauchen einen Token im Header. Der Deploy-Webhook von Coolify nimmt ein GET mit API-Token an (der eingebaute Coolify-Anbieter von `deploys` schickt an denselben Endpunkt ein POST). Der Endpunkt für neue Deployments bei DigitalOcean ist ein POST mit Token und kleinem Body:

```
curl -fsS -H "Authorization: Bearer $COOLIFY_TOKEN" \
  "https://coolify.example.com/api/v1/deploy?uuid=$UUID&force=false"

curl -fsS -X POST -H "Authorization: Bearer $DO_TOKEN" -H "Content-Type: application/json" \
  -d '{"force_build":true}' "https://api.digitalocean.com/v2/apps/$APP_ID/deployments"
```

## Deploy-Hooks bei Vercel

Öffne im Projekt **Settings → Git → Deploy Hooks**, gib dem Hook einen Namen und einen Branch und kopiere die URL. Ein POST darauf baut den neuesten Commit dieses Branches. Vercel hält [Deploy-Hooks](https://deploycenter.app/de/docs/glossary/#deploy-hook-plattform) bei der Git-Verbindung. Wenn du also [Git trennst](https://deploycenter.app/de/anleitungen/vercel-auto-deploy-abschalten/), um Builds bei Push zu stoppen, verschwinden die Hooks mit. Ohne Git deployst du das gemerkte Repository stattdessen über die Vercel-API; genau das macht `deploys vercel deploy`.

## Die URL geheim halten

- Wer die URL hat, kann Builds starten, und Builds kosten Minuten. Behandle sie wie ein Passwort.
- Lies sie von der Standardeingabe oder aus einer Umgebungsvariable, damit sie weder in deiner Shell-History noch in `ps` auftaucht.
- Speichere sie in CI als Secret. Committe sie nie, auch nicht in ein privates Repository.
- Wird sie bekannt, lösche oder erneuere sie beim Anbieter. Sie aus deinen eigenen Werkzeugen zu entfernen, schaltet sie nicht ab.

## Deploy-Hooks in Deploy Center

[Deploy Center](https://deploycenter.app/de/) macht aus jeder solchen URL ein Projekt, das du von Hand deployst, neben Vercel und Render. Du schaltest das bewusst ein:

```
deploys providers enable hook
pbpaste | deploys hook add blog - --repo me/blog --site https://blog.example.com
deploys changed          # Commits auf dem Branch seit dem letzten Auslösen
deploys hook deploy blog # eine Anfrage, nie wiederholt
```

Die URL landet im Schlüsselbund von macOS (unter Linux in einer Datei mit `0600`) und wird in jeder Ausgabe maskiert. Header-Werte können eine Umgebungsvariable nennen, etwa `'Authorization: Bearer $COOLIFY_TOKEN'`, so steht kein Token in einer Datei. Ein Hook hat keine Status-API, deshalb zeigt Deploy Center „triggered“ (ausgelöst) und nicht das Build-Ergebnis. Alle Optionen und weitere Beispiele: [die Doku zu Deploy-Hooks](https://deploycenter.app/de/docs/deploy-hooks/).

## Fragen

### Was ist ein Deploy-Hook?

Eine geheime URL deines Anbieters. Eine Anfrage darauf, meist ein POST, startet einen Build eines Branches, den du beim Anlegen gewählt hast. Du brauchst weder Login noch CLI, nur die URL.

### Funktionieren Deploy-Hooks bei Vercel ohne Git-Verbindung?

Nein. Vercel hält Deploy-Hooks in den Git-Einstellungen des Projekts und baut aus dem verbundenen Repository. Wenn du Git trennst, verschwinden sie auch.

### Sagt mir ein Deploy-Hook, ob der Build geklappt hat?

Nein. Eine 2xx-Antwort heißt nur, dass der Build gestartet wurde. Ob er durchlief, siehst du beim Anbieter.

### Ist die Hook-URL geheim?

Ja. Wer die URL hat, kann Builds starten. Halte sie aus dem Repository und der Shell-History heraus, und lösche oder erneuere sie beim Anbieter, wenn sie bekannt wird.
