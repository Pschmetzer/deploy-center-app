<!-- https://deploycenter.app/de/anleitungen/lovable-v0-oder-cursor-auf-vercel-weniger-builds/ · 2026-12-30 · made by scripts/build-docs.py -->

# Lovable, v0 oder Cursor auf Vercel: kein Build pro Änderung

Nicht das Werkzeug kostet Geld, sondern der Push. Committet ein App-Baukasten oder Agent in ein Repository, das mit Vercel verbunden ist, startet jeder Push einen Build. Schalte Auto-Deploy für dieses Projekt ab, lass das Werkzeug so oft committen, wie es will, und deploye einmal, wenn das Ergebnis live gehen soll.

## 1. Nachsehen, wie viele Builds das sind

Führe das im Terminal aus:

```
deploys simulate
```

Es zählt je Projekt die Pushes auf den Deploy-Branch in den letzten 30 Tagen und schätzt, was ein Build pro Push im Monat kostet, neben einem Deploy am Tag. Es liest nur.

## 2. Den Build pro Push abschalten

Wähle in Deploy Center **Auto-Deploy abschalten** für das Projekt, oder führe aus:

```
deploys vercel autodeploy-off my-app
```

Das Repository bleibt mit dem Werkzeug verbunden. Nur Vercel hört nicht mehr darauf. Die Live-Version bleibt, wie sie ist.

## 3. Veröffentlichen, wenn es fertig ist

1. Lass das Werkzeug arbeiten. Seine Commits sammeln sich im Repository.
2. `deploys changed` zeigt das Projekt mit der Zahl der wartenden Commits.
3. Deploye mit einem Klick, oder mit `deploys deploy my-app`.

Zwanzig Änderungen sind ein Build.

## Previews für den Branch behalten, den du ansiehst

Prüfst du jeden Schritt in einem Preview? Dann lass das Repository verbunden und halte nur den Produktions-Branch an, in `vercel.json`:

```
{
  "$schema": "https://openapi.vercel.sh/vercel.json",
  "git": { "deploymentEnabled": { "main": false } }
}
```

Das hilft, wenn das Werkzeug auf einem eigenen Branch arbeitet. Committet es direkt auf `main`, gibt es keinen Preview zu behalten, und Schritt 2 ist der einfachere Weg.

**Der Preis dafür.** Nach einer Änderung ist nichts live, bis du deployst. Wer erwartet, dass die öffentliche Adresse jeder Änderung folgt, sieht eine alte Version. Die Vorschau im Werkzeug selbst ist nicht betroffen.

## Rückgängig machen

`deploys vercel autodeploy-on my-app` verbindet das Repository wieder. Ab dann baut jeder Push.

## Fragen

### Merkt das Werkzeug etwas davon?

Nein. Es pusht weiter ins Repository. Nur der Anbieter reagiert anders.

### Geht das auch mit anderen Agenten?

Ja. Es hängt nicht am Werkzeug: Bei Claude Code, Codex, Cursor und App-Baukästen steht am Ende immer ein Push.

### Kann der Agent selbst deployen?

Nur, wenn du ihm einen Weg dafür gibst. In Deploy Center braucht ein Deploy einen Klick oder einen Befehl mit `--yes`, und du kannst [Commits freigeben, bevor sie live gehen](https://deploycenter.app/de/anleitungen/automatisch-deployen-nur-freigegebene-commits/).
