<!-- https://deploycenter.app/de/anleitungen/erste-schritte-installieren-und-erster-deploy/ · 2026-12-30 · made by scripts/build-docs.py -->

# Erste Schritte: vom Download bis zum ersten Deploy

Lade Deploy Center, zieh es nach **Programme**, melde dich bei Vercel oder Render an, schalte im Rundgang beim ersten Start Auto-Deploy für ein Projekt ab und deploye es dann mit **Live schalten …**. Die App zu öffnen liest nur; nichts ändert sich, bis du einen Knopf drückst und bestätigst.

## 1. Die App installieren

Die App braucht macOS 15 oder neuer, auf Apple-Chips oder Intel. Entweder du [lädst das Zip](https://github.com/Pschmetzer/deploy-center-app/releases/latest), entpackst es und ziehst **Deploy Center** nach *Programme*, oder du nimmst Homebrew:

```
brew tap pschmetzer/tap && { brew trust pschmetzer/tap 2>/dev/null; brew install --cask deploy-center; }
```

Außerdem braucht sie `jq` (`brew install jq`); fehlt es, sagt die App das.

## 2. Anmelden

Verbinde eine Plattform. Die andere kannst du später dazunehmen.

- **Vercel:** Installiere die Vercel-CLI (sie braucht Node.js) und melde dich an: `npm i -g vercel`, dann `vercel login`.
- **Render:** Erzeuge auf dashboard.render.com unter **Account Settings → API Keys** einen API-Key und füge ihn in der App bei **Render verbinden** ein. Er liegt in deinem macOS-Schlüsselbund.
- **GitHub (freiwillig):** Mit `brew install gh` und `gh auth login` zeigt die App, was gemergt und noch nicht live ist.

## 3. Erst nur ansehen

Öffne die App. Der Rundgang beginnt mit **Nur ansehen**: Er liest deine Projekte und zeigt, wie viele noch bei jedem Push bauen. Sein zweiter Schritt schätzt, was Auto-Deploy dich kostet. Beides ändert nichts.

Noch kein Konto? **Hilfe → Mit Beispielprojekten ausprobieren …** zeigt erfundene Projekte und deployt nichts.

Im Terminal geht `deploys setup` dasselbe als Checkliste in sieben Schritten durch: Werkzeuge, eine Plattform, Auto-Deploy aus, der Wächter, ein Deploy von Hand, ein Zeitfenster und ein täglicher Deploy. Er liest nur und nennt für jeden offenen Schritt den Befehl.

## 4. Auto-Deploy für ein Projekt abschalten

Hake im Schritt **Erst ein Projekt** ein Projekt an, das warten darf, drück **Auto-Deploy für die angehakten ausschalten …** und bestätige. Rundgang geschlossen? **Einstellungen → Hilfe → Erststart-Anleitung wieder zeigen**.

Bei Vercel trennt das die Git-Verbindung des Projekts (die App merkt sich das Repo), bei Render stellt es Auto-Deploy auf Off. Ein Push baut dieses Projekt dann nicht mehr.

**Der Preis dafür.** Eine gemergte Änderung ist erst live, wenn du sie deployst. Bei Vercel gibt es für dieses Projekt keine Vorschau-Deployments aus Pushes mehr, und Deploy-Hooks gehen mit der Git-Verbindung.

## 5. Dein erster Deploy

1. Merge oder pushe eine kleine Änderung ins Repo des Projekts. Es startet kein Build.
2. Lade die App neu. Mit angemeldeter GitHub-CLI zeigt das Projekt, dass etwas wartet.
3. Klick mit rechts auf die Zeile des Projekts und wähle **Live schalten …**.
4. Lies die Rückfrage und bestätige. Das startet einen Production-Build bei deinem Anbieter, der Build-Minuten kosten kann.

Die Zeile verfolgt den Build, bis er live oder fehlgeschlagen ist. Ist die neue Version falsch: Rechtsklick auf die Zeile, **Mehr zu diesem Projekt → Live zurückrollen …**, und bestätigen.

## Auto-Deploy wieder einschalten

Klick mit rechts auf die Zeile und wähle **Auto-Deploy wieder einschalten**. Mehr Wege stehen in [Auto-Deploy aus und wieder an](https://deploycenter.app/de/docs/auto-deploy/).

## Fragen

### Startet das Installieren oder Öffnen der App einen Build?

Nein. Die App zu öffnen liest nur. Ein Build startet erst, wenn du deployst und bestätigst.

### Brauche ich Vercel und Render?

Nein. Eine Plattform genügt, weitere Anbieter kannst du später dazunehmen.

### Kostet es etwas?

Nein. Deploy Center ist kostenlos und Open Source unter der MIT-Lizenz. Dein Anbieter berechnet Builds wie bisher.
