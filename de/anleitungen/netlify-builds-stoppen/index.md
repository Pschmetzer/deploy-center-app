<!-- https://deploycenter.app/de/anleitungen/netlify-builds-stoppen/ · 2026-12-30 · made by scripts/build-docs.py -->

# Netlify-Builds bei jedem Push stoppen

Netlify hat zwei Wege: **Stop builds** einschalten, das jeden Build stoppt, Build-Hooks eingeschlossen, oder einen `ignore`-Befehl in `netlify.toml`, der jeden Build überspringt, den kein Build-Hook gestartet hat. Stop builds ist am einfachsten, wenn du von deinem Rechner deployst; mit dem ignore-Befehl baut Netlify weiter, aber nur, wenn du den Hook aufrufst.

| Was | Stop builds | `ignore` + Build-Hook |
| --- | --- | --- |
| Git-Pushes | Kein Build | Vom ignore-Befehl abgebrochen |
| Build-Hook | Kein Build | Baut |
| Wie du deployst | `netlify deploy --prod` von deinem Rechner oder aus CI | Ein POST an die Hook-URL; Netlify baut |
| Wo es steht | Project configuration (oder API) | `netlify.toml` im Repo |

(picture: Mit Auto-Deploy baut jeder Push. Ohne warten die Pushes, und ein Deploy nimmt alle mit.)

## 1. Stop builds

1. Öffne die Site, dann **Project configuration → Developer settings → Continuous deployment → Build settings**.
2. Wähle **Configure**, stell **Build status** auf **Stopped builds** und speichere.
3. Bau lokal oder in CI und lade das Ergebnis hoch:

```
netlify build
netlify deploy --prod
```

Derselbe Schalter ist das Feld `stop_builds` in den Build-Einstellungen der Site in der Netlify-API:

```
curl -s -X PATCH "https://api.netlify.com/api/v1/sites/$SITE_ID" \
  -H "Authorization: Bearer $NETLIFY_AUTH_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"build_settings":{"stop_builds":true}}'
```

**Was du dafür aufgibst.** Netlify baut gar nichts mehr, auch nicht aus einem Build-Hook, also hören auch Deploy-Previews auf. Du baust auf deinem eigenen Rechner oder in CI.

## 2. Ein ignore-Befehl, der nur Build-Hooks durchlässt

Netlify führt den `ignore`-Befehl vor jedem Build aus: **Exit 0 bricht ab**, **Exit 1 baut**. Für Builds, die ein Build-Hook gestartet hat, setzt Netlify `INCOMING_HOOK_TITLE` (und `INCOMING_HOOK_URL`, `INCOMING_HOOK_BODY`); bei Pushes ist es leer. Das hier überspringt also alles außer Hook-Builds:

```
# netlify.toml
[build]
  ignore = 'test -z "$INCOMING_HOOK_TITLE"'
```

`test -z` endet mit 0, wenn die Variable leer ist (ein Push: überspringen), und mit 1, wenn sie gesetzt ist (ein Hook: bauen). Die einfachen Anführungszeichen machen daraus einen wörtlichen TOML-String, so kommen die doppelten unverändert in der Shell an.

1. Leg einen Hook an: **Project configuration → Developer settings → Continuous deployment → Build hooks → Add build hook**. Wähle den Branch, der gebaut werden soll.
2. Committe die `netlify.toml` oben. Dieser Push ist der letzte, der von selbst baut.
3. Deploye, wann du willst:

```
curl -s -X POST -d '{}' "https://api.netlify.com/build_hooks/$HOOK_ID"
```

**Was du dafür aufgibst.** Jeder Push erscheint weiter als abgebrochener Deploy. Ein Deploy über **Trigger deploy** in der Netlify-Oberfläche hat keinen Hook-Titel, diese Regel bricht ihn also auch ab; nimm den Hook. Deploy-Previews für Pull Requests werden ebenfalls übersprungen. Die Hook-URL ist ein Geheimnis: wer sie kennt, kann einen Build starten.

## Nur einige Branches

Um Deploy-Previews zu behalten und nur Produktions-Builds durch Pushes zu stoppen, prüfe den Kontext, den Netlify in `CONTEXT` setzt:

```
[build]
  ignore = '[ "$CONTEXT" = production ] && [ -z "$INCOMING_HOOK_TITLE" ]'
```

Nimm diese Regel in Netlifys Credit-Tarifen: Deploy-Previews und Branch-Deploys kosten dort 0 Credits, nur ein Produktions-Deploy kostet 15. Previews zu überspringen spart beim Bauen also nichts (Aufrufe einer Preview zählen als Web-Requests). In älteren Tarifen nach Build-Minuten kostet jeder Preview-Build Minuten, und Überspringen spart sie.

## Netlify in Deploy Center

[Deploy Center](https://deploycenter.app/de/) unterstützt Netlify als zuschaltbaren Anbieter, aufgebaut auf dem Build-Hook-Weg oben. Schalte ihn mit `deploys providers enable netlify` ein, speichere ein Personal Access Token mit `deploys netlify set-key` und führe dann `deploys netlify autodeploy-off <site>` aus: Es legt einen Build-Hook namens `deploy-center` an und gibt die `ignore`-Zeile für `netlify.toml` aus. Deploy Center akzeptiert die Regel `ignore = "[ -z \"$INCOMING_HOOK_TITLE\" ]"`, die jeden Build überspringt, den kein Build-Hook gestartet hat, und die Nur-Produktions-Regel oben. Einrichtung, Grenzen und was es nicht kann: [die Doku zum Netlify-Provider](https://deploycenter.app/de/docs/netlify/).

Ein Beispiel: 3 Projekte × 30 Pushes am Tag sind 90 Builds am Tag, rund 1.980 in einem Monat mit 22 Arbeitstagen. Ein Deploy pro Projekt und Tag macht daraus 66. Rechnet dein Tarif Builds ab, nimm das mal deinen eigenen Preis pro Build: [der Rechner mit diesen Zahlen](https://deploycenter.app/de/vercel-build-kosten-rechner/?p=3&u=30&d=1&w=22).

**Lieber per Skript?** Der [Abschalt-Skript-Generator](https://deploycenter.app/de/abschalt-skript-generator/) schreibt für deinen Anbieter eines, das Auto-Deploy abschaltet, und eines, das ihn wieder einschaltet.

## Fragen

### Was ist der Unterschied zwischen Stop builds und dem ignore-Befehl?

Stop builds stoppt jeden Build, Build-Hooks eingeschlossen; du deployst, indem du einen Build mit der CLI hochlädst. Der ignore-Befehl bricht die Builds ab, die er ablehnt, so kannst du Builds aus Build-Hooks weiter durchlassen.

### Welcher Exit-Code überspringt einen Netlify-Build?

Exit-Code 0 bricht den Build ab. Exit-Code 1 lässt ihn laufen.

### Woran erkenne ich, dass ein Build aus einem Build-Hook kam?

Netlify setzt `INCOMING_HOOK_TITLE`, `INCOMING_HOOK_URL` und `INCOMING_HOOK_BODY` für Builds, die ein Build-Hook gestartet hat. Bei einem Push sind sie leer.

### Unterstützt Deploy Center Netlify?

Ja, als zuschaltbaren Anbieter: `deploys providers enable netlify`. Es nutzt einen Build-Hook und eine ignore-Regel in `netlify.toml`, so baut ein Push nichts und ein Deploy aus Deploy Center geht durch.
