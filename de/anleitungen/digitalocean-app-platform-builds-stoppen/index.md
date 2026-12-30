<!-- https://deploycenter.app/de/anleitungen/digitalocean-app-platform-builds-stoppen/ · 2026-12-30 · made by scripts/build-docs.py -->

# DigitalOcean App Platform nicht mehr bei jedem Push deployen

Jede Komponente, die aus einem Repo gebaut wird, hat einen Schalter **Autodeploy**. Im App-Spec heißt er `deploy_on_push`. Setze ihn in jeder Komponente auf `false` und speichere den Spec. Dann baut ein Push nichts mehr, und du deployst, wenn du es entscheidest.

App Platform baut und deployt eine Komponente bei jedem Push auf den Branch, den sie beobachtet. Jeder Build verbraucht Build-Minuten, und jeder Deploy startet die App neu.

(picture: Mit Auto-Deploy baut jeder Push. Ohne warten die Pushes, und ein Deploy nimmt alle mit.)

## 1. Im App-Spec

Im [App-Spec](https://docs.digitalocean.com/products/app-platform/reference/app-spec/) trägt jeder Service, jede Static Site, jeder Worker, Job und jede Function mit einer `github`-, `gitlab`- oder `bitbucket`-Quelle den Wert `deploy_on_push`:

```
services:
  - name: web
    github:
      repo: my-org/my-repo
      branch: main
      deploy_on_push: false
```

Bei einem Image aus der Container-Registry von DigitalOcean heißt der Wert `image.deploy_on_push.enabled`. Derselbe Schalter ist im Control Panel die Einstellung **Autodeploy** der Komponente.

**Was du beachten musst.** Die API kann keinen einzelnen Schalter ändern: `PUT /v2/apps/{id}` erwartet den ganzen Spec. Lies den Spec zuerst und schick ihn zurück, nur mit geänderten Schaltern, oder bearbeite ihn im Control Panel. So überschreibst du nichts anderes.

## 2. Von Hand deployen

Lege im Control Panel ein Deployment an, oder nimm `POST /v2/apps/{id}/deployments` mit `force_build: false`. App Platform nimmt den neuesten Commit vom Branch jeder Komponente und nutzt wenn möglich einen Build aus dem Cache.

## DigitalOcean in Deploy Center

[Deploy Center](https://deploycenter.app/de/) unterstützt App Platform als Anbieter, den du selbst einschaltest: erst `deploys providers enable digitalocean`, dann `pbpaste | deploys digitalocean set-key` mit einem Token, das Apps lesen und ändern darf. `deploys digitalocean autodeploy-off <app>` liest den Spec, setzt `deploy_on_push` in jeder Komponente auf `false`, speichert den alten Spec in deinem Konfigurationsordner, schickt den Spec zurück und prüft die Antwort. Mehr dazu in der [Doku zum Anbieter DigitalOcean](https://deploycenter.app/de/docs/digitalocean/).

Ein Beispiel: 3 Projekte × 30 Pushes am Tag sind 90 Builds am Tag, rund 1.980 in einem Monat mit 22 Arbeitstagen. Ein Deploy pro Projekt und Tag macht daraus 66. Rechnet dein Tarif Builds ab, nimm das mal deinen eigenen Preis pro Build: [der Rechner mit diesen Zahlen](https://deploycenter.app/de/vercel-build-kosten-rechner/?p=3&u=30&d=1&w=22).

**Lieber per Skript?** Der [Abschalt-Skript-Generator](https://deploycenter.app/de/abschalt-skript-generator/) schreibt für deinen Anbieter eines, das Auto-Deploy abschaltet, und eines, das ihn wieder einschaltet.

## Fragen

### Womit schalte ich Autodeploy bei DigitalOcean App Platform ab?

Mit `deploy_on_push` auf `false` in der Quelle der Komponente im App-Spec oder mit dem Schalter Autodeploy der Komponente im Control Panel.

### Kann die API nur eine Komponente ändern?

Nein. `PUT /v2/apps/{id}` erwartet den ganzen Spec. Lies ihn zuerst und schick ihn zurück, nur mit geänderten Schaltern.

### Wie deploye ich von Hand?

Lege im Control Panel ein Deployment an, oder sende `POST /v2/apps/{id}/deployments` mit `force_build` auf `false`.

### Unterstützt Deploy Center DigitalOcean?

Ja, als Anbieter, den du selbst einschaltest. Es setzt `deploy_on_push` in jeder Komponente auf `false` und behält den vorherigen Spec.
