<!-- https://deploycenter.app/de/vergleich/statusseite-vergleich/ · 2026-12-30 · made by scripts/build-docs.py -->

# Deploy-Statusseite: statische Datei oder gehosteter Statusdienst

Die Statusseite von Deploy Center ist eine statische Momentaufnahme dessen, was wann ausgeliefert wurde, aus deinem Deploy-Verlauf erzeugt und überall hostbar. Ein gehosteter Statusdienst ist für Störungen, Abonnenten und Verfügbarkeit gebaut. Sie beantworten verschiedene Fragen, und du kannst beide betreiben.

## Nebeneinander

|  | Statusseite von Deploy Center | Ein gehosteter Statusdienst |
| --- | --- | --- |
| Hauptfrage | Was wurde wann ausgeliefert? | Läuft der Dienst, und wie lautet die Störungsmeldung? |
| Wie sie entsteht | Ein Skript schreibt `index.html`, `feed.xml` und `status.json` | Vom Anbieter betrieben; du postest Updates oder verbindest Monitore |
| Wo sie liegt | Bei einem statischen Anbieter deiner Wahl | Auf der Plattform des Anbieters |
| Verfügbarkeit über die Zeit | Nein. Die optionale Seitenprüfung ist eine Anfrage, wenn die Seite entsteht | Dienste dieser Art überwachen typischerweise laufend; prüfe, was deiner tut |
| Abonnenten und Störungsmeldungen | Ein Atom-Feed der Deploys; keine E-Mail oder SMS | Typischerweise vorhanden; prüfe deinen Dienst |
| Was deinen Rechner verlässt | Nur die Projekte der Allowlist; nie Repositories, Commit-SHAs, Fehlertexte oder Check-URLs | Was du sendest oder verbindest |
| Kosten | Kostenlos und Open Source (MIT) | Je nach Anbieter und Tarif verschieden |

## Wann du welche nimmst

- **Kunden oder ein Team fragen „Ist der Fix raus?“:** Die Deploy-Seite beantwortet das, ohne dass jemand ein Update schreibt. Siehe [eine Statusseite für deine Deploys einrichten](https://deploycenter.app/de/anleitungen/deploy-statusseite-einrichten/).
- **Kunden fragen „Ist es down?“:** Du brauchst Monitoring und Störungsmeldungen, die eine Deploy-Momentaufnahme nicht liefert.
- **Beides:** Behalte die Deploy-Seite für das, was ausgeliefert wurde, und verlinke von ihr auf deine Störungsseite.

**Ehrliche Grenze.** Die Deploy-Seite ist so frisch wie der letzte Lauf des Skripts und der letzte Upload des Ordners. Bleibt der Job stehen, erscheint nach `staleHours` (Standard 48) eine rote Zeile mit dem Alter der Seite, die nur sichtbar ist, wenn der Browser Skripte ausführt.

## Fragen

### Kann die Deploy-Seite einen gehosteten Statusdienst ersetzen?

Nur, wenn du nichts weiter brauchst als eine Aufzeichnung dessen, was ausgeliefert wurde. Sie hat kein Uptime-Monitoring und keine E-Mails an Abonnenten.

### Ist es sicher, sie zu veröffentlichen?

Mit `strict` blendet die Seite Commit-Nachrichten aus, verlegt ihr Skript in eine eigene Datei für eine strenge Content-Policy und trägt `noindex`. Nur die Projekte, die du aufführst, werden gezeigt.

### Brauche ich einen Server?

Nein. Es sind drei statische Dateien, die jeder statische Anbieter ausliefert.

### Können andere Werkzeuge sie lesen?

Ja. `status.json` hat dieselben Daten und eine `schema`-Nummer.
