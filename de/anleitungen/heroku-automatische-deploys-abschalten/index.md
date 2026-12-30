<!-- https://deploycenter.app/de/anleitungen/heroku-automatische-deploys-abschalten/ · 2026-12-30 · made by scripts/build-docs.py -->

# Automatische Deploys bei Heroku abschalten, samt Review Apps

Öffne den Reiter **Deploy** der App und schalte die automatischen Deploys für den GitHub-Branch ab. Pushes bauen dann nichts mehr auf dieser App. Deploye, wann du willst, mit **Manual deploy** im selben Reiter.

## 1. Automatische Deploys abschalten

1. Öffne die App im Heroku Dashboard.
2. Öffne den Reiter **Deploy**.
3. Deaktiviere im Abschnitt für automatische Deploys die automatischen Deploys.

Das GitHub-Repository bleibt verbunden.

## 2. Von Hand deployen

Wähle im Abschnitt Manual deploy desselben Reiters einen Branch und deploye ihn. Einen Deploy eines anderen Branches überschreibt der nächste automatische, falls du ihn wieder einschaltest.

## 3. Review Apps sind getrennt

[Review Apps](https://devcenter.heroku.com/articles/github-integration-review-apps) legen für Pull Requests vorübergehende Apps an. Sie haben eigene Einstellungen in der Pipeline; die automatischen Deploys einer App abzuschalten entfernt sie nicht. Zum Abschalten deaktivierst du Review Apps in der Pipeline; das löscht auch die vorhandenen.

Mit [Deploy Center](https://deploycenter.app/de/) und einem Heroku-Key startet `deploys heroku deploy <app> --yes` die Dynos der laufenden Version neu. Neuen Code baut das nicht, und die GitHub-Einstellung kann es nicht ändern.

**Nachteile.** Ein gemergter Fix wartet, bis jemand deployt.

## Wieder einschalten

Aktiviere die automatischen Deploys für den Branch wieder. **Wait for CI to pass before deploy** wartet, bis die Checks des Commits grün sind.

## Fragen

### Wird GitHub getrennt?

Nein. Trennen ist ein eigener Schritt im selben Reiter.

### Läuft Heroku CI bei einem Push weiter?

Heroku CI ist eine eigene Einstellung der Pipeline und bleibt unberührt.

### Laufen Datenbank-Migrationen beim Deploy?

Standardmäßig nicht. Die Release Phase von Heroku kann sie ausführen.
