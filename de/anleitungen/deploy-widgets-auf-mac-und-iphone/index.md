<!-- https://deploycenter.app/de/anleitungen/deploy-widgets-auf-mac-und-iphone/ · 2026-12-30 · made by scripts/build-docs.py -->

# Deploy-Widgets auf dem Mac-Schreibtisch und dem iPhone-Home-Bildschirm

Deploy Center hat Widgets für den Mac-Schreibtisch und die Mitteilungszentrale und für den Home- und Sperrbildschirm des iPhones: was wartet, fehlgeschlagene Deploys, offene Ausfälle, den nächsten geplanten Deploy und auf dem Mac die Arbeit des Tages, die Last des Macs und den Rückstau an Pull Requests. Widgets zeigen nur und halten keine Schlüssel; ein Tipp öffnet die App.

## 1. Auf dem Mac

Rechtsklick auf den Schreibtisch → Widgets bearbeiten → Deploy Center:

- **Deploy Center**: wartende Pull Requests, Builds, Fehlschläge und die Ersparnis.
- **Heute**: Sessions, Deploys, Pull Requests und die Last des Macs heute.
- **Fehlgeschlagene Deploys** und **Offene Ausfälle** (fehlgeschlagen und ohne guten Deploy danach, mit Dauer).
- **Nächster geplanter Deploy**: welches Projekt ein Zeitplan als Nächstes deployt, und wann.
- **Mac-Last**: Last, Temperatur, die letzten 3 Stunden, freier Speicher und Platte, Wärme, die Lastbremse und „Platte voll in N Tagen“.
- **Rückstau**: offene Pull Requests, heute gemergt, der Trend und der Speed-Modus.

Ab macOS 26 zeigt ein Steuerelement im Kontrollzentrum, ob der Speed-Modus an ist.

## 2. Auf dem iPhone

- **Deploy Center** (was wartet) und **Deploy Center, gefiltert** (eine Plattform oder nur fehlgeschlagene Deploys).
- **Fehlgeschlagene Deploys** und **Offene Ausfälle**.
- Ab iOS 18 Steuerelemente für das Kontrollzentrum, den Sperrbildschirm und die Aktionstaste: was wartet, fehlgeschlagene Deploys, der Stand eines Projekts deiner Wahl und jetzt aktualisieren.

Die iPhone-App und ihre Widgets zeigen Vercel- und Render-Projekte. Verbinde die App zuerst mit dem Mac; siehe [vom iPhone deployen](https://deploycenter.app/de/anleitungen/vom-iphone-deployen-und-zurueckrollen/).

## 3. Was ein Widget kann

Ein Widget liest einen kleinen Schnappschuss dessen, was wartet, und hält keine Schlüssel. Ein Tipp öffnet die App. Ein wartendes Projekt im iPhone-Widget hat einen Deploy-Knopf, der aber nur die Frage der App öffnet; der Deploy startet nach einem Tipp dort und Face ID. **Projektnamen verbergen** in der iPhone-App setzt auch in den Widgets Platzhalter.

## 4. Sprache und Aktualität

Die Widgets folgen der Sprache der App (Einstellungen → Allgemein → Sprache, nach einem Neustart). Der Schnappschuss ist so frisch wie das letzte Lesen der App; ein Widget sagt, wenn seine Daten alt oder unvollständig sind, statt sie als aktuell zu zeigen.

## Fragen

### Kann ein Widget einen Deploy starten?

Nein. Auf dem iPhone öffnet sein Deploy-Knopf die Frage der App, und der Deploy braucht dort einen Tipp und Face ID. Auf dem Mac öffnet ein Widget nur die App.

### Warum zeigt ein Widget keine Projekte?

Es zeigt, was die App zuletzt gelesen hat. Öffne die App einmal, damit sie deine Projekte liest; auf dem iPhone verbinde sie zuerst mit dem Mac.

### Welche Anbieter zeigen die iPhone-Widgets?

Vercel und Render. Die anderen Anbieter gibt es in der Mac-App und der CLI.
