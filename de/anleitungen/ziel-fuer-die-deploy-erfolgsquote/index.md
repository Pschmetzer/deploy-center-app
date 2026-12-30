<!-- https://deploycenter.app/de/anleitungen/ziel-fuer-die-deploy-erfolgsquote/ · 2026-12-30 · made by scripts/build-docs.py -->

# Ein Ziel, wie viele Deploys klappen sollen: ein Deploy-SLO je Projekt

`deploys slo set 95` legt ein Ziel fest: 95 von 100 Deploys jedes Projekts sollen klappen. `deploys slo` bewertet dann jedes Projekt über die letzten 30 Tage aus dem Deploy-Journal (Starts gegen Starts plus Fehlschläge) und endet mit Exit 1, wenn eins darunter liegt, damit ein Cron-Job oder ein CI-Schritt reagieren kann. `--by-month` zeigt die Monate nebeneinander. Es blockiert nie selbst einen Deploy.

## 1. Ziel setzen und prüfen

```
deploys slo set 95                 # the goal, written to slo.json in the config folder
deploys slo                        # each project, the last 30 days; exit 1 when one is below
deploys slo --by-month --months 6  # per calendar month, side by side
deploys slo --goal 99 --project shop-web   # a goal for this run only, nothing written
deploys slo off
```

Die Antwort (erfundene Projekte; die Ausgabe ist englisch):

```
Success of deploys, the last 30 days, goal 95%
  BELOW shop-web  88%  (22 deploys, 3 failures)
  ok    docs-web  100%  (9 deploys, 0 failures)
  ok    shop-api  96%  (49 deploys, 2 failures)
1 below the goal.
```

Ein Projekt ohne Start und ohne Fehlschlag im Zeitraum wird nicht bewertet. Ohne Ziel erscheinen die Quoten trotzdem, mit einem Hinweis, eins zu setzen.

## 2. Monat für Monat

```
Success of deploys per month (UTC), goal 95%, * = below it
  project   2026-10  2026-11  2026-12
  shop-web  97%      93% *    88% *
  docs-web  100%     100%     100%
```

Monate sind Kalendermonate in UTC, der neueste zuletzt; es endet mit Exit 1, wenn ein Projekt im laufenden Monat unter dem Ziel liegt.

## 3. Nutzen

```
# a daily job, or a step before the release
deploys slo --days 30 || echo "a project is below the goal: look before shipping more"
```

Unter dem Ziel: schau, was fehlschlägt, bevor mehr rausgeht: [wackelige Builds](https://deploycenter.app/de/anleitungen/wackelige-deploy-builds-finden/), [wie lange Fehlschläge dauern](https://deploycenter.app/de/anleitungen/wie-lange-dauern-fehlgeschlagene-deploys/), [wann sie scheitern](https://deploycenter.app/de/anleitungen/beste-zeit-zum-deployen/#by). Ein Ziel von 100 % scheitert am ersten kaputten Build, die meisten Teams beginnen zwischen 90 und 99.

## 4. Mit DORA und für Agenten

Die Change Failure Rate der [DORA-Kennzahlen](https://deploycenter.app/de/anleitungen/dora-kennzahlen-aus-deinen-deploys/) ist die andere Seite derselben Zahl. Ein KI-Agent mit dem [MCP-Server](https://deploycenter.app/de/docs/integrations/mcp/) fragt mit `deploys_insight` und dem Bericht `slo`.

## Fragen

### Stoppt ein Projekt unter dem Ziel Deploys?

Nein. `deploys slo` liest und endet mit Exit 1; ob ein Skript dann wartet, entscheidest du. Nichts startet einen Build, einen Deploy oder einen Rollback ohne Klick oder einen Befehl mit `--yes`.

### Was zählt als Deploy und als Fehlschlag?

Dasselbe wie bei `deploys digest`: die Starts und Fehlschläge im Journal auf deinem Mac. Ein Rollback ist kein Fehlschlag.

### Können Beobachter das Ziel ändern?

Nein. `slo set` und `slo off` werden im Beobachtermodus abgelehnt; lesen geht.
