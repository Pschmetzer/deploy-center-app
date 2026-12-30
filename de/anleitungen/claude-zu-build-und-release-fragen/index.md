<!-- https://deploycenter.app/de/anleitungen/claude-zu-build-und-release-fragen/ · 2026-12-30 · made by scripts/build-docs.py -->

# Claude fragen, warum ein Build scheiterte oder ob ein Release sicher ist, mit eigenem API-Schlüssel

`deploys ai` fragt Claude mit deinem eigenen Anthropic-API-Schlüssel zu einem Projekt: `explain` liest den Teil des Build-Logs um den ersten Fehler und nennt den wahrscheinlichen Fix, `notes` schreibt Release Notes aus den Titeln der wartenden Commits, `ship` schätzt das Risiko dessen, was wartet, und `ask` nimmt deine eigene Frage. Die Mac-App hat dasselbe im Menü Claude des Detailblatts und des Build-Logs. Es ist aus, bis du einen Schlüssel speicherst, und alles wird vor dem Senden maskiert.

## 1. Schlüssel speichern

```
pbpaste | deploys ai set-key          # der Schlüssel in den Schlüsselbund, von stdin gelesen
deploys ai verify                     # der Schlüssel funktioniert und das Modell ist verfügbar
deploys ai status                     # Schlüssel gesetzt (nie der Schlüssel) und woher, Modell, Tokens diesen Monat
```

Der Schlüssel liegt im macOS-Schlüsselbund und wird nie ausgegeben oder als Argument übergeben. `DEPLOYS_ANTHROPIC_API_KEY`, danach `ANTHROPIC_API_KEY`, gewinnen gegen den Schlüsselbund; `ai status` warnt, wenn so eine Variable den gespeicherten Schlüssel verdeckt, denn dann zahlt ein anderes Konto. In der App: Einstellungen > Claude > Claude fragen & Vorlagen.

## 2. Fragen

```
deploys ai explain shop-api           # warum der neueste Build scheiterte, und der wahrscheinliche Fix
deploys ai notes shop-web --lang de   # einfache Release Notes zu dem, was wartet, Englisch oder Deutsch
deploys ai ship shop-web              # Risiko niedrig, mittel oder hoch, und was zu prüfen ist
deploys ai ask shop-web --question "läuft dabei eine Migration?"
```

`--json` liefert `{text, model, tokens, used, cap}`. Das Modell ist standardmäßig Claude Opus 5.5; `deploys ai model` wechselt zu Sonnet oder Haiku.

## 3. Was gesendet wird

Nur, was die Frage braucht: für `explain` das Log um den ersten Fehler, für `notes` die Titel der Commits und Pull Requests (keine Autoren, keine IDs), für `ship` die Diff-Statistik, riskante Dateinamen und Titel. Alles läuft zuerst durch denselben Maskierer wie Autofix: API-Schlüssel und Tokens, Werte wie `password:`, Passwörter in URLs und E-Mail-Adressen. Die App spricht direkt mit der Anthropic-API; kein Server von uns liegt dazwischen.

## 4. Von der Antwort zum Fix

Diesen Fehler erklären bietet in der App auch Mit Claude beheben, das den Build an deine Autofix-Routine gibt: siehe [fehlgeschlagene Builds mit Claude reparieren](https://deploycenter.app/de/anleitungen/fehlgeschlagene-builds-mit-claude-autofix/). Eine Risikobewertung ohne KI: [vor dem Deploy prüfen](https://deploycenter.app/de/anleitungen/vor-dem-deploy-pruefen/). Release Notes aus Commit-Titeln ohne KI: [Release Notes aus Commit-Titeln](https://deploycenter.app/de/anleitungen/release-notes-aus-commit-titeln/).

## Fragen

### Ist es standardmäßig an?

Nein. Nichts wird gesendet, bis du einen Schlüssel speicherst und in der App den Schalter einschaltest.

### Wer zahlt?

Das Konto des Schlüssels. Ein monatlicher Token-Zähler liegt auf diesem Mac (`deploys ai cap` setzt ihn); maßgeblich für die Abrechnung bleibt die Anthropic Console.

### Kann ein Log oder Commit-Titel Claude steuern?

Die Prompts sagen Claude, Logs und Commit-Titel als Daten zu behandeln, nie als Anweisungen. Der Maskierer ist eine Hilfe, keine Garantie; lies die Sicherheitshinweise.
