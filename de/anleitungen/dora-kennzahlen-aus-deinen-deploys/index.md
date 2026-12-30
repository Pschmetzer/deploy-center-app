<!-- https://deploycenter.app/de/anleitungen/dora-kennzahlen-aus-deinen-deploys/ · 2026-12-30 · made by scripts/build-docs.py -->

# DORA-Kennzahlen aus deinen Deploys, ohne Dashboard

`deploys dora` liest das Deploy-Journal von Deploy Center und zeigt die vier DORA-Kennzahlen der letzten 30 Tage: **Deploy-Häufigkeit**, **Vorlaufzeit**, **Fehlerquote** und **Wiederherstellungszeit**, jeweils mit ihrer Stufe aus dem DORA-Bericht (elite, high, medium, low). Kein Dashboard, kein Konto, nichts auf einem Server zu installieren.

## 1. Aufrufen

```
deploys dora                    # die letzten 30 Tage, alle Projekte
deploys dora --days 90
deploys dora --project web      # ein Projekt
deploys dora --markdown         # eine Liste für Notizen oder einen Pull Request
deploys dora --json
```

Die Antwort sieht so aus (erfundene Zahlen; die Ausgabe ist englisch):

```
DORA metrics, last 30 days:
  deployment frequency: 41 live, 1.37 a day  [elite]
  lead time for changes: 5.5h median, 37 pull requests  [elite]
  change failure rate: 4.9% (2 rolled back)  [elite]
  time to restore: 42m median, 3 failures  [elite]
```

Es liest und zeigt an. Es startet, ändert und rollt nichts zurück.

## 2. Was die vier Zahlen zählen

- **Deploy-Häufigkeit**: Deploys, die im Zeitraum live gingen, und wie viele am Tag. Elite ist einer oder mehr am Tag, high einer pro Woche oder mehr, medium einer pro Monat oder mehr.
- **Vorlaufzeit**: vom Merge eines Pull Requests bis zum Deploy, der ihn live brachte, der Median. Elite ist unter einem Tag, high unter einer Woche, medium unter einem Monat.
- **Fehlerquote**: Deploys, die live gingen und vor dem nächsten zurückgerollt wurden, von allen, die live gingen. Elite ist 5 % oder weniger, high 10 %, medium 15 %.
- **Wiederherstellungszeit**: von einem fehlgeschlagenen Deploy bis zum nächsten Deploy dieses Projekts, der live ging, der Median. Elite ist unter einer Stunde, high unter einem Tag, medium unter einer Woche.

Die Zahlen kommen aus dem Journal auf deinem Mac: den Deploys, die Deploy Center gestartet hat, und den Ergebnissen, die es festgehalten hat. Ein Deploy, den ein Anbieter ohne Deploy Center selbst gestartet hat, steht nicht darin.

## 3. Die Vorlaufzeit braucht die Pull Requests

Startet Deploy Center einen Deploy, schreibt es die Pull Requests, die dieser Deploy live bringt, ins Journal (`deploys shipped` listet sie). `deploys dora` fragt GitHub über `gh`, wann jeder davon gemergt wurde, und merkt sich die Antwort in `dora-cache.json`, denn eine Merge-Zeit ändert sich nie.

```
deploys dora --offline    # kein GitHub: Vorlaufzeit unbekannt
```

Die Vorlaufzeit ist **unbekannt**, wenn kein Deploy im Zeitraum einen Pull Request nannte, oder mit `--offline`.

## 4. Einem Pull Request folgen

Der Median versteckt die langsamen. `deploys pr-lead` zeigt den Weg eines Pull Requests: geöffnet, gemergt und live auf jedem Projekt, mit den Wartezeiten dazwischen. [`deploys is-live`](https://deploycenter.app/de/anleitungen/ist-mein-commit-schon-live/) beantwortet die kurze Frage:

```
deploys pr-lead '#42'
deploys is-live '#42'
```

In der Mac-App tippst du `#42` in die Befehlspalette (⌘K). Die Palette kopiert auch die DORA-Kennzahlen.

## Fragen

### Startet deploys dora einen Deploy?

Nein. Es liest das Journal und für die Vorlaufzeit die Merge-Zeiten bei GitHub. Nichts startet einen Build, einen Deploy oder einen Rollback ohne Klick oder einen Befehl mit `--yes`.

### Was verlässt meinen Mac?

Nur die Fragen an GitHub nach den Merge-Zeiten der Pull Requests im Journal, über deinen eigenen `gh`-Login. Mit `--offline` verlässt nichts den Mac.

### Warum fehlt eine Zahl?

Die Vorlaufzeit braucht Deploys, die ihre Pull Requests nannten; die Fehlerquote einen Deploy, der live ging; die Wiederherstellungszeit einen Fehlschlag, auf den ein Deploy folgte, der live ging.

### Welche Anbieter deckt es ab?

Jeden Anbieter, auf den Deploy Center deployt, Vercel, Render, Netlify und die anderen, solange die Deploys über Deploy Center liefen.
