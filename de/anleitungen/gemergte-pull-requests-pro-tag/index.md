<!-- https://deploycenter.app/de/anleitungen/gemergte-pull-requests-pro-tag/ · 2026-12-30 · made by scripts/build-docs.py -->

# Gemergte Pull Requests pro Tag, und wie viele davon live gingen

`deploys merges` zählt mit der GitHub-Suche die Pull Requests, die an jedem Tag (UTC) gemergt wurden, je GitHub-Besitzer, und daneben, wie viele Pull Requests mit einem gestarteten Deploy rausgingen, aus dem Deploy-Journal. Die Mac-App zeigt die Zahlen von heute im Kopf: „heute 7 PRs gemergt · 5 live“. Eine Lücke, die offen bleibt, ist gemergte Arbeit, die auf einen Deploy wartet. Der Befehl liest nur; es wird nichts deployt.

## 1. Aufrufen

```
deploys merges                       # die letzten 14 Tage
deploys merges --owner example-org   # einen Besitzer zählen, den kein Projekt nennt
deploys merges --days 1 --json       # nur heute
```

Die Antwort (erfundene Namen; die Ausgabe ist englisch):

```
Pull requests merged a day (UTC, newest first); live: in a deploy that started
  2026-12-13     7 merged     5 live   example-org 6 · kim-dev 1
  2026-12-12    11 merged    11 live   example-org 10 · kim-dev 1
  2026-12-11     4 merged     3 live   example-org 4 · kim-dev 0
Today per repo (merged / live):
  example-org/shop-web  4 / 3
  example-org/shop-api  2 / 2
```

Es braucht die GitHub-CLI, angemeldet (`gh auth login`). `--days` geht bis 90, eine Suche je Tag Verlauf.

## 2. Welche Besitzer und Repos

Die Besitzer und Repos kommen aus deinen Projekten und Checkouts: `vercel-repos.json`, jedes Repo, aus dem ein Deploy kam (`merges-repos.txt`), die lokalen Checkouts von `deploys repos` und `--owner`. Weitere trägst du in `merges.json` ein:

```
{"owners": ["example-org"], "repos": ["example-org/docs-web"]}
```

## 3. Cache und Rate-Limit

Jeder Tag wird in `merges-cache.json` gehalten: Ein abgelaufener Tag ist endgültig, heute wird nach 15 Minuten neu gefragt (`--refresh` fragt sofort). Die GitHub-Suche erlaubt 30 Aufrufe pro Minute, also werden die Aufrufe verteilt; am Limit hält der Lauf an, behält, was er gezählt hat, und sagt es. Eine Zahl, die nicht lesbar war, steht als `?` da.

## 4. Wenn gemergte Arbeit wartet

Welche gemergten Commits je Projekt noch nicht live sind: [was noch nicht veröffentlicht ist](https://deploycenter.app/de/anleitungen/was-noch-nicht-veroeffentlicht-ist/). Ein einzelner Commit: [ist mein Commit schon live?](https://deploycenter.app/de/anleitungen/ist-mein-commit-schon-live/) Wie oft und wie schnell ihr über Wochen ausliefert: [DORA-Kennzahlen aus deinen Deploys](https://deploycenter.app/de/anleitungen/dora-kennzahlen-aus-deinen-deploys/). Ein KI-Agent mit dem [MCP-Server](https://deploycenter.app/de/docs/integrations/mcp/) fragt mit `deploys_merges`.

## Fragen

### Warum UTC-Tage?

Die GitHub-Suche liest ein bloßes Datum als UTC-Tag, also nutzen Zählung und Cache dieselben Tage.

### Stimmt die Zahl auch über 1000 Pull Requests?

Ja. Gelesen wird nur die Gesamtzahl der Suche, nicht die Liste der Treffer, und die Gesamtzahl ist genau.

### Was zählt als live?

Ein Pull Request, der in einem Deploy steht, der gestartet und weder gescheitert noch abgebrochen oder zurückgerollt ist, einmal je Tag und Repo.
