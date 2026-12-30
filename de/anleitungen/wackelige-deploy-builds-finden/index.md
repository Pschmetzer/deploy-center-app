<!-- https://deploycenter.app/de/anleitungen/wackelige-deploy-builds-finden/ · 2026-12-30 · made by scripts/build-docs.py -->

# Wackelige Deploy-Builds finden: die Projekte, bei denen ein neuer Versuch half

`deploys flaky` liest das Deploy-Journal der letzten 30 Tage und zählt schnelle Wiederholungen: ein fehlgeschlagener Build, auf den innerhalb von 30 Minuten ein neuer Start desselben Projekts folgt. Nennen beide Journalzeilen ihren Commit und hat er sich geändert, ging ein Fix raus, und das ist keine Wiederholung; eine Wiederholung beim selben Commit wird getrennt gezählt, als sicherstes Zeichen. Ein Projekt mit zwei oder mehr wird gelistet, das mit den meisten zuerst. Es liest nur.

## 1. Aufrufen

```
deploys flaky
deploys flaky --days 90 --within 1h
deploys flaky --min 1 --json
```

Die Antwort sieht so aus (erfundene Projekte; die Ausgabe ist englisch):

```
Quick retries, the last 30 days: a failure and a start of the same project within 30 minutes (at least 2)
  shop-web  5 quick retries of 7 failures (4 at the same commit)
  docs-web  2 quick retries of 2 failures
  A hint that a retry helped (a flaky test, a slow registry), not a verdict. A new commit in between is no retry.
```

`--within` nimmt Minuten oder Stunden (`45m`, `2h`), `--min`, wie viele Wiederholungen ein Projekt braucht, um gelistet zu werden, `--json` liefert `retries`, `failures` und `sameCommit` je Projekt.

## 2. Was es dir sagt

Ein Build, der scheitert und beim selben Commit danach klappt, scheiterte nicht an deinem Code. Die üblichen Ursachen:

- ein Test, der von Zeit, Reihenfolge oder Netzwerk abhängt;
- eine Paket- oder Container-Registry, die nicht rechtzeitig antwortete;
- ein Build, dem ab und zu der Speicher ausgeht;
- ein Cache, der kalt oder halb geschrieben war.

Öffne das Log des fehlgeschlagenen Builds (`deploys logs <projekt>`) und such nach einem Timeout oder einem Testnamen, der wiederkommt. Jede Wiederholung ist ein bezahlter Build, ein Projekt mit vielen ist also eine Stunde wert.

## 3. Beheben und erneut prüfen

Den wackeligen Test festnageln oder ihm im Test-Runner einen zweiten Versuch geben, Abhängigkeiten cachen, das Speicherlimit des Builds anheben. Führ `deploys flaky` nach ein paar Wochen erneut aus: Die Zahl sollte sinken. Wie lange ein Fehlschlag bis zum nächsten guten Deploy offen bleibt, zeigt [wie lange fehlgeschlagene Deploys dauern](https://deploycenter.app/de/anleitungen/wie-lange-dauern-fehlgeschlagene-deploys/); für GitHub-Actions-Workflows, die scheitern und klappen, siehe [wackelige und rote Workflows](https://deploycenter.app/de/anleitungen/wackelige-und-rote-github-actions-workflows/).

## 4. Für Agenten und den Wochenrückblick

Ein KI-Agent mit dem [MCP-Server](https://deploycenter.app/de/docs/integrations/mcp/) fragt mit `deploys_flaky`; der Prompt `weekly-review` und `/deploy-center:deploys-weekly` im Plugin enthalten es.

## Fragen

### Wiederholt oder ändert deploys flaky etwas?

Nein. Es liest das Journal auf deinem Mac und zeigt an. Nichts startet einen Build, einen Deploy oder einen Rollback ohne Klick oder einen Befehl mit `--yes`.

### Warum zählt ein neuer Commit nicht?

Ein neuer Commit nach einem Fehlschlag ist meist der Fix. Nur wenn der Commit derselbe blieb oder das Journal es nicht sagt, zählt es als Wiederholung.

### Welches Journal liest es?

Das lokale Journal, das Deploy Center von jedem Deploy, Fehlschlag, Rollback und erzwungenen Start schreibt. Deploys, die außerhalb von Deploy Center starteten, stehen nur darin, wenn die App oder die CLI ihr Ende gesehen hat.
