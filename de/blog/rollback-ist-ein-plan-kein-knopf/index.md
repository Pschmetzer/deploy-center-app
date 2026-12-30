<!-- https://deploycenter.app/de/blog/rollback-ist-ein-plan-kein-knopf/ · 2026-12-30 · made by scripts/build-docs.py -->

# Ein Rollback ist ein Plan, kein Knopf

Der Rollback eines Anbieters zeigt Production auf einen Build, der schon existiert, und ist deshalb schnell. Er macht keine Migration und keine Umgebungsänderung rückgängig und sagt dir nicht, auf welchen Deploy du zurückgehst. Schreibe diese Antworten auf, bevor du sie brauchst.

## Was ein Rollback tut und was nicht

Er baut nichts neu und dauert deshalb Sekunden. Datenbank-Migrationen und geänderte Umgebungsvariablen lässt er, wie sie sind. Bei Render mit Auto-Deploy an deployt der nächste Push wieder und ersetzt den Rollback; bei Vercel prüfe nach einem Rollback das Dashboard, denn Production-Domains brauchen eventuell eine Promotion, bevor neue Deployments wieder zugewiesen werden.

## Wisse, wohin du zurückgehst

```
deploys history web 5
deploys risk web
deploys diff web
```

`history` zeigt die letzten Deploys mit Zeit, Zustand, Commit und Quelle: Lies es vor einem Rollback, nicht währenddessen. `risk` gibt Grün, Gelb oder Rot für das, was wartet (Migrationen, Lockfiles, Konfiguration, Größe), und `diff` zeigt Commits und Dateien zwischen dem, was live ist, und dem Branch.

## Entscheide, wer, und wann es von selbst geschieht

```
deploys verify web --path /health
```

`verify` fragt die Seite nach einem Deploy. Die Prüfung scheitert nur, wenn alle drei Antworten 5xx sind oder ausbleiben; dann zählt es 10 Sekunden herunter und rollt zurück, außer du drückst Strg-C oder gabst `--no-rollback` an. Exit 0 ist gesund, 1 zurückgerollt, 2 gescheitert und nicht zurückgerollt, 3 nichts geprüft. Entscheide, welche Projekte von selbst zurückrollen und bei welchen erst ein Mensch gefragt wird.

## Danach

Prüfe die Seite, nicht das Dashboard: die Startseite, einen Pfad, der die Datenbank berührt, und deine Health-Route. Schreibe dann eine Zeile ins Journal mit `deploys note web "zurückgerollt, Migration 42 noch angewendet"`, damit die nächste Person sie in `timeline` sieht.

## Fragen

### Macht ein Rollback eine Datenbank-Migration rückgängig?

Nein. Plane die Migration so, dass sie auch mit dem alten Build läuft, oder behandle sie getrennt.

### Blockieren Deploy-Fenster einen Rollback?

Nein. Rollbacks, Previews und verify laufen auch in einem geschlossenen Fenster.

### Kann ein Agent zurückrollen?

Nur wenn du es erlaubst. Der MCP-Server listet ein Rollback-Werkzeug nur, wenn er mit `DEPLOYS_MCP_ALLOW_DEPLOY=1` gestartet wurde, und er fragt dich vor jedem.
