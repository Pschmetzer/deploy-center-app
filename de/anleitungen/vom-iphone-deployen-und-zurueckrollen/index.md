<!-- https://deploycenter.app/de/anleitungen/vom-iphone-deployen-und-zurueckrollen/ · 2026-12-30 · made by scripts/build-docs.py -->

# Vom iPhone deployen und zurückrollen, mit Face ID

Die iPhone-App von Deploy Center zeigt, was auf Vercel und Render wartet, baut und fehlschlug, und deployt ein Projekt oder rollt es zurück, nach Face ID. Die Mac-App gibt ihr die Schlüssel über den iCloud-Schlüsselbund oder einen QR-Code; das Telefon spricht dann direkt mit den Anbietern und GitHub, ohne Konto und ohne Server dazwischen. Widgets und Siri zeigen nur; nichts startet ohne Face ID.

## 1. Mit dem Mac verbinden

Am Mac: Einstellungen → iPhone → **Mit der iPhone-App verbinden (iCloud-Schlüsselbund)**. Die Schlüssel kommen Ende-zu-Ende-verschlüsselt auf deine Geräte mit demselben Apple Account, und das Telefon zeigt „Mit dem Mac verbunden (iCloud-Schlüsselbund)“. Oder zeig dort einen QR-Code und scann ihn am Telefon mit **Mit dem Mac verbinden …**; er enthält die Schlüssel unverschlüsselt, zeig ihn also niemandem. Ohne Mac zeigt **Demo ausprobieren** erfundene Projekte.

## 2. Sehen, was wartet und was fehlschlug

Die Liste zeigt, was gemergte Commits hat, die nicht live sind, was baut und was fehlschlug. Ein fehlgeschlagenes Projekt öffnet das Build-Log ab kurz vor dem ersten Fehler, mit maskierten Schlüsseln: **Zum Fehler springen**, **Fehler teilen** und **Fehlerhilfe öffnen**. Eine Karte zeigt die offenen Ausfälle, mit einem Link zur Statusseite jedes Anbieters.

## 3. Deployen oder zurückrollen

- **Deployen …** bei einem wartenden Projekt deployt seinen neuesten Commit; **Alle … wartenden deployen …** nennt jedes und fragt einmal.
- **Wieder live …** bei einem gebauten Deploy im Verlauf rollt dorthin zurück; **Zurückrollen …** geht zum Deploy davor.
- Bei Render: einen Dienst pausieren, fortsetzen und neu starten.

Jedes fragt vorher nach Face ID oder dem Gerätecode.

## 4. Auf dem Sperrbildschirm verfolgen

Ein am Telefon gestarteter Deploy oder Rollback steht auf dem Sperrbildschirm und in der Dynamic Island, solange die App läuft. **Build abbrechen …** dort öffnet die App, die nach Face ID fragt, bevor sie den Build stoppt. Mitteilungen im Hintergrund sagen je Projekt, wenn etwas Neues wartet oder ein Build fehlschlug, mit **Heute stumm**.

## 5. Widgets, Steuerelemente und Siri

Widgets auf dem Home-Bildschirm zeigen, was wartet, fehlgeschlagene Deploys und offene Ausfälle; ab iOS 18 gibt es Steuerelemente für das Kontrollzentrum, den Sperrbildschirm und die Aktionstaste. Siri beantwortet „Was wartet in Deploy Center“ aus dem zuletzt gespeicherten Stand. Widgets halten keine Schlüssel, und ihr Deploy-Knopf öffnet nur die Frage der App. Deployen per Sprache gibt es nicht.

## 6. Sperren und Namen verbergen

**App sperren** fragt nach Face ID, wenn die App zurückkommt, nach der Zeit unter **Sperren nach**. **Projektnamen verbergen** setzt überall Platzhalter an die Stelle der Namen, auch in Widgets und Mitteilungen, wenn du das Telefon anderen zeigst. Die ganze Anleitung steht in der [iPhone-Doku](https://deploycenter.app/de/docs/iphone/).

Mit **App sperren** nennen Mitteilungen, Siri und die Live-Aktivität kein Projekt („Ein Deploy“). **Zum Deployen nur Face ID oder Touch ID (kein Code)** hält jemanden vom Deployen ab, der deinen Code gesehen hat. Schlüssel bleiben im Schlüsselbund dieses Telefons, in keinem Backup. Ein kopiertes Build-Log ist maskiert, bleibt auf diesem Telefon und ist nach zehn Minuten weg. Eine statische Prüfung im Repository hält diese Regeln bei jeder Änderung fest.

## Fragen

### Braucht es ein Konto oder einen Server?

Nein. Die Schlüssel bleiben im Schlüsselbund des iPhones, und die App spricht direkt mit Vercel, Render und GitHub. Sie sammelt keine Daten.

### Welche Anbieter deckt sie ab?

Vercel und Render. Andere Anbieter gibt es in der Mac-App und der CLI.

### Kann ein Widget oder Siri einen Deploy starten?

Nein. Der Deploy-Knopf eines Widgets öffnet nur die Frage der App; der Deploy startet nach einem Tipp dort und Face ID. Siri antwortet nur.

### Kann jemand deployen, der meinen Code gesehen hat?

Face ID fällt standardmäßig auf den Gerätecode zurück. Schalte in den Einstellungen der App „Zum Deployen und Entsperren nur Face ID oder Touch ID (kein Code)“ ein, dann braucht ein Deploy, Rollback oder Abbruch dein Gesicht oder deinen Finger; den Code wieder zu erlauben fragt nach Face ID.
