<!-- https://deploycenter.app/de/blog/warum-die-cli-bei-bash-3-2-bleibt/ · 2026-12-30 · made by scripts/build-docs.py -->

# Warum die CLI bei Bash 3.2 bleibt

`deploys`, die Kommandozeile hinter Deploy Center, ist ein Bash-Skript und bleibt bei Bash 3.2, weil macOS dieses Bash mitliefert. Es läuft auf einem frischen Mac, ohne dass du eine Laufzeitumgebung installierst, und du kannst lesen, was es tut, bevor du ihm einen Schlüssel gibst. Der Preis: keine assoziativen Arrays und ein paar Annehmlichkeiten weniger.

## Der Grund ist der Mac, den du schon hast

macOS bringt Bash 3.2 als `/bin/bash` mit. Ein neueres gibt es nur über Homebrew oder Ähnliches. Ein Skript, das es braucht, läuft auf dem Rechner des Autors und scheitert auf dem nächsten mit einer Meldung wie `declare: -A: invalid option`.

Die Mac-App ist ein Fenster über demselben Skript. Sie kann dich nicht bitten, erst eine Shell zu installieren. Die Regel lautet also: Was wir ausliefern, muss auf dem vorhandenen Bash laufen.

## Warum überhaupt ein Shell-Skript

Die Arbeit besteht vor allem aus Aufrufen: `gh`, die API des Anbieters über `curl`, `jq` für die Antworten, `launchd` für den Zeitplan. Dafür ist eine Shell da.

Es zählt auch, wer es prüfen kann. Das Skript geht mit deinen Deploy-Schlüsseln um. Du kannst es öffnen, nach dem Anbieter suchen, mit dem es spricht, und sehen, wie der Schlüssel dorthin kommt.

## Worauf wir verzichten

| Bash 4 und neuer | Was wir stattdessen schreiben |
| --- | --- |
| `declare -A` | ein JSON-Objekt in `jq`, oder ein `case` |
| `mapfile` | `while IFS= read -r line` |
| `${x,,}` | `tr '[:upper:]' '[:lower:]'` |
| `wait -n` | `xargs -P` |
| `&>>` | `>> datei 2>&1` |

Die Falle, die am meisten Zeit kostet, ist keine davon. Innerhalb von `$( … )` kann Bash 3.2 über ein `case`-Muster stolpern: Es hält die schließende Klammer für das Ende der Ersetzung. Die Datei wird fehlerfrei gelesen; der Fehler kommt erst, wenn die Zeile läuft.

## Eine Regel, die niemand prüft, ist ein Wunsch

`scripts/check-bash32.py` liest jedes Skript, das wir ausliefern, und sucht Syntax, die neuer als 3.2 ist, samt der `case`-Falle. Auf einem Mac liest ein zweiter Durchgang die Dateien mit dem echten `/bin/bash`. Eine Zeile hinter einer Versionsabfrage darf sich mit einem Kommentar ausnehmen. Die Prüfung läuft vor jedem Pull Request, denn wer den Code schreibt, ob Mensch oder Agent, hat meist ein neueres Bash zur Hand.

## Würden wir es wieder so machen?

Für diese Aufgabe ja. Falsch wäre es, wenn die Datenstrukturen das Schwierige sind; unsere stecken in JSON, und `jq` trägt sie. Was eine richtige Sprache braucht, hat eine: Die App ist Swift, der MCP-Server JavaScript, die Prüfungen sind Python.
