<!-- https://deploycenter.app/de/anleitungen/render-auto-deploy-abschalten/ · 2026-12-30 · made by scripts/build-docs.py -->

# Auto-Deploy bei Render abschalten

Öffne im Render-Dashboard den Service, geh zu **Settings → Build & Deploy** und stelle **Auto-Deploy** auf **Off**. Bei Blueprints schreibst du `autoDeployTrigger: off` zu jedem Service in `render.yaml`, und über die API schickst du `PATCH /v1/services/{id}` mit `{"autoDeployTrigger":"off"}`.

Der Service bleibt in jedem Fall mit seinem Repo verbunden. Pushes starten einfach keine Deploys mehr, und du deployst mit einem Klick oder einem Aufruf.

(picture: Mit Auto-Deploy baut jeder Push. Ohne warten die Pushes, und ein Deploy nimmt alle mit.)

## 1. Im Dashboard

1. Öffne den Service auf dashboard.render.com.
2. Geh zu **Settings**, Abschnitt **Build & Deploy**.
3. Stelle **Auto-Deploy** auf **Off**. Die anderen Möglichkeiten sind **On Commit** und **After CI Checks Pass**.
4. Deploye von Hand mit **Manual Deploy → Deploy latest commit**.

## 2. In render.yaml (Blueprints)

Kommen deine Services aus einem [Blueprint](https://deploycenter.app/de/docs/glossary/#blueprint) mit Auto-Sync, setze es in der Datei. Sonst kann der nächste Sync Auto-Deploy wieder einschalten.

```
services:
  - type: web
    name: api
    runtime: node
    buildCommand: npm ci && npm run build
    startCommand: npm start
    autoDeployTrigger: off   # commit | checksPass | off
```

## 3. Mit der Render-API

Leg unter **Account Settings → API Keys** einen API-Schlüssel an. Liste deine Services und ihre aktuelle Einstellung:

```
curl -s "https://api.render.com/v1/services?limit=100" \
  -H "Authorization: Bearer $RENDER_API_KEY" \
  | jq -r '.[].service | [.id, .name, (.autoDeployTrigger // .autoDeploy)] | @tsv'
```

Das liefert höchstens 100 Services. Bei mehr gib den `cursor` des letzten Eintrags als `&cursor=…` mit, um die nächste Seite zu holen, sonst fehlen Services in der Liste.

Für einen Service abschalten:

```
curl -s -X PATCH "https://api.render.com/v1/services/$SERVICE_ID" \
  -H "Authorization: Bearer $RENDER_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"autoDeployTrigger":"off"}'
```

Ältere Antworten tragen stattdessen `autoDeploy: "yes" | "no"`; die jq-Zeile oben gibt aus, was da ist. Den neuesten Commit von Hand deployen:

```
curl -s -X POST "https://api.render.com/v1/services/$SERVICE_ID/deploys" \
  -H "Authorization: Bearer $RENDER_API_KEY" \
  -H "Content-Type: application/json" -d '{}'
```

## 4. Alle Services auf einmal: Deploy Center

[Deploy Center](https://deploycenter.app/de/) bewahrt den API-Schlüssel im macOS-Schlüsselbund auf, schaltet Auto-Deploy für jeden Service mit einem Klick ab und listet die Commits und PRs, um die jeder Service zurückliegt.

```
deploys render set-key                 # den API-Schlüssel im Schlüsselbund speichern (liest stdin)
deploys render autodeploy-off --all
deploys changed
deploys deploy-changed --yes
```

## Weniger als ganz aus

- **After CI Checks Pass** (`checksPass`): deployt nur, wenn die GitHub-Checks grün sind, gescheiterte Pushes bauen also nicht.
- **Build Filters** unter Build & Deploy: eingeschlossene und ignorierte Pfade, damit eine Änderung an der README nicht deployt.
- **Einen einzelnen Commit überspringen** mit `[skip render]` oder `[render skip]` in der Commit-Nachricht.

**Was du dafür aufgibst.** Mit Auto-Deploy aus ist ein gemergter Fix erst live, wenn ihn jemand deployt. Pull-Request-Vorschauen sind eine eigene Einstellung und bleiben davon unberührt. [Deploy-Hooks](https://deploycenter.app/de/docs/glossary/#deploy-hook-plattform) funktionieren weiter.

## Wieder einschalten

Stelle **Auto-Deploy** wieder auf **On Commit**, schicke `{"autoDeployTrigger":"commit"}`, oder ändere `render.yaml`. Mit Deploy Center: `deploys render autodeploy-on <service>`.

Ein Beispiel: 3 Projekte × 30 Pushes am Tag sind 90 Builds am Tag, rund 1.980 in einem Monat mit 22 Arbeitstagen. Ein Deploy pro Projekt und Tag macht daraus 66. Rechnet dein Tarif Builds ab, nimm das mal deinen eigenen Preis pro Build: [der Rechner mit diesen Zahlen](https://deploycenter.app/de/vercel-build-kosten-rechner/?p=3&u=30&d=1&w=22).

**Lieber per Skript?** Der [Abschalt-Skript-Generator](https://deploycenter.app/de/abschalt-skript-generator/) schreibt für deinen Anbieter eines, das Auto-Deploy abschaltet, und eines, das ihn wieder einschaltet.

## Fragen

### Trennt das Abschalten von Auto-Deploy das Repo?

Nein. Der Service behält Repo und Branch; nur Pushes starten keine Deploys mehr. Manuelle Deploys bauen weiter den neuesten Commit.

### Warum hat sich Auto-Deploy von selbst wieder eingeschaltet?

Meist durch einen Blueprint-Sync. Schreib `autoDeployTrigger: off` zu jedem Service in render.yaml.

### Kann ich einen bestimmten Commit deployen?

Ja. Wähle im Dashboard **Manual Deploy → Deploy a specific commit**, oder gib `commitId` im Body des Deploy-Aufrufs der API mit.

### Sind Vorschau-Umgebungen betroffen?

Nein. Pull-Request-Vorschauen und Preview Environments haben ihre eigene Einstellung.
