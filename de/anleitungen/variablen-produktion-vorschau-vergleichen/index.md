<!-- https://deploycenter.app/de/anleitungen/variablen-produktion-vorschau-vergleichen/ · 2026-12-30 · made by scripts/build-docs.py -->

# Variablen von Produktion und Vorschau vergleichen

Führe `deploys env-diff <projekt>` aus. Es listet die **Namen** der Variablen, die es in Produktion, aber nicht in der Vorschau gibt, und umgekehrt. Werte werden nie in die Ausgabe gelesen, das Ergebnis kannst du also gefahrlos in ein Ticket kopieren. Vor einem Deploy prüft `deploys env-check`, ob der wartende Code eine Variable liest, die Produktion nicht hat.

Ein Vorschau-Build, der mit „undefined“ oder einem fehlenden Schlüssel scheitert, liegt oft an einer Variablen, die jemand nur für Produktion angelegt hat. Sie im Dashboard zu finden heißt, zwei Listen nebeneinander zu öffnen. `deploys env-diff` vergleicht sie und gibt nur Namen aus.

## 1. Vergleichen

```
deploys env-diff beispiel-web
deploys env-diff beispiel-web --json
```

Beispielausgabe (erfundene Namen; die Ausgabe ist englisch):

```
Environment variable names of beispiel-web (values are never read here)
  production: 12, preview: 10, in both: 10
  Only in production (a preview build may miss them):
    - STRIPE_WEBHOOK_SECRET
    - SENTRY_AUTH_TOKEN
```

## 2. Je Variable entscheiden

Nicht jeder Unterschied ist ein Fehler. Ein Secret nur für Produktion, etwa für einen Live-Webhook, gehört nicht in die Vorschau. Eine Variable, die der Build braucht, etwa eine öffentliche API-URL, schon. Leg die zweite Sorte in den Einstellungen des Anbieters für die Vorschau an. Deploy Center liest Namen; es kopiert keine Werte zwischen Umgebungen.

## 3. In einer Prüfung verwenden

Der Befehl endet mit 1, wenn die Namen sich unterscheiden, und mit 0, wenn sie gleich sind; ein Skript kann also vor einem Deploy anhalten:

```
deploys env-diff beispiel-web --json >/dev/null || echo "Variablen von Produktion und Vorschau unterscheiden sich"
```

Mit `deploys env-diff warn on` nennen `deploys preview` und `deploys plan` (und die App beim Projekt) vor einem Deploy jedes Projekt, dessen Namen sich unterscheiden; nie ein Wert und nie ein Stopp.

## 4. Vor einem Deploy: was der wartende Code liest

`env-diff` vergleicht zwei Umgebungen. `deploys env-check` stellt eine andere Frage: Liest der Code, der gemergt, aber noch nicht live ist, eine Variable, die Produktion nicht hat? Es durchsucht die seit dem Live-Commit hinzugefügten Zeilen nach `process.env.X`, `import.meta.env.X`, `os.environ`, `os.getenv`, `Deno.env.get` und `ENV["X"]` und vergleicht diese Namen mit denen der Produktion.

```
deploys env-check beispiel-web && deploys deploy beispiel-web --yes
```

```
Read by the waiting code of beispiel-web, not set in production:
  PAYMENTS_API_URL  (src/lib/payments.ts)
Shared or build-time variables of the host may not be listed here.
```

Es gibt nur Namen und Dateinamen aus, nie eine Codezeile, überspringt Tests, Doku und Beispieldateien und lässt Variablen weg, die der Anbieter oder das Framework setzt (`NODE_ENV`, `VERCEL_*` …). Fehlt ein Name, endet es mit 1 und hält den Deploy wie oben an. Es liest GitHubs Vergleich von Live-Commit und Branch; GitLab-Repos sind nicht abgedeckt.

**Grenzen.** Nur Vercel bietet hier eine Trennung von Produktion und Vorschau. Bei anderen Anbietern sagt der Befehl, dass es nichts zu vergleichen gibt. Er vergleicht Namen und kann daher nicht erkennen, dass sich zwei Werte unterscheiden.

## Fragen

### Gibt es geheime Werte aus?

Nein. Gelesen werden nur die Namen und die Umgebungen, zu denen sie gehören; Werte verlassen die Provider-Funktion nie und werden weder ausgegeben noch geloggt noch ins Journal geschrieben.

### Mit welchen Anbietern geht es?

Mit Vercel. Ein Anbieter ohne Trennung von Produktion und Vorschau, oder ohne API dafür, sagt das und endet normal.

### Kann ich es aus Claude nutzen?

Ja. Der MCP-Server hat ein nur lesendes Werkzeug deploys_env_diff, das dieselben Namen liefert.

### Was bedeutet der Exit-Code?

0, wenn Produktion und Vorschau dieselben Namen haben, 1, wenn sie sich unterscheiden. Bei env-check: 1, wenn der wartende Code einen Namen liest, den Produktion nicht hat.
