<!-- https://deploycenter.app/de/blog/auto-deploy-bei-render-und-netlify-abschalten/ · 2026-12-30 · made by scripts/build-docs.py -->

# Auto-Deploy bei Render und Netlify abschalten: was sich ändert

Bei abgeschaltetem Auto-Deploy startet ein Push auf den Deploy-Branch keinen Build mehr beim Anbieter. Der Code liegt auf GitHub, Production bleibt auf dem letzten Build, und du deployst, wenn du es entscheidest. Die Einstellung gilt pro Service, prüfe also jeden.

## Was aufhört und was bleibt

Ein Push erreicht weiter GitHub, CI läuft weiter, Pull Requests werden weiter gemergt. Es hört auf, dass der Anbieter Production von selbst baut. Das ist der Sinn: Zehn gemergte Pull Requests werden zu einem Build, wenn du deployst, nicht zu zehn.

Der Klickweg unterscheidet sich je Anbieter. Die Anleitungen haben ihn: [Auto-Deploy bei Render abschalten](https://deploycenter.app/de/anleitungen/render-auto-deploy-abschalten/), [Netlify-Builds bei jedem Push stoppen](https://deploycenter.app/de/anleitungen/netlify-builds-stoppen/). Deploy Center schaltet Auto-Deploy bei Vercel und Render mit einem Klick ab; bei Netlify und anderen Anbietern ist es optional.

## Danach deployen

```
deploys changed
deploys render deploy my-service
deploys deploy-changed --yes
```

`changed` listet, was gemergt und nicht live ist. `render deploy` startet einen Render-Service; `deploy-changed --yes` startet alles mit Änderungen, ohne `--yes` zeigt es nur die Liste. Hänge `--no-cache` an einen Render-Deploy, wenn du einen Build ohne den Cache des Anbieters brauchst.

## Sieh, welche Services manuell sind

```
deploys list --platform render --manual
deploys list --platform render --auto
```

`--manual` zeigt Services, bei denen ein Push nicht baut; `--auto` die, die noch von selbst bauen. Führe den zweiten nach einer Änderung beim Anbieter aus, denn ein später angelegter Service startet mit Auto-Deploy an.

## Render hat keine Abrechnungs-API

Render zeigt Pipeline-Minuten, keine Dollar, solange du keinen Preis angibst: Setze `DEPLOYS_RENDER_USD_PER_MIN`, dann bewerten `simulate` und `ledger` sie. Ohne bleiben die Dollar unbekannt, statt geraten zu werden.

## Fragen

### Stoppt abgeschaltetes Auto-Deploy auch Previews?

Es geht um den Deploy-Branch. Previews sind eine eigene Einstellung bei jedem Anbieter. Siehe die Anleitung für Bots und Previews.

### Kann Auto-Deploy von selbst zurückkommen?

Ein neuer Service startet mit Auto-Deploy an, und ein Mensch kann es im Dashboard einschalten. Der Guard schaltet es wieder ab, wenn es zurückkehrt.

### Brauche ich Deploy Center zum Deployen danach?

Nein. Das Dashboard geht auch. Deploy Center bündelt die offenen Änderungen und zeigt, was wartet.
