<!-- https://deploycenter.app/de/anleitungen/iphone-live-aktivitaet-kurzbefehle-und-fokus-fuer-deploys/ · 2026-12-30 · made by scripts/build-docs.py -->

# Deploys auf dem iPhone-Sperrbildschirm, in Siri und in Kurzbefehlen

Ein Deploy, das du in der iPhone-App von Deploy Center startest, erscheint als Live-Aktivität auf dem Sperrbildschirm und in der Dynamic Island. Siri sagt, was wartet, Kurzbefehle können die Zahlen lesen, und ein Fokusfilter lässt nur Fehler durch. Per Stimme oder Kurzbefehl deployt nichts: Jeder Start fragt nach Face ID.

## Ein Deploy auf dem Sperrbildschirm verfolgen

Starte ein Deploy oder ein Rollback in der App und sperre das iPhone. Die Live-Aktivität zeigt, wie weit es ist. iOS gibt einer App im Hintergrund nur kurz Zeit, die Anzeige kann also früher stehen bleiben; das Ende kommt immer auch als Mitteilung. Von dort kannst du den Build auch abbrechen: Das öffnet die App, und sie fragt nach Face ID.

Keine Live-Aktivität? Schalte sie in den iOS-Einstellungen für Deploy Center ein.

## Siri fragen

Siri beantwortet drei Fragen zu Deploy Center: was wartet, welche Deploys fehlgeschlagen sind und was heute live ging. In der Kurzbefehle-App stehen unter „Deploy Center“ die genauen Sätze.

Die Antworten kommen aus dem zuletzt gespeicherten Stand und sagen, wie alt er ist.

## Drei Kurzbefehle zum Nachbauen

1. **Die Liste um acht.** Persönliche Automation „Tageszeit“ 8:00, dann die Aktion von Deploy Center, die jetzt prüft und sagt, was wartet. Sie liest erst deine Projekte, höchstens zehn Sekunden lang.
2. **Fehler, wenn du nach Hause kommst.** Persönliche Automation „Ankommen“, dann die Aktion für fehlgeschlagene Deploys. Setze „Wenn die Zahl größer als 0 ist“ davor, dann bleibt das iPhone still, wenn nichts rot ist.
3. **Ein Projekt auf der Aktionstaste.** Die Aktion, die ein Deploy vorbereitet, mit einem gewählten Projekt. Sie öffnet nur die Frage; das Deploy startet nach Face ID.

## Nur Fehler, während du arbeitest

Öffne in den iOS-Einstellungen **Fokus**, wähle einen (Arbeiten, Schlafen …) und füge den **Fokusfilter** von Deploy Center hinzu, der nur Fehler durchlässt. Solange dieser Fokus an ist, meldet die Prüfung im Hintergrund nur rote Builds.

**Der Preis dafür.** iOS entscheidet, wie oft eine App im Hintergrund prüfen darf, eine Mitteilung kann also später kommen. Mit dem strengen Schutz der Schlüssel gibt es gar keine Prüfung im Hintergrund.

## Fragen

### Kann ich mit Siri deployen?

Nein. Siri und Kurzbefehle lesen nur oder öffnen die Frage in der App. Jedes Deploy und jedes Rollback fragt dort nach Face ID oder dem Gerätecode.

### Laufen die Kurzbefehle bei gesperrtem iPhone?

Nein, das iPhone muss entsperrt sein.

### Stecken meine API-Schlüssel in den Widgets?

Nein. Sie zeigen den zuletzt gespeicherten Stand. Die Schlüssel bleiben im Schlüsselbund des iPhones.
