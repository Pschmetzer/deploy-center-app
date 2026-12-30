<!-- https://deploycenter.app/de/anleitungen/dependabot-und-renovate-weniger-preview-builds/ · 2026-12-30 · made by scripts/build-docs.py -->

# Weniger Preview-Builds durch Dependabot und Renovate

Ein Anbieter mit Previews baut für jeden Pull-Request-Branch und jeden neuen Commit darauf. Weniger Update-Pull-Requests heißt weniger Builds: bündle die Updates und lass den Bot wöchentlich oder monatlich laufen.

## Dependabot

In `.github/dependabot.yml`:

```
version: 2
updates:
  - package-ecosystem: "npm"
    directory: "/"
    schedule:
      interval: "monthly"
    groups:
      minor-and-patch:
        patterns: ["*"]
        update-types: ["minor", "patch"]
```

Minor- und Patch-Updates kommen als ein Pull Request; Major-Updates bleiben einzeln. Sicherheitsupdates haben eigene Regeln und fallen nicht unter diese Gruppe.

## Renovate

In `renovate.json`:

```
{
  "packageRules": [
    {
      "matchPackageNames": ["/eslint/"],
      "groupName": "eslint",
      "schedule": ["* 0-3 * * 1"]
    }
  ]
}
```

Das bündelt die eslint-Pakete und plant sie für Montagfrüh. Renovate kann Updates, die deine Tests bestehen, mit `"automerge": true` auch mergen; siehe [Noise Reduction](https://docs.renovatebot.com/noise-reduction/).

## Und der Build-Schritt

Soll der Anbieter Bot-Branches gar nicht bauen, hilft die [Anleitung zu Vercel-Previews für Bots](https://deploycenter.app/de/anleitungen/vercel-bei-jedem-push-nicht-bauen/#bot-branches).

**Nachteile.** Ein gebündelter Pull Request ist schwerer einzugrenzen, wenn er etwas bricht. Ein monatlicher Lauf bringt Updates später.

## Rückgängig machen

Entferne den Block `groups` oder die Paketregel und setze den alten Zeitplan.

## Fragen

### Verzögert das Bündeln Sicherheitsfixes?

Die Gruppe oben gilt für Versionsupdates. Sicherheitsupdates werden getrennt geöffnet.

### Startet Automerge einen Produktions-Build?

Ein Merge ist ein Push auf deinen Branch. Deployt der Anbieter bei Pushes, baut er. Mit ausgeschaltetem Auto-Deploy nicht.

### Kann ich die Zahl offener Pull Requests begrenzen?

Dependabot hat `open-pull-requests-limit`; für Versionsupdates ist der Standard fünf.
