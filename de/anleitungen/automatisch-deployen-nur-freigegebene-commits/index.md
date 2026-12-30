<!-- https://deploycenter.app/de/anleitungen/automatisch-deployen-nur-freigegebene-commits/ · 2026-12-30 · made by scripts/build-docs.py -->

# Von selbst deployen, aber nur wenn jeder wartende Commit freigegeben ist

`deploys autoship` deployt ausgewählte Projekte von selbst, aber nur, wenn jeder wartende Commit freigegeben ist: Seine ganze Nachricht passt auf eines deiner Muster (etwa `^docs:`), die Vorschau sagt ok, der neueste Commit ist ein paar Minuten alt, und der Tageszähler ist nicht erreicht. Auf Wunsch muss jeder Commit von einem gelisteten GitHub-Login sein oder eine von GitHub geprüfte Signatur tragen. Ohne Muster wird nichts deployt. Autoship ist aus, bis du es einschaltest.

## 1. Projekte und Muster wählen

Die Mac-App schreibt die Datei unter Einstellungen > Automatik & Regeln; von Hand ist es `autoship.json` im Konfigurationsordner:

```
{
  "projects": ["vercel/docs-web"],
  "patterns": ["^docs:", "Approved-by: release-bot"],
  "intervalMinutes": 15,
  "quietMinutes": 10,
  "maxPerDay": 3,
  "authors": ["kim-dev"],
  "requireVerified": true
}
```

Muster sind reguläre Ausdrücke auf die ganze Commit-Nachricht; `^` ist ihr Anfang. Ein leeres Muster wird verworfen, weil es auf jeden Commit passen würde.

## 2. Prüfen, dann einschalten

```
deploys autoship run --dry-run       # eine Prüfung jetzt, deployt nichts
deploys autoship run --yes           # eine Prüfung jetzt, deployt, was besteht
deploys autoship on                  # alle intervalMinutes prüfen (launchd)
deploys autoship status
deploys autoship off
```

Ein Lauf ohne `--yes` ist nur eine Prüfung. Der Deploy selbst ist `deploys deploy <Plattform>:<Name> --sha` mit dem geprüften Commit, ein nach der Prüfung gepushter Commit wird also nicht mitgenommen. Beim Anbieter wird nichts eingeschaltet.

## 3. Wer freigeben kann

Ein Muster ist nur Text: Wer pushen kann, kann es schreiben. Für mehr setz `authors` (GitHub-Logins) und `requireVerified`: Jeder wartende Commit muss von einem gelisteten Login sein oder eine geprüfte Signatur tragen. Mit beidem muss auch der Committer gelistet sein, denn der Autor eines Commits ist nur eine E-Mail, die jeder setzen kann. Ein vorhandener Schlüssel mit falschem Wert heißt nie „nicht geprüft“.

## 4. Es hält sich an deine Regeln

Autoship beachtet das Deploy-Fenster und Projektsperren: siehe [ein Deploy-Freeze für Freitagnachmittag](https://deploycenter.app/de/anleitungen/deploy-freeze-freitag/) und [ein Projekt sperren](https://deploycenter.app/de/anleitungen/projekt-sperren-oder-deploys-begrenzen/). Für eine feste Uhrzeit statt freigegebener Commits: [einmal am Tag nach Plan deployen](https://deploycenter.app/de/anleitungen/taeglicher-deploy-nach-zeitplan/). Alle Jobs auf einen Blick: [alle Hintergrund-Jobs](https://deploycenter.app/de/anleitungen/alle-hintergrund-jobs-und-ihre-schalter/).

## Fragen

### Ist Autoship nach der Installation an?

Nein. Es ist aus, bis du `deploys autoship on` aufrufst oder es in der App einschaltest, und ohne Projekte oder Muster deployt es selbst dann nichts.

### Was, wenn ein wartender Commit nicht passt?

Dann wird das Projekt in diesem Lauf nicht deployt. Jeder wartende Commit muss passen, nicht nur der neueste.

### Wo sehe ich, was es getan hat?

`deploys autoship status`, sein Log in `~/Library/Logs/DeployCenter-autoship.log` und das Deploy-Journal; mit `notify` eine Mitteilung je Deploy.
