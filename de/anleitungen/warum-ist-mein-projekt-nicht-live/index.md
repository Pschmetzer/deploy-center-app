<!-- https://deploycenter.app/de/anleitungen/warum-ist-mein-projekt-nicht-live/ · 2026-12-30 · made by scripts/build-docs.py -->

# Warum ist mein Projekt nicht live? Eine Antwort, mit der Lösung

`deploys why <projekt>` fragt alles ab, was ein Projekt aufhalten kann, und listet jeden Check: Beobachtermodus, Ignorieren, Snooze, eine Sperre oder ein Limit, ein geschlossenes Deploy-Fenster, ein fehlgeschlagener neuester Deploy, eine Halte-Regel und ob die Plattform und GitHub überhaupt etwas Neues haben. Jeder Check, der hält, kommt mit dem Befehl, der ihn aufhebt. Es startet nichts.

## 1. Fragen

```
deploys why shop-web
deploys why shop-web --offline
deploys why shop-web --json
```

Die Antwort sieht so aus (ein erfundenes Projekt; die Ausgabe ist englisch):

```
Why vercel:shop-web is not live:
  ✓ this Mac may deploy
  ✓ not ignored
  ✗ snoozed until Tue 18:00  → deploys snooze shop-web --undo
  ✓ not locked, under its limit
  ✗ the deploy window is closed: Friday afternoon  → deploys window next (or --force "why" once)
  ✓ its newest deploy did not fail
  ✓ there is something new to deploy (3 commits)
2 thing(s) hold it back.
```

✗ hält das Projekt auf, ✓ nicht. Mit `--offline` wird nur gefragt, was dieser Mac weiß, keine Plattform und kein GitHub. Der Befehl endet immer mit 0.

## 2. Was es prüft

- **Beobachtermodus**: Dieser Mac schaut nur zu (`deploys readonly`).
- **Ignorieren und Snooze**: Das Projekt bleibt für immer draußen oder bis zu einer Uhrzeit.
- **Sperre und Limit**: Jemand hat es gesperrt, oder es hat sein Deploy-Limit erreicht.
- **Deploy-Fenster**: Dein Fenster oder das gemeinsame in `deploy-center.json` ist geschlossen.
- **Fehlgeschlagen**: Der neueste Deploy schlug fehl, und wie lange das her ist.
- **Halte-Regel**: Eine Regel von `deploys rules` sagt: halten.
- **Etwas Neues**: ob es überhaupt etwas zu deployen gibt, gefragt bei der Plattform und GitHub (nicht mit `--offline`).

Ein mit `deploy-at` geplanter Deploy und ein Claim von jemand anderem werden gezeigt, zählen aber nicht als Hindernis.

## 3. Aufheben

Jede ✗-Zeile endet mit dem Befehl, der sie aufhebt: `deploys snooze shop-web --undo`, `deploys window next`, `deploys logs shop-web` bei einem Fehlschlag. Führ den aus, den du meinst; `deploys why` führt keinen davon aus. Wenn nichts hält, sagt es das, und `deploys deploy shop-web` startet ihn.

Für alle wartenden Projekte auf einmal nennt `deploys changed --why` bei jedem das erste Hindernis.

## 4. In der Mac-App und für Agenten

In der Mac-App zeigen die Details eines Projekts „Warum es nicht live ist“ mit jedem Grund und einer Kopieren-Schaltfläche für den Befehl, der ihn aufhebt. Ein KI-Agent mit dem [MCP-Server](https://deploycenter.app/de/docs/integrations/mcp/) fragt mit `deploys_why_not_live`.

## Fragen

### Ändert deploys why etwas?

Nein. Es liest und zeigt an. Nichts startet einen Build, einen Deploy oder einen Rollback ohne Klick oder einen Befehl mit `--yes`.

### Warum sagt es, nichts hält, und das Projekt ist trotzdem nicht live?

Dann hat noch niemand einen Deploy gestartet. Deploy Center deployt nur, wenn du klickst oder einen Befehl ausführst; von selbst deployt nichts, außer du hast eine Automatik eingeschaltet (Zeitplan, Autoship, Speed-Modus mit Deploy oder Autofix).

### Was ist der Unterschied zu deploys explain?

`deploys explain` sagt, warum ein Projekt als geändert gilt: welche Commits und Dateien nicht live sind. `deploys why` sagt, was zwischen diesen Änderungen und der Produktion steht.

### Warum zeigt ein Projekt nie wartende Commits?

Vielleicht hat es beim Anbieter keine Git-Quelle, dann weiß Deploy Center nicht, welche Commits warten. `deploys repo-match <Projekt>` nennt die drei GitHub-Repos, aus denen es am wahrscheinlichsten deployt, nach Namen, und den Befehl, der eines verknüpft (`deploys vercel map` oder „Repo verknüpfen“ in der App). Es verknüpft nichts von selbst.
