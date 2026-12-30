<!-- https://deploycenter.app/de/anleitungen/naechtlicher-sicherheitscheck-fuer-alle-repos/ · 2026-12-30 · made by scripts/build-docs.py -->

# Jede Nacht alle Repos auf unsichere Pakete und verratene Schlüssel prüfen

`deploys nightly schedule on` lässt einmal pro Nacht OSV-Scanner (unsichere Pakete), gitleaks (verratene Schlüssel) und Semgrep (riskanter Code) über das Repo jedes deiner Projekte laufen, auf deinem Mac. Der erste Check ist der Ausgangspunkt; danach wird nur Neues gemeldet.

Dafür braucht es keinen Server und keine CI-Minuten. Der Check führt keinen Code des Repos aus, ist also auch bei fremden Repos sicher.

## 1. Die drei Werkzeuge installieren

```
brew install osv-scanner gitleaks semgrep
```

Fehlt eines, wird es genannt, und die anderen laufen trotzdem. Die App zeigt dasselbe unter **Einstellungen → Claude → Autofix & Nachtprüfung**.

## 2. Erst ein Repo ausprobieren

```
deploys check start acme/shop     # ein Check jetzt; er liest nur
deploys check show <id>           # die Funde; Schlüssel sind geschwärzt
```

## 3. Den Nachtlauf einschalten

```
deploys nightly schedule on 03:00
deploys nightly list                  # die Repos eines Laufs
deploys nightly skip acme/old-demo    # eines auslassen
deploys nightly history               # was die letzten Läufe fanden
```

Schläft der Mac zu dieser Zeit, läuft der Check nach dem Aufwachen. Am Ende kommt eine Mitteilung, und keine, wenn es nichts Neues gibt.

## Was deinen Mac verlässt

| Werkzeug | Was es sendet |
| --- | --- |
| gitleaks | nichts |
| OSV-Scanner | Namen und Versionen deiner Abhängigkeiten, an `api.osv.dev` |
| Semgrep | nichts von dir; es lädt seine Regeln von `semgrep.dev` |

Von einem verratenen Schlüssel werden nur Regel, Datei, Zeile und Commit behalten, nie der Wert.

## Claude beheben lassen, was neu ist (auf Wunsch)

`deploys nightly fix on` gibt neue unsichere Pakete und schwere Semgrep-Funde an einen Bug-Scan, höchstens zwei pro Nacht. Er öffnet einen Pull Request; er mergt und deployt nie. Verratene Schlüssel gehen nie an Claude: Ein Commit entfernt keinen Schlüssel aus der Historie, also tausche ihn aus.

**Der Preis dafür.** Der Mac muss laufen oder aufwachen, damit der Check läuft. Er deckt nur GitHub-Repos ab. Typfehler und rote Tests gehören nicht dazu, denn dafür müsste er Code des Repos ausführen.

## Wieder ausschalten

```
deploys nightly fix off
deploys nightly schedule off
```

## Fragen

### Warum meldet der erste Lauf nichts?

Er merkt sich, was schon da ist, als Ausgangspunkt, damit dich alte Funde nicht überschwemmen. Willst du sie sehen, starte `deploys check start` für das Repo.

### Meldet er denselben Fund jede Nacht?

Nein. Jeder Fund bekommt einen Fingerabdruck und wird einmal gemeldet, auch wenn sich seine Zeilennummer verschiebt.

### Brauche ich dafür Claude?

Nein. Die drei Werkzeuge laufen ohne. Claude kommt nur dazu, wenn du die Fixes einschaltest.
