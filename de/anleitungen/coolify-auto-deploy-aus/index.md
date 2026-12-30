<!-- https://deploycenter.app/de/anleitungen/coolify-auto-deploy-aus/ · 2026-12-30 · made by scripts/build-docs.py -->

# Auto Deploy in Coolify ausschalten und Build-Stürme stoppen

Öffne die Anwendung in Coolify und schalte in den Einstellungen **Auto Deploy** aus, oder setze `is_auto_deploy_enabled` über die API auf `false`. Coolify ignoriert dann Push-Webhooks für diese Anwendung, und du deployst, wann du es entscheidest.

Bei Vercel oder Netlify siehst du zu viele Builds auf der Rechnung. Bei Coolify siehst du sie auf deinem eigenen Server: Es baut auf der Maschine, auf der deine Apps laufen, solange du keinen separaten Build-Server einrichtest. Fünf schnelle Pushes sind fünf Builds hintereinander, und nur der letzte sollte je live bleiben.

(picture: Mit Auto-Deploy baut jeder Push. Ohne warten die Pushes, und ein Deploy nimmt alle mit.)

## 1. Auto Deploy ausschalten

Schalte in den Einstellungen der Anwendung **Auto Deploy** aus. Über die API heißt das Feld `is_auto_deploy_enabled` (der API-Zugriff muss unter Settings, Advanced eingeschaltet sein, und der Token braucht die Berechtigung `write`):

```
curl -s -X PATCH "$COOLIFY_URL/api/v1/applications/$APP_UUID" \
  -H "Authorization: Bearer $COOLIFY_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"is_auto_deploy_enabled": false}'
```

Vorschau-Deployments für Pull Requests sind eine eigene Einstellung. Schalte sie auch aus, wenn sie an sind.

## 2. Deployen, wann du willst

```
curl -s -X POST "$COOLIFY_URL/api/v1/deploy?uuid=$APP_UUID" \
  -H "Authorization: Bearer $COOLIFY_TOKEN"
```

Der Token braucht die Berechtigung `deploy`. Coolify baut den neuesten Commit des Branches.

**Was du dafür in Kauf nimmst.** Ein Push baut nichts mehr. Vergisst du das Deployen, läuft die alte Version weiter. Ein Token, der auf einige Projekte beschränkt ist, kann keine Anwendungen auflisten. Gib ihm den Geltungsbereich für das ganze Team.

## Coolify in Deploy Center

[Deploy Center](https://deploycenter.app/de/) unterstützt Coolify als Anbieter, den du zuschaltest: `deploys providers enable coolify`, `deploys coolify set-url https://coolify.example.com`, `pbpaste | deploys coolify set-key`. `deploys coolify autodeploy-off <app>` setzt das Feld, liest es zurück und behält den alten Wert, damit `autodeploy-on` ihn wiederherstellen kann. Für Rollbacks brauchst du Coolify v4.3 oder neuer. Details: [die Doku zum Coolify-Host](https://deploycenter.app/de/docs/coolify/).

**Lieber per Skript?** Der [Abschalt-Skript-Generator](https://deploycenter.app/de/abschalt-skript-generator/) schreibt für deinen Anbieter eines, das Auto-Deploy abschaltet, und eines, das ihn wieder einschaltet.

## Fragen

### Warum tun Builds bei Coolify mehr weh?

Sie laufen auf deinem eigenen Server, standardmäßig auf demselben, auf dem deine Apps laufen. Viele Pushes in kurzer Folge stauen viele Docker-Builds und bremsen jede App darauf.

### Welches Feld schaltet Auto Deploy aus?

is_auto_deploy_enabled an der Anwendung, mit PATCH /api/v1/applications/{uuid} auf false gesetzt, oder der Schalter Auto Deploy in den Einstellungen der Anwendung.

### Stoppen auch die Vorschau-Deployments?

Nein. Vorschau-Deployments für Pull Requests sind eine eigene Einstellung.

### Unterstützt Deploy Center Coolify?

Ja, als Anbieter, den du zuschaltest. Deploy Center setzt das Feld, liest es zurück und kann den vorherigen Wert wiederherstellen.
