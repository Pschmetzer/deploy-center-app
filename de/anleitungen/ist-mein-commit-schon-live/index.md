<!-- https://deploycenter.app/de/anleitungen/ist-mein-commit-schon-live/ · 2026-12-30 · made by scripts/build-docs.py -->

# Ist mein Commit schon live? Alle Projekte prüfen

`deploys is-live '#42'` sagt für jedes Projekt, dessen Repo die Änderung enthält, ob der Live-Deploy sie schon enthält und seit wann. Es nimmt einen Commit oder eine Pull-Request-Nummer und endet mit `1`, solange ein Projekt noch darauf wartet.

## 1. Nach einem Commit oder Pull Request fragen

```
deploys is-live 3f9c2a1                 # ein Commit, 7 bis 40 Zeichen
deploys is-live '#42'                   # der Merge-Commit von Pull Request 42
deploys is-live '#42' --repo acme/shop  # Projekte in mehr als einem Repo
deploys is-live 3f9c2a1 --project shop-web
```

Setz `#42` in Anführungszeichen: Die Shell liest ein `#` ohne sie als Beginn eines Kommentars. Die Antwort sieht so aus (erfundene Projekte; die Ausgabe ist englisch):

```
#42, commit 3f9c2a1:
  shop-web (vercel)  LIVE since 2026-12-12 14:03 UTC
  shop-api (render)  not live yet — waits: deploys deploy render:shop-api
```

## 2. Woher es das weiß

Für jedes Projekt, dessen Repo den Commit enthält, lässt es GitHub den Commit mit dem vergleichen, der beim Anbieter live ist. Enthält der Live-Commit ihn, ist das Projekt **LIVE**, und das Deploy-Journal auf deinem Mac nennt den ersten Deploy nach dem Commit („since“). Enthält er ihn nicht, **wartet** das Projekt, und die Antwort nennt den Befehl, der es live bringen würde. Den führst du selbst aus; `is-live` startet nichts.

Ein Pull Request, der noch nicht gemergt ist, hat nichts live und sagt das. Antworten von GitHub werden fünf Minuten gemerkt, erneutes Fragen kostet also wenig.

## 3. Den Exit-Code nutzen

Der Exit-Code ist `0`, wenn jedes Projekt, das die Änderung enthält, sie live hat, und `1`, solange eins wartet. Das passt zu Release-Notizen, Skripten oder einem Chat-Bot:

```
deploys is-live '#42' && echo "#42 ist überall live"
deploys is-live '#42' --json            # für ein Skript
deploys is-live '#42' --exit-zero       # immer 0, lies stattdessen die Antwort
```

## 4. In der Mac-App und für Agenten

In der Mac-App tippst du den Commit oder `#42` in die Befehlspalette (⌘K) und wählst „Ist … schon live?“. Ein KI-Agent mit dem [MCP-Server](https://deploycenter.app/de/docs/integrations/mcp/) fragt mit `deploys_is_live`. Für den ganzen Weg eines Pull Requests, geöffnet, gemergt und live mit den Wartezeiten dazwischen, nimm `deploys pr-lead '#42'`.

## Fragen

### Startet deploys is-live einen Deploy?

Nein. Es vergleicht Commits bei GitHub und liest das Journal. Nichts startet einen Build, einen Deploy oder einen Rollback ohne Klick oder einen Befehl mit `--yes`.

### Was braucht es?

Die GitHub-Kommandozeile `gh`, angemeldet, und Projekte, deren Repo bei GitHub liegt. Anbieter, die den Live-Commit melden, funktionieren: Vercel, Render und die anderen, die Deploy Center mit einem Commit listet.

### Warum sagt ein Projekt unknown?

Der Anbieter meldete keinen Live-Commit, oder GitHub antwortete nicht. Es zählt nicht als live.

### Warum fehlt „since“?

Der Deploy, der ihn live brachte, lief nicht über Deploy Center, also weiß das Journal nicht, wann er war.
