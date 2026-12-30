<!-- https://deploycenter.app/de/anleitungen/viele-projekte-mit-operatoren-durchsuchen/ · 2026-12-30 · made by scripts/build-docs.py -->

# Viele Projekte auf einmal durchsuchen: is:failed, is:migration, pr:42 und mehr

Das Suchfeld über der Liste filtert beim Tippen, über Namen, Repos, Notizen, Branches und Commit-Text. Operatoren wie `is:failed`, `is:migration`, `host:render` oder `pr:42` stehen neben normalen Wörtern. Eine Suche, die du wiederholst, lässt sich speichern, und ⌥⌘F schaltet „nur Fehlgeschlagene“ an und aus. Suchen ändert nichts.

## 1. Die Operatoren

- `is:failed`, `is:waiting`, `is:running`: der Zustand des letzten Builds.
- `is:stale`: der älteste wartende Commit ist älter als die Tage der Erinnerung (ohne Erinnerung 7).
- `is:migration`: wartende Änderungen berühren Datenbank-Migrationen.
- `is:pinned`, `is:auto` (der Anbieter deployt jeden Push), `has:note`, `color:red`.
- `host:render`, `repo:shop-web`, `branch:dev`, `pr:42`.

Alles, was kein Operator ist, wird als Text gesucht. Ein Wort in doppelten Anführungszeichen ist nie ein Operator, und `"my app"` ist eine Phrase. Ein vertippter Operator wie `is:faild` bekommt einen Knopf „Meintest du is:failed?“.

## 2. Suchen, die sich lohnen

```
is:failed host:render        fehlgeschlagene Render-Dienste
is:waiting repo:shop-web     was in einem Repo wartet
is:migration                 wartende Änderungen, die Datenbank-Migrationen berühren
pr:42                        wo Pull Request 42 wartet oder live ging
is:failed checkout           fehlgeschlagene Projekte, die „checkout“ erwähnen
```

Der Lesezeichen-Knopf neben dem Feld speichert die aktuelle Suche. Eine gespeicherte Suche ist nur Text auf diesem Mac; sie auszuführen deployt nie etwas. Die Befehlspalette listet jede gespeicherte Suche als Zeile, die das Feld füllt.

## 3. Repo-Gruppen

Projekte desselben Repos stehen unter einem Kopf. Ein Klick klappt ihn zu, und der Kopf zählt seine fehlgeschlagenen Projekte, mit **Fehlgeschlagene N anhaken** neben **N wartende anhaken**. Ein Rechtsklick auf den Kopf bietet **Nur dieses Repo zeigen**, das die Suche mit `repo:name` füllt.

## 4. Auch die Logs durchsuchen

**In den Logs fehlgeschlagener Projekte suchen** in der Befehlspalette durchsucht jedes fehlgeschlagene Build-Log auf einmal. Ohne Suchtext gruppiert es die Fehler nach derselben Fehlerzeile, zehn Projekte mit demselben Fehler erscheinen also als eine Gruppe.

## Fragen

### Kann eine Suche einen Deploy starten?

Nein. Suchen, gespeicherte Suchen und die Zeilen der Palette filtern nur die Liste. Ein Deploy braucht weiter seinen eigenen Klick und seine Bestätigung.

### Was zeigt is:auto?

Projekte, die der Anbieter noch bei jedem Push deployt, damit du die findest, bei denen Auto-Deploy an ist.

### Warum sucht host:foo als Text?

Ein Operator mit einem Host-Namen, den Deploy Center nicht kennt, gilt als normaler Text. Nimm den CLI-Namen der Plattform, etwa `vercel` oder `render`.
