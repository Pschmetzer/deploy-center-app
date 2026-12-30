<!-- https://deploycenter.app/de/anleitungen/umgebungsvariablen-im-terminal-aendern/ · 2026-12-30 · made by scripts/build-docs.py -->

# Umgebungsvariablen der Produktion im Terminal ändern

Eine falsche Variable bricht den nächsten Build, und bei jedem Anbieter sieht das Dashboard anders aus. `deploys env` ändert Variablen im Terminal, fragt vorher, zeigt nie einen Wert und startet keinen Deploy.

Eine Änderung gilt ab dem **nächsten** Deploy. Was live ist, behält den alten Wert, bis du deployst.

## 1. Vor dem Ändern hinsehen

```
deploys env example-web list                    # Namen und wo sie gelten, nie ein Wert
deploys env example-web diff                    # Namen in Produktion, aber nicht in Preview
deploys env example-web diff .env.production    # Namen aus deiner Datei, die dem Anbieter fehlen
```

`list` und `diff` mit einer Datei gehen bei Vercel, Render, Netlify, Coolify und DigitalOcean. `diff` ohne Datei, Produktion gegen Preview, geht nur bei Vercel.

## 2. Eine Variable setzen oder entfernen

```
deploys env example-web set API_URL             # fragt nach dem Wert, verdeckt
printf %s "$VALUE" | deploys env example-web set API_URL --target preview --yes
deploys env example-web rm OLD_FLAG
```

Der Wert kommt von stdin oder aus einer verdeckten Eingabe, nie aus der Befehlszeile, und landet so nicht in der Shell-History. `set` ohne `--target` meint die Produktion. Einen entfernten Wert kann niemand zurücklesen: Sichere ihn vorher, wenn du ihn noch brauchen könntest.

So ändern lassen sich Vercel, Render, Netlify und Coolify. DigitalOcean startet ein Deployment, sobald eine Variable über die API geändert wird, deshalb lehnt `deploys env` ab, und du änderst sie im Dashboard.

## 3. Eine ganze .env-Datei (holen: Vercel und Render, schicken: Vercel)

```
deploys env pull example-web --target preview   # Vercel: schreibt .env.example-web.preview
deploys env push example-web .env.example-web.preview --target preview          # zeigt den Plan, ändert nichts
deploys env push example-web .env.example-web.preview --target preview --yes
```

Render hat eine Umgebung je Service, hole dort also mit `--target production`: `deploys env pull my-service --target production`. Eine Datei schicken geht nur bei Vercel.

Push schickt nur Werte, die abweichen, und liest sie danach zur Kontrolle zurück. Ein leerer Wert in der Datei löscht keinen Wert beim Anbieter, außer du gibst `--allow-empty` an. Für einen Rückweg gib `--backup alt.env` an: Die Werte, die ersetzt werden, stehen dann vorher in dieser Datei (nur für dich lesbar); schickst du sie, ist der alte Stand wieder da. Sensible Variablen gibt der Anbieter nicht zurück, für sie gibt es keine Sicherung.

`deploys env example-web diff .env.example --target preview` nennt, was dieser Umgebung fehlt.

Die geholte Datei enthält Geheimnisse. Committe sie nicht; der Befehl warnt, wenn git es täte.

## Fragen

### Deployt das Ändern einer Variable etwas?

Nein. Sie gilt ab dem nächsten Deploy, den du selbst startest.

### Wo wird die Änderung festgehalten?

Die Namen der Variablen stehen im Deploy-Journal, nie die Werte.

### Wie nehme ich es zurück?

Setz den alten Wert wieder. Deploy Center behält keine Kopie der Werte, also sichere selbst, was sich nicht neu erzeugen lässt.
