<!-- https://deploycenter.app/de/blog/updates-ohne-telemetrie-und-ohne-server/ · 2026-12-30 · made by scripts/build-docs.py -->

# Keine Telemetrie: wie die Update-Prüfung läuft

Einmal am Tag liest Deploy Center eine statische Datei, `deploycenter.app/appcast.xml`, und vergleicht die Version darin mit der eigenen. Die Anfrage geht an GitHub Pages, nicht an einen Server von uns, ohne Konto und ohne Systemprofil. Eine neue Version kommt von GitHub Releases und wird nur installiert, wenn ihre Signatur zum Schlüssel in der App passt.

## Was die Prüfung fragt

Die Datei ist ein gewöhnlicher Feed: Versionsnummer, Datum, das kleinste macOS, die Adresse der ZIP-Datei und ihre Signatur. Sie ist für alle gleich; ob es etwas Neues gibt, entscheidet die App auf deinem Mac.

[Sparkle](https://sparkle-project.org), das Update-Framework, kann ein Systemprofil mitschicken (Mac-Modell, macOS-Version). Das lassen wir aus.

## Was GitHub trotzdem sieht

Ohne diesen Teil wäre „kein Tracking“ zu viel versprochen. Die Website liegt auf GitHub Pages, die Downloads liegen auf GitHub Releases. GitHub sieht also, was jeder Webserver sieht: eine IP-Adresse, eine Uhrzeit und die angefragte Datei. Diese Logs bekommen wir nicht. Wie oft eine Release-Datei geladen wurde, zeigt GitHub uns und allen anderen.

## Warum dir niemand eine andere Datei unterschieben kann

1. Der Release-Mac signiert die ZIP-Datei mit einem EdDSA-Schlüssel, den es nur in seinem Schlüsselbund gibt.
2. Die App hat die öffentliche Hälfte und prüft die Signatur, bevor sie etwas entpackt.
3. Sparkle vergleicht die Code-Signatur der neuen App mit der laufenden.
4. Solange ein Deploy läuft, wird nichts installiert.

Wer die Website ändern könnte, könnte ein Update ankündigen. Signieren könnte er es nicht.

## Was uns das kostet

Aus der Update-Prüfung erfahren wir nicht, wie viele die App nutzen, welche Anbieter sie verbinden oder wo sie hängen bleiben. Von einem Absturz erfahren wir, wenn uns jemand schreibt. Für ein Werkzeug, das Deploy-Schlüssel hält, ist das richtig herum: Du sollst keinem Versprechen über Daten trauen müssen, die deinen Mac nie verlassen mussten.

Der Lizenzschlüssel ist von der Update-Prüfung getrennt: Die Mac-App aus unserem Download sendet unserem Lizenzserver den Schlüssel und wenige Angaben zum Mac, wir sehen also, welche Macs aktiviert sind. Die [Datenschutzerklärung](https://deploycenter.app/datenschutz.html) nennt sie.

## Prüf es selbst

- **Abschalten:** Einstellungen → Allgemein → **Automatisch nach Updates suchen**. **Nach Updates suchen …** im App-Menü geht weiter von Hand.
- **Den Feed lesen:** Öffne [appcast.xml](https://deploycenter.app/appcast.xml) im Browser.
- **Die Verbindungen ansehen:** Ein Netzwerk-Monitor zeigt deine Anbieter, GitHub und deine eigenen Seiten. [Die ganze Liste](https://deploycenter.app/de/docs/security-model/) nennt jede und den Grund.
- **Einen Download prüfen:** [Prüfsumme, Signatur und Notarisierung](https://deploycenter.app/de/anleitungen/deploy-center-download-pruefen/) mit drei Befehlen.
