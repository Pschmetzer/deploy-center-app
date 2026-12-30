<!-- https://deploycenter.app/de/anleitungen/oeffentliche-env-dateien-und-keys-finden/ · 2026-12-30 · made by scripts/build-docs.py -->

# Ist meine .env oder ein Key öffentlich? So prüfst du es

Führe `deploys leak-check example.com` aus: Der Befehl fragt deine Live-Seite nach `/.env` und `/.git/HEAD` und liest ihre Skripte auf Source Maps und Keys. `deploys transcript-secrets` sucht Keys, die in Claude-Code-Sitzungen ausgegeben wurden. Taucht ein echter Key auf, tausche ihn sofort beim Dienst.

Beide Befehle lesen nur. Sie ändern nichts an deiner Seite, tauschen keinen Key und starten keinen Deploy. Den ersten führst du nur gegen eigene Seiten aus.

## Die Live-Seite prüfen

```
deploys leak-check example.com
```

Erfundenes Beispiel (die Ausgabe ist englisch):

```
environment file is public: /.env
Stripe test key in the live script: /assets/app.js
source map is public: /assets/app.js.map
```

Der Befehl schickt GET-Anfragen für `/.env`, `/.git/HEAD`, die Startseite, bis zu 20 eigene Skripte der Seite und deren Source Maps. In den Skripten sucht er nach geheimen und Test-Keys von Stripe und nach `localhost`-Adressen. Er endet mit Exit-Code 1, wenn er etwas gefunden hat, und mit 2, wenn die Seite nicht geantwortet hat.

## Prüfen, was deine Sitzungen ausgegeben haben

```
deploys transcript-secrets --days 14
```

```
2026-12-23  example-blog  b3d9e411-blog: 1 Stripe live key, 1 GitHub token
Rotate these at their service: what a session saw is stored in its transcript. Test values from fixtures can be ignored.
```

Der Befehl liest die Claude-Code-Transkripte auf diesem Mac und kennt die Form gängiger Keys, darunter Anthropic, OpenAI, Stripe, GitHub, GitLab, Slack, AWS, Google, npm, Render und Vercel, dazu private Schlüssel und Datenbank-Passwörter in Adressen. Er nennt Art, Anzahl und Sitzung, nie den Wert.

## Wenn etwas gefunden wird

1. **Zuerst den Key tauschen.** Leg beim Dienst einen neuen an und widerrufe den alten. Ein Key, der öffentlich war, gilt als bekannt, auch wenn du die Datei eine Minute später entfernst.
2. Trag den neuen Key dort ein, wo dein Anbieter Umgebungsvariablen hält, nicht im Code.
3. Entferne, was öffentlich ist: `.env` und `.git` gehören nicht in den veröffentlichten Ordner, und Source Maps schaltest du im Produktions-Build ab, wenn sie nicht lesbar sein sollen. Danach deployen.
4. Sieh in den Protokollen des Dienstes nach, ob es Zugriffe gab, die du nicht kennst.
5. Führe `deploys leak-check example.com` noch einmal aus.

**Ein sauberes Ergebnis ist keine Garantie.** Der Seiten-Check sieht an einigen bekannten Stellen nach, und die Key-Formen erfassen nicht jede Art von Geheimnis. Dein Repository und seine Historie liest er nicht.

## Fragen

### Reicht es, die öffentliche Datei zu löschen?

Nein. Jemand kann sie schon haben. Tausche jeden Key, der darin stand.

### In meinem Skript steht ein Stripe-Key mit pk_. Ist das ein Leck?

Ein `pk_live_`-Key darf öffentlich sein. Ein `pk_test_`-Key auf der Live-Seite heißt meist, dass der Build die Test-Einstellungen genommen hat. Ein `sk_`- oder `rk_`-Key darf nie in einem Skript stehen.

### Schickt der Check meine Keys irgendwohin?

Nein. Der Seiten-Check fragt nur deine eigene Seite, und der Sitzungs-Check liest Dateien auf deinem Mac.
