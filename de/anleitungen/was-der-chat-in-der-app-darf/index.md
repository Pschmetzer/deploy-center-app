<!-- https://deploycenter.app/de/anleitungen/was-der-chat-in-der-app-darf/ · 2026-12-30 · made by scripts/build-docs.py -->

# Was der Chat in der Deploy-Center-App ohne Rückfrage darf

Ein Chat, der Befehle ausführt, wirft eine Frage auf: Kann er die Produktion von selbst ändern? Er liest und verteilt Aufgaben selbst; für alles andere zeigt eine Karte den genauen Befehl und wartet auf dich.

Öffne ihn im Hauptfenster über **Fenster → Chat**. Er braucht die Claude-Code-CLI und ein gespeichertes Claude-Konto.

## Was er von selbst tut

- Er liest den Stand deiner Projekte, zum Beispiel `deploys status`, `changed`, `why` und `logs`.
- Er liest Pull Requests und Issues bei GitHub.
- Er gibt Aufgaben an Claude-Code-Sitzungen in der Cloud und nimmt sie zurück. Das verbraucht dein Claude-Kontingent.

## Was auf dich wartet

Für jeden anderen Befehl und jede Datei zeigt eine Karte, was genau laufen würde. **Erlauben** führt ihn einmal aus, **Immer erlauben** merkt sich genau diesen Befehl oder das Lesen in diesem Projekt, **Ablehnen** führt nichts aus. Das entscheidet die App nach den Wörtern im Befehl, anhand einer festen Liste: Einer mit einem Wort wie `deploy`, `merge`, `push`, `delete`, `send`, `bash`, `python` oder `node` hat kein **Immer erlauben** und fragt jedes Mal. Die Liste kann nicht jedes Programm und Skript nennen: `npm run build` oder `php task.php` lassen sich merken, obwohl sich ändern kann, was sie ausführen. Dateien mit Schlüsseln werden ohne Rückfrage verweigert.

Ein Befehl in einem Skript steht nicht auf der Karte, also lies, was du erlaubst.

## Wo ein Merge trotzdem live gehen kann

Die Sitzungen sollen Pull Requests öffnen und nie deployen oder mergen. Wo Auto-Deploy noch an ist oder die von dir eingeschaltete Pull-Request-Pflege einen Pull Request mergt, kann ein Merge ohne dich in die Produktion gehen. Schalte Auto-Deploy dort ab, wo das zählt.

## Fragen

### Kann der Chat ohne meinen Klick deployen?

Nein. Ein Befehl, der live geht, steht jedes Mal auf einer Karte, und dauerhaft erlauben lässt er sich nicht.

### Kostet der Chat etwas?

Er antwortet und startet Sitzungen über dein eigenes Claude-Konto, verbraucht also dein Kontingent.

### Wie nehme ich eine dauerhafte Erlaubnis zurück?

Das Modell-Menü führt unter **Immer erlaubt**, was du dauerhaft erlaubt hast. Ein Klick darauf, und der Chat fragt wieder.
