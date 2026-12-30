<!-- https://deploycenter.app/de/vergleich/push-builds-stoppen-vergleich/ · 2026-12-30 · made by scripts/build-docs.py -->

# Push-Builds stoppen: Vercel, Netlify, Render, Cloudflare im Vergleich

Jeder Anbieter hat einen Schalter, und sie unterscheiden sich darin, was sie stoppen. Vercel kann Git trennen oder per Regel überspringen, Netlify hat Stop builds oder einen `ignore`-Befehl, Render hat Auto-Deploy Off, und Cloudflare Pages hat zwei Schalter, einen für Production und einen für Previews.

## Die Schalter nebeneinander

| Anbieter | Der Schalter | Was er stoppt | Worauf du achtest |
| --- | --- | --- | --- |
| Vercel | Git trennen, `git.deploymentEnabled: false` in `vercel.json` oder ein Ignored Build Step | Trennen stoppt jeden Git-Build; die anderen beiden lassen das Repository verbunden und überspringen per Regel | Ein Ignored Build Step legt trotzdem ein Deployment an, das dann abgebrochen wird |
| Netlify | Stop builds oder ein `ignore`-Befehl in `netlify.toml` | Stop builds stoppt jeden Build, auch Build Hooks; `ignore` kann Build Hooks durchlassen | Deploy-Previews für Pull Requests stoppen mit |
| Render | Auto-Deploy auf Off (Dashboard, `autoDeployTrigger: off` in `render.yaml` oder die API) | Pushes starten keine Deploys mehr; das Repository bleibt verbunden | Ein Blueprint-Sync kann es wieder einschalten; Pull-Request-Previews sind eine eigene Einstellung |
| Cloudflare Pages | Production deployments und Preview deployments auf aus | Keine Push-Builds, Previews eingeschlossen | Ob ein von Hand angelegtes Deployment baut, solange beide aus sind, ist nicht dokumentiert; teste es einmal |

## So wählst du

- **Du willst Production nach deinem Zeitplan und Previews behalten:** Renders Auto-Deploy Off oder ein Vercel-Ignored-Build-Step, der `VERCEL_ENV` prüft, lassen Previews in Ruhe. Netlifys `ignore` mit `CONTEXT` kann dasselbe.
- **Du willst nie, dass ein Push baut:** Vercels Git-Trennung, Netlifys Stop builds und Cloudflares zwei Schalter tun das, und du deployst per CLI oder Hook.
- **Du nutzt mehrere Anbieter:** Eine Regel pro Anbieter ist Pflegeaufwand. Deploy Center setzt den Schalter bei jedem Anbieter von einem Ort aus und deployt dann, was sich geändert hat: `deploys vercel autodeploy-off --all`, `deploys render autodeploy-off --all`, `deploys netlify autodeploy-off <site>`, `deploys cloudflare off <project>`.

## Was Deploy Center abdeckt

Vercel und Render sind standardmäßig an; Netlify, Cloudflare Pages, AWS Amplify, DigitalOcean App Platform, Coolify und jeder Deploy-Hook sind optional (`deploys providers enable <host>`). Die Anleitung jedes Anbieters hat die Schritte und das Rückgängigmachen: [Vercel](https://deploycenter.app/de/anleitungen/vercel-auto-deploy-abschalten/), [Netlify](https://deploycenter.app/de/anleitungen/netlify-builds-stoppen/), [Render](https://deploycenter.app/de/anleitungen/render-auto-deploy-abschalten/), [Cloudflare Pages](https://deploycenter.app/de/anleitungen/cloudflare-pages-builds-stoppen/).

**Diese Seite vergleicht Schalter, keine Preise.** Tarife und Limits ändern sich; was ein Build dich kostet, siehst du auf den Preis- und Nutzungsseiten deines Anbieters.

## Fragen

### Welcher Anbieter hat den einfachsten Schalter?

Render: eine Einstellung, Auto-Deploy Off, je Dienst. Vercel bietet drei Wege und Netlify zwei, das gibt mehr Kontrolle und mehr Auswahl.

### Stoppen auch Previews?

Bei Netlify und Cloudflare Pages ja, außer du behältst sie mit einer Regel oder lässt den Preview-Schalter an. Bei Render sind Pull-Request-Previews eine eigene Einstellung. Bei Vercel entscheidet der Ignored Build Step je Branch.

### Kann ich jeden Schalter rückgängig machen?

Ja. Jede Anleitung hat einen Abschnitt zum Rückgängigmachen, und Deploy Center merkt sich bei Cloudflare Pages die vorigen Werte.

### Reicht ein Schalter für Production?

Für Push-Builds ja. Ein Blueprint-Sync bei Render oder ein anderes Werkzeug kann trotzdem Deploys starten; `deploys triggers` zeigt Builds, die niemand von hier gestartet hat.
