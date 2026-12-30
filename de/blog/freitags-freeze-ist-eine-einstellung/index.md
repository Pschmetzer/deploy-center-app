<!-- https://deploycenter.app/de/blog/freitags-freeze-ist-eine-einstellung/ · 2026-12-30 · made by scripts/build-docs.py -->

# Ein Freitags-Freeze sollte eine Einstellung sein, keine Regel

Eine Regel „keine Deploys am Freitagnachmittag“ hält, bis jemand es eilig hat. Eine Einstellung, die den Deploy ablehnt, hängt nicht vom Gedächtnis ab, und ein Grund, den man für die Ausnahme tippen muss, macht aus einer stillen Umgehung einen Eintrag.

## Warum Regeln versagen und Einstellungen halten

Ein Team einigt sich, am Freitag nicht spät zu deployen. Die Einigung lebt in einer Chat-Nachricht und in den Köpfen. An dem Tag, an dem es zählt, ist die Person, die deployt, müde, will den Fix draußen haben und hat die Einigung vergessen, oder erinnert sich und entscheidet, dieser sei klein.

Eine Datei vergisst nicht und entscheidet nicht. In Deploy Center listet `window.json` die Zeiten, in denen Production-Deploys abgelehnt werden. Die Einigung setzt dann das Werkzeug durch, und das Team kann sie an einer Stelle lesen.

## In der Ausnahme steckt der Wert

Ein Freeze ohne Ausweg wird auf schlechtere Art umgangen: Jemand schaltet das Werkzeug ab. Gib ihm also eine Vordertür. `deploys deploy-changed --yes --force "Grund"` startet den Deploy trotzdem, und das Projekt bekommt einen `forced`-Eintrag im Deploy-Verlauf mit dem Fenster und dem Grund. Nächste Woche kannst du lesen, welche Freitags-Deploys stattfanden und warum, statt zu raten.

Das ändert die Frage von „Hat jemand den Freeze gebrochen?“ zu „War das ein guter Grund?“, und über diese lohnt es sich zu sprechen.

## Was absichtlich offen bleibt

Rollbacks, Previews und `verify` laufen auch in einem geschlossenen Fenster. Ein Freeze, der einen Rollback blockiert, verlängert einen Vorfall, und der Sinn eines Freezes sind weniger Vorfälle. Ist ein durchgerutschter Deploy kaputt, kann `deploys verify` ihn von selbst zurückrollen, wenn die Seite mit 5xx antwortet. Siehe die Anleitung zur [Gesundheitsprüfung](https://deploycenter.app/de/anleitungen/automatischer-rollback-nach-deploy/).

## Schließe die Seitentüren

Das Fenster schützt Deploys, die mit Deploy Center gestartet werden. Einen Push, den dein Anbieter von selbst deployt, fragt das Fenster nie. Ist Auto-Deploy noch an, ist der Freeze eine höfliche Anregung. Schalte Auto-Deploy beim Anbieter ab und lass den Guard es wieder abschalten, falls es je zurückkommt; dann geht jeder Production-Deploy durch eine Tür. Der Vergleich zum [Stoppen von Push-Builds](https://deploycenter.app/de/vergleich/push-builds-stoppen-vergleich/) nennt den Schalter je Anbieter.

## Ein kleiner Anfang

Beginne mit einer Regel, `{ "days": ["fri"], "from": "15:00" }`, und den Daten deiner Feiertage. Nimm das Wochenende nur dazu, wenn niemand Bereitschaft hat. Lies das Journal nach einem Monat und verschiebe die Grenze dorthin, wo sich die Ausnahmen häufen. Das Dateiformat steht in [einen Deploy-Freeze einrichten](https://deploycenter.app/de/anleitungen/deploy-freeze-freitag/).

## Fragen

### Ist ein Deploy-Freeze dasselbe wie keine Deploys?

Nein. Er lehnt Production-Deploys im Fenster ab. Previews, Rollbacks und `verify` laufen weiter, und ein Deploy mit `--force` und einem Grund geht durch.

### Stoppt er das Auto-Deploy meines Anbieters?

Nein. Er schützt nur Deploys, die mit Deploy Center gestartet werden. Schalte Auto-Deploy beim Anbieter ab, damit Production-Deploys durch ihn gehen.

### Wo steht der Grund eines erzwungenen Deploys?

Im Deploy-Verlauf, dem Journal der App, mit dem Fenster und dem Grund.

### Kann ich ihn aus einem Skript nutzen?

Ja. `deploys window` endet mit Exit 1, solange das Fenster geschlossen ist.
