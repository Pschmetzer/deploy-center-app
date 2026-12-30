<!-- https://deploycenter.app/de/anleitungen/staging-und-produktion-vergleichen/ · 2026-12-30 · made by scripts/build-docs.py -->

# Staging und Produktion nebeneinander vergleichen

`deploys compare <A> <B>` stellt zwei Projekte nebeneinander, etwa Staging und Produktion, zwei Regionen oder ein Projekt und seine Kopie: Plattform, Repo und Branch, Auto-Deploy an oder aus, den Commit, der live ist, seinen Zustand und sein Alter und den Kopf des Branches. Zeilen, die sich unterscheiden, sind mit `*` markiert. Es liest nur; nichts wird gestartet.

## 1. Aufrufen

```
deploys compare shop-web-staging shop-web
deploys compare vercel:shop-web render:shop-web --json
```

Die Antwort (erfundene Namen; die Ausgabe ist englisch):

```
               shop-web-staging     shop-web
platform       Vercel               Vercel
repo           example-org/shop     example-org/shop
branch *       staging              main
auto-deploy *  on                   off
live commit *  8d04e7b              3f2a9c1
state          READY                READY
last deploy *  2 h                  4 days
branch head *  8d04e7b              c27e5f8
* differs
```

Ein Projekt ist ein Name oder `Plattform:Name`; die zweite Form unterscheidet zwei gleichnamige Projekte bei verschiedenen Anbietern.

## 2. Die Unterschiede lesen

- **live commit** weicht von **branch head** ab: Der neueste Commit ist noch nicht live; `deploys changed` listet ihn.
- **live commit** unterscheidet sich zwischen beiden: Produktion läuft mit älterem Code als Staging, kurz vor einem Release normal.
- **auto-deploy** unterscheidet sich: Das eine baut jeden Push, das andere wartet auf einen Klick.

## 3. Dann die Variablen

Code ist die eine Hälfte, eine fehlende Umgebungsvariable die andere. Vergleich die Namen der Variablen zwischen Produktion und Vorschau mit `deploys env-diff`: [Variablen zwischen Produktion und Vorschau vergleichen](https://deploycenter.app/de/anleitungen/variablen-produktion-vorschau-vergleichen/).

## 4. In Skripten und Agenten

`--json` liefert die Zeilen als `{field, a, b, differs}`. Ein KI-Agent mit dem [MCP-Server](https://deploycenter.app/de/docs/integrations/mcp/) fragt mit `deploys_compare`. Ob ein einzelner Commit live ist: [ist mein Commit schon live?](https://deploycenter.app/de/anleitungen/ist-mein-commit-schon-live/)

## Fragen

### Kann es Projekte bei zwei Anbietern vergleichen?

Ja. Jede Seite ist ein beliebiges Projekt bei einem eingeschalteten Anbieter, ein Vercel- und ein Render-Projekt können also nebeneinanderstehen.

### Deployt es, um beide anzugleichen?

Nein. Es liest nur und zeigt an. Nichts startet ohne Klick oder einen Befehl mit `--yes`.

### Was bedeutet ein Strich?

Der Wert ist nicht bekannt: Der Anbieter liefert ihn nicht, oder das Projekt hat noch keinen Deploy.
