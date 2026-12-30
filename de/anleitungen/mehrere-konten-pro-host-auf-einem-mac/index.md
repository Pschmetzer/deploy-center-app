<!-- https://deploycenter.app/de/anleitungen/mehrere-konten-pro-host-auf-einem-mac/ · 2026-12-30 · made by scripts/build-docs.py -->

# Mehrere Konten pro Anbieter auf einem Mac

Öffne in Deploy Center **Einstellungen → Plattformen & Konten → Konten**, wähle **Konto hinzufügen …**, gib einen Namen wie „Kunde Nord“ ein und füge den API-Schlüssel ein. **Wechseln** macht es zum aktiven Konto dieses Anbieters. Pro Anbieter ist immer ein Konto aktiv; jeder Schlüssel bleibt im macOS-Schlüsselbund.

Das ist für Agenturen und Freie, deren Kunden eigene Hosting-Konten haben, und für alle mit einem privaten und einem Arbeitskonto.

## Ein Login mit mehreren Teams oder mehrere Konten?

| Du hast | Mach das |
| --- | --- |
| ein Vercel-Login, das mehrere Teams sieht | das Team wählen: `deploys vercel team <id>` |
| zwei Logins oder das eigene Konto eines Kunden | je Schlüssel ein Konto anlegen, wie unten |

## 1. In jedem Konto einen Schlüssel anlegen

Melde dich beim Anbieter im jeweiligen Konto an und lege dort einen API-Schlüssel an. Benenne ihn nach diesem Mac, dann kannst du ihn später einzeln widerrufen. [Welche Rechte er braucht](https://deploycenter.app/de/docs/keys/), hängt vom Anbieter ab.

## 2. Die Konten hinzufügen

1. Öffne **Einstellungen → Plattformen & Konten → Konten**. Jeder eingeschaltete Anbieter steht dort.
2. Wähle **Konto hinzufügen …**, gib einen Namen ein und füge den Schlüssel ein.
3. Mach dasselbe für das zweite Konto.

## 3. Wechseln

**Wechseln** neben einem Konto gibt den Schlüssel an das Skript, das ihn zuerst beim Anbieter prüft und nur speichert, wenn der Anbieter ihn annimmt. Die Liste zeigt dann die Projekte dieses Kontos und sagt, wie viele sie gelesen hat.

Bei Vercel tritt das Token eines gewählten Kontos an die Stelle der Anmeldung der Vercel-CLI.

**Der Preis dafür.** Du siehst pro Anbieter ein Konto auf einmal, nicht beide zusammen. Auch das tägliche Deploy und andere Hintergrund-Jobs nutzen das aktive Konto; wechsle also vor dem Abend zurück, wenn sie zum anderen gehören.

## Ein Konto entfernen

**Entfernen** löscht den Schlüssel aus dem Schlüsselbund. War es das aktive Konto, wird sein Schlüssel weiter genutzt, bis du zu einem anderen wechselst; die App sagt das. Widerrufe den Schlüssel auch beim Anbieter.

## Fragen

### Wo liegen die Schlüssel?

Im macOS-Schlüsselbund, ein Eintrag je Konto. Sie stehen nie in einer Einstellungsdatei, einem Log oder einem Export.

### Kann ich ein Konto umbenennen?

Ja, mit dem Stift daneben. Der Schlüssel bleibt; du gibst ihn nicht neu ein.

### Startet der Wechsel einen Build?

Nein. Er liest die Projekte des anderen Kontos. Builds starten nur, wenn du deployst.
