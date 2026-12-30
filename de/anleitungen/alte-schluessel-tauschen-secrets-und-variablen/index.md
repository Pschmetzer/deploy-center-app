<!-- https://deploycenter.app/de/anleitungen/alte-schluessel-tauschen-secrets-und-variablen/ · 2026-12-30 · made by scripts/build-docs.py -->

# Alte Schlüssel tauschen: GitHub-Actions-Secrets und Anbieter-Variablen

`deploys actions-secrets` listet die GitHub-Actions-Secrets der Repos deiner Projekte, die sich seit einem Jahr nicht geändert haben, die ältesten zuerst. `deploys env-age` macht dasselbe für die Umgebungsvariablen bei den Anbietern (180 Tage). Beide lesen nur Namen und Daten: Kein Wert wird gelesen, gezeigt oder behalten, und nichts wird geändert.

## 1. Aufrufen

```
deploys actions-secrets                  # GitHub-Actions-Secrets, 365 Tage
deploys actions-secrets --days 180 --all
deploys env-age                          # die Variablen der Anbieter, 180 Tage
deploys env-age shop-web --all
```

Die Antworten sehen so aus (erfundene Repos, Projekte und Schlüssel; die Ausgabe ist englisch):

```
Actions secrets unchanged for 365 days or more: 3
  acme/shop
    NPM_TOKEN  812 days (2024-09-22)
    SENTRY_AUTH_TOKEN  431 days (2025-10-08)
    https://github.com/acme/shop/settings/secrets/actions
  acme/docs
    DEPLOY_KEY  377 days (2025-12-01)
    https://github.com/acme/docs/settings/secrets/actions
Names and dates only. Rotate the key where it was made, then set the secret again; nothing was changed here.
```

```
Environment variables (names only) unchanged for 180 days or more:
  shop-web (vercel): 2 of 14
    STRIPE_SECRET_KEY  540 days  production
    MAIL_API_KEY  233 days  production, preview
Rotate a key at its source, then set the new value on the host; nothing was changed here.
```

## 2. Woher die Daten kommen

- **Actions-Secrets**: GitHubs Liste der Repository-Secrets (`gh api repos/<repo>/actions/secrets`) nennt Namen und den Zeitpunkt, an dem jedes Secret zuletzt gesetzt wurde. Die Liste braucht Admin-Zugriff; ein Repo ohne wird als nicht lesbar genannt.
- **Anbieter-Variablen**: die Anbieter, die sagen, wann sich eine Variable geändert hat (Vercel). Variablen, die der Anbieter selbst setzt, bleiben draußen.

Ein Datum sagt nur, wann das Secret zuletzt gesetzt wurde. Setzt du denselben alten Schlüssel neu, sieht er neu aus. Tauschen heißt: ein neuer Schlüssel an seiner Quelle.

## 3. Einen Schlüssel tauschen

1. Erzeug einen neuen Schlüssel dort, wo der alte herkam (Zahlungsanbieter, Registry, Mail-Dienst).
2. Setz ihn als Secret oder Variable neu. Für ein Actions-Secret öffnet der Link unter jedem Repo die Seite, oder im Terminal: `gh secret set NPM_TOKEN --repo acme/shop`, das nach dem Wert fragt, ohne ihn in die Befehlszeile zu schreiben.
3. Deploye, prüf, dass es läuft, und widerruf dann den alten Schlüssel an seiner Quelle.

Eine Anbieter-Variable gilt ab dem nächsten Deploy, den du selbst startest. Welche Variablen sich zwischen Produktion und Vorschau unterscheiden, zeigt [Variablen von Produktion und Vorschau vergleichen](https://deploycenter.app/de/anleitungen/variablen-produktion-vorschau-vergleichen/).

## 4. In der Mac-App und für Agenten

Die Mac-App hat die Karten „GitHub-Actions-Secrets“ und „Schlüssel zum Erneuern“ unter Einstellungen → Repos & Sicherheitslücken; „Prüfen“ führt dieselbe Abfrage aus. Ein KI-Agent mit dem [MCP-Server](https://deploycenter.app/de/docs/integrations/mcp/) fragt mit `deploys_actions_secrets` und `deploys_env_age` und sieht nur Namen und Daten.

## Fragen

### Kann deploys meine Secret-Werte sehen?

Nein. GitHubs API gibt den Wert eines Secrets nie heraus, und von Anbieter-Variablen werden nur Namen und Daten behalten. Nichts zeigt, protokolliert oder schreibt einen Wert ins Journal.

### Ändert oder tauscht es etwas?

Nein. Es liest und listet. Tauschen ist deine Sache: ein neuer Schlüssel an der Quelle, neu gesetzt, dann der alte widerrufen.

### Warum ist ein Repo nicht lesbar?

Die Liste der Actions-Secrets braucht Admin-Zugriff auf das Repo.

### Warum sehe ich keine Anbieter-Variablen?

Nur Anbieter, die sagen, wann sich eine Variable geändert hat, lassen sich fragen; heute ist das Vercel.
