<!-- https://deploycenter.app/de/anleitungen/scheitern-grosse-pull-requests-oefter/ · 2026-12-30 · made by scripts/build-docs.py -->

# Scheitern große Pull Requests öfter? Miss es an deinen Deploys

`deploys pr-size` nimmt die Builds der letzten 30 Tage, die ihre Pull Requests im Deploy-Journal genannt haben, fragt GitHub, wie groß jeder Pull Request war, und sortiert sie in S (unter 50 Zeilen), M (unter 400), L (unter 1000) und XL. Je Größe zeigt es, wie viele Builds fehlschlugen. Wenn die größten öfter scheitern als die kleinsten, sagt es das. Es liest nur.

## 1. Aufrufen

```
deploys pr-size
deploys pr-size --days 90
deploys pr-size --project shop-web
deploys pr-size --top 0      # jeder Pull Request, größte zuerst
deploys pr-size --json
```

Die Antwort sieht so aus (erfundene Repos und Zahlen; die Ausgabe ist englisch):

```
Pull requests behind the builds, last 30 days: 42

  S   under 50 lines   18 PRs, 20 builds, 5% failed
  M   50 to 399        15 PRs, 17 builds, 12% failed
  L   400 to 999       6 PRs, 7 builds, 29% failed
  XL  1000 or more     3 PRs, 4 builds, 50% failed

  XL pull requests failed 50% of their builds, S ones 5%: smaller pull requests ship more safely.

Median size per repo:
  acme/shop  120 lines over 30 PRs
  acme/docs  35 lines over 12 PRs

Biggest:
  acme/shop#412  1840 lines, 37 files  XL  2 of 2 builds failed  Move checkout to the new API
```

## 2. Wie es zählt

Ein Deploy, den Deploy Center startet, schreibt die Pull Requests, die er mitnimmt, ins Journal (was `deploys shipped` zeigt). Jeder dieser Pull Requests bekommt das Ergebnis dieses Builds: Einer, der in einem fehlgeschlagenen Build steckte, zählt als fehlgeschlagen. Die Größe ist hinzugefügte plus gelöschte Zeilen und die Zahl der Dateien, einmal je Pull Request bei GitHub gefragt und behalten, weil sich ein gemergter Pull Request nicht mehr ändert.

Das Urteil vergleicht die kleinste und die größte Größe mit mindestens drei Builds. Mit weniger Builds gibt es kein Urteil: Eine Handvoll Builds beweist nichts.

## 3. Was du damit machst

Wenn XL-Pull-Requests deutlich öfter scheitern, teil sie auf: ein Pull Request je Änderung, ein Refactoring getrennt von dem Feature, das es braucht. Der Median je Repo zeigt, wo Pull Requests wachsen. Die Liste der größten nennt die, die du dir ansehen solltest. Der übliche Weg, sie klein zu halten, ist ein Feature-Flag, damit halb fertige Arbeit ausgeschaltet gemergt werden kann.

## 4. In der Mac-App und für Agenten

In der Mac-App hat das Kosten-Fenster eine Karte „Größe der Pull Requests“ mit den vier Größen und dem Urteil. Ein KI-Agent mit dem [MCP-Server](https://deploycenter.app/de/docs/integrations/mcp/) fragt mit `deploys_pr_size`.

## Fragen

### Ändert deploys pr-size etwas?

Nein. Es liest das Journal und GitHub und zeigt an. Es startet keinen Build, keinen Deploy und keinen Rollback.

### Warum findet es keine Pull Requests?

Nur Builds, die Deploy Center startet (`deploy` und `deploy-changed`), schreiben ihre Pull Requests ins Journal. Builds, die ein Anbieter bei einem Push selbst gestartet hat, stehen nicht darin.

### Was braucht es?

Für die Größen die GitHub-Kommandozeile `gh`, angemeldet, mit Zugriff auf die Repos.
