<!-- https://deploycenter.app/de/anleitungen/build-minuten-pro-pull-request/ · 2026-12-30 · made by scripts/build-docs.py -->

# Was jeder Pull Request an Build-Minuten kostet

`deploys cost-per-pr` zählt die Build-Minuten hinter jedem Pull Request der letzten 30 Tage zusammen, fehlgeschlagene Builds inklusive, und versieht sie mit einem Preis, wenn du einen gesetzt hast. Die teuersten Pull Requests kommen zuerst, so siehst du, welche Änderung die Builder beschäftigt hat.

## 1. Aufrufen

```
deploys cost-per-pr                  # die letzten 30 Tage, die zehn teuersten
deploys cost-per-pr --days 90 --top 0  # jeder Pull Request
deploys cost-per-pr --project shop-web
deploys cost-per-pr --json
```

Die Antwort sieht so aus (erfundene Pull Requests; die Ausgabe ist englisch):

```
Builds behind 12 pull requests, last 30 days: 84 min · $0.67
  per pull request: 7 min · $0.06
  builds that name no pull request: 3, 11 min

  acme/shop#118  21 min · $0.17  3 builds (1 failed)  Checkout: new payment form
  acme/shop#121  15 min · $0.12  2 builds  Search: faster filters
  acme/shop#109  9 min · $0.07  1 build  Fix typo in footer
```

## 2. Wie es zählt

Startet Deploy Center einen Deploy, schreibt es die Pull Requests, die dieser Deploy live bringt, in sein Journal (`deploys shipped` listet sie). Endet der Build, bekommt das Journal seine Dauer. `cost-per-pr` teilt die Sekunden jedes Builds gleichmäßig auf die Pull Requests auf, die er mitnahm:

- Ein fehlgeschlagener Build zählt mit: Er kostete dieselben Minuten.
- Ein Build, der keinen Pull Request nennt, etwa ein Redeploy, wird getrennt gezählt.
- Nur Deploys, die über Deploy Center liefen, stehen im Journal. Ein Build, den ein Anbieter bei jedem Push selbst startete, nicht.

## 3. Einen Preis setzen

Aus Minuten wird Geld mit deinem Preis einer Build-Minute. Setz ihn einmal je Anbieter:

```
deploys price set vercel 0.008
deploys price set render 0.01
```

Die Umgebungsvariable `DEPLOYS_VERCEL_USD_PER_MIN` tut dasselbe für einen Aufruf. Vercel und Render können einen Preis haben. Lief ein Build auf einem Anbieter ohne Preis, ist die Liste stattdessen nach Minuten sortiert, und die Antwort sagt, wie du einen setzt.

## 4. Bei den teuersten ansetzen

Ein Pull Request mit vielen Builds wurde meist in mehreren Schritten deployt oder schlug unterwegs ein paarmal fehl. Zwei Dinge helfen:

- Deploye einmal am Tag, was sich geändert hat, statt nach jedem Merge, siehe [täglicher Deploy nach Zeitplan](https://deploycenter.app/de/anleitungen/taeglicher-deploy-nach-zeitplan/).
- Lass einen fehlgeschlagenen Build vor dem nächsten Versuch fixen, siehe [fehlgeschlagene Builds mit Claude fixen](https://deploycenter.app/de/anleitungen/fehlgeschlagene-builds-mit-claude-autofix/).

Die Mac-App zeigt die fünf teuersten Pull Requests im Kosten-Fenster. Ein KI-Agent mit dem [MCP-Server](https://deploycenter.app/de/docs/integrations/mcp/) fragt mit `deploys_cost_per_pr`.

## Fragen

### Startet deploys cost-per-pr einen Deploy?

Nein. Es liest das Journal auf deinem Mac und zeigt an. Nichts startet einen Build, einen Deploy oder einen Rollback ohne Klick oder einen Befehl mit `--yes`.

### Sind die Kosten meine Rechnung?

Nein, eine Schätzung: Build-Minuten mal dein Preis einer Minute. `deploys forecast` liest stattdessen die Vercel-Rechnung dieses Monats.

### Warum nennt kein Build einen Pull Request?

Die Deploys des Zeitraums liefen nicht über `deploy` oder `deploy-changed`, die die Pull Requests ins Journal schreiben.

### Fragt es einen Anbieter oder GitHub?

Nein. Alles kommt aus dem Journal, es geht also auch offline.
