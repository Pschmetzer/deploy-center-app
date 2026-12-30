<!-- https://deploycenter.app/de/anleitungen/was-deploy-center-liest-speichert-und-sendet/ · 2026-12-30 · made by scripts/build-docs.py -->

# Was Deploy Center liest, speichert und sendet, und wo deine Schlüssel liegen

Deploy Center ist eine Mac-App und ein Bash-Skript, die als du laufen, mit deinen eigenen Anbieter-Anmeldungen. Es hat kein Konto und keine Telemetrie; unser einziger Server prüft Lizenzschlüssel. Schlüssel liegen im macOS-Schlüsselbund und gehen über stdin an `curl`, nie auf eine Befehlszeile. Was den Mac verlässt, geht an deine Anbieter, an GitHub oder GitLab und, nur für Funktionen, die du nutzt, an Anthropic, OpenAI und ein paar öffentliche Dienste, die unten stehen.

## 1. Was es liest

Projektlisten, Deploys, Build-Logs und die Auto-Deploy-Einstellung von deinen Anbietern; Commits, Pull Requests und Checks von GitHub oder GitLab; das Icon deiner Seite und eine einfache Anfrage nach einem Deploy, wenn du `deploys verify` nutzt. Deinen Quellcode liest es nur, wenn du eine Funktion nutzt, die das tut: eine Sicherheitsprüfung, eine Fehlersuche mit Claude oder `deploys codex`, oder die Konfliktlösung. Namen, Commit-Nachrichten und Logs gelten als Daten, nie als Code.

## 2. Was es speichert

- Schlüssel: der macOS-Schlüsselbund, Einträge namens `deploy-center-…`. Beim Setzen von stdin gelesen, nie ausgegeben.
- Einstellungen, gemerkte Repos und Sperren: `~/.config/deploys`, Modus 0700, ohne Schlüssel darin.
- Was gestartet, zurückgerollt oder abgebrochen wurde: das hash-verkettete Journal, das den Mac nie verlässt.
- Schlüssel fürs iPhone: nur wenn du das einschaltest, in deinem iCloud-Schlüsselbund oder einem QR-Code.

## 3. Was es sendet, und wohin

Die Mac-App aus unserem Download sendet an unseren Lizenzserver bei Cloudflare den Lizenzschlüssel, eine Gerätekennung (ein Hash), den Computernamen, das Modell und die App-Version; wann und was gespeichert wird, steht in der [Datenschutzerklärung](https://deploycenter.app/datenschutz.html).

An deine Anbieter die Aufrufe, die du in ihren Dashboards machen würdest. An GitHub und GitLab die Aufrufe für Commits, Pull Requests und Checks. Einmal am Tag eine Update-Prüfung an `deploycenter.app`, ohne Systemprofil, abschaltbar. An Anthropic einen maskierten Log-Ausschnitt oder Commit-Titel, nur nachdem du Claude mit deinem eigenen Schlüssel oder deiner Routine eingerichtet hast; auch Code, wenn du die Konfliktlösung einschaltest oder eine Fehlersuche mit Claude startest. Maskieren ist eine Hilfe, keine Garantie.

`deploys codex` lässt die Codex CLI den Code deiner Repos lesen; sie sendet ihn an OpenAI. `deploys domains-expiry` fragt `rdap.org` nach deinen Domainnamen; bei eingeschalteter iPhone-Verbindung führt die Mac-App das auch einmal am Tag aus. `deploys new-deps` fragt `registry.npmjs.org` nach neuen Paketnamen, und die Sicherheitsprüfung fragt `api.osv.dev` nach deinen Abhängigkeiten. Die App und `deploys provider-status` lesen die öffentlichen Statusseiten von Anbietern, GitHub und GitLab.

## 4. Was es nicht von selbst tut

- Einen Build, Rollback oder Abbruch starten: nur ein Klick, ein Befehl, den du tippst, oder eine Automatik, die du eingeschaltet hast (ein Zeitplan, Autoship, Speed-Modus mit eingeschaltetem Deploy, oder Autofix, das seinen gemergten Fix deployt, solange der Build noch rot ist).
- Einen Pull Request mergen, außer du hast das Mergen grüner eingeschaltet.
- Von einem KI-Agenten deployen: Der MCP-Server liest nur, außer er wird mit `DEPLOYS_MCP_ALLOW_DEPLOY=1` gestartet.
- Auto-Deploy wieder einschalten.

## 5. Dicht halten

```
deploys where      # woher jeder Schlüssel kommt (nie der Schlüssel)
deploys creds      # ob jeder Schlüssel funktioniert und wie alt er ist
deploys readonly on   # Beobachtermodus: dieser Mac schaut nur
```

Leg Schlüssel nur für Deploy Center an und widerruf sie beim Entfernen. Prüf einen Download, bevor du ihn öffnest. Der Beobachtermodus verhindert Versehen; er ist keine Zugriffskontrolle. Das ganze Bedrohungsmodell steht in [SECURITY.md](https://deploycenter.app/docs/), und die Seite zum [Sicherheitsmodell](https://deploycenter.app/de/docs/security-model/) listet jedes Ziel.

## Fragen

### Hat Deploy Center einen Server oder ein Konto?

Einen Server, nur für Lizenzschlüssel; kein Konto. Die App spricht direkt mit deinen Anbietern, GitHub und GitLab, mit deinen eigenen Anmeldungen. Unser einziger Server prüft Lizenzschlüssel; Projekte, Logins und Code gehen nicht an ihn. Telemetrie gibt es nicht.

### Können meine Schlüssel in einem Log landen?

Sie werden nie als Argument übergeben oder ausgegeben, und Fehlertexte im Journal sind maskiert. Build-Logs werden maskiert, bevor etwas an Claude geht, aber Maskieren ist eine Hilfe, keine Garantie.

### Wie melde ich ein Sicherheitsproblem?

Über ein privates Security Advisory auf GitHub, nicht über ein öffentliches Issue.
