<!-- https://deploycenter.app/de/anleitungen/was-noch-nicht-veroeffentlicht-ist/ · 2026-12-30 · made by scripts/build-docs.py -->

# Was noch nicht veröffentlicht ist, über alle Repos

`deploys unreleased` vergleicht den Standard-Branch jedes Repos deiner Projekte mit seinem neuesten GitHub-Release, sonst seinem neuesten Tag. Es zeigt, wie viele Commits danach kamen, seit wann, die neuesten Titel und die Pull Requests darunter, die meisten Commits zuerst. Ein Repo ohne Release und ohne Tag wird als nie veröffentlicht genannt. Es taggt und veröffentlicht nichts.

## 1. Aufrufen

```
deploys unreleased
deploys unreleased --min 10        # nur Repos mit 10 Commits oder mehr
deploys unreleased --repo acme/shop
deploys unreleased --markdown      # eine Tabelle fürs Team
deploys unreleased --json
```

Die Antwort sieht so aus (erfundene Repos und Commits; die Ausgabe ist englisch):

```
Since the last release, most commits first:
  acme/shop  14 commits on main since v2.3.0 (19 days ago), 9 pull requests
    a1b2c3d  Checkout: round the cart total once (#412)
    d4e5f6a  Search: keep the filters on back (#409)
    0f1e2d3  Bump the image library (#407)
    9a8b7c6  Orders: export as CSV (#405)
    5d4c3b2  Fix the date in the receipt mail (#401)
    … https://github.com/acme/shop/compare/v2.3.0...main
  acme/docs  2 commits on main since v1.8 (4 days ago)
    7e6d5c4  Typo in the install page
    3c2b1a0  New page: webhooks
Never released (no release, no tag): acme/tools
```

## 2. Wie es zählt

Für jedes GitHub-Repo deiner Projekte, oder jedes `--repo`, das du nennst, fragt es `gh` nach dem neuesten Release, sonst dem neuesten Tag, und vergleicht ihn mit dem Standard-Branch. Die Pull Requests kommen aus den Titeln von Merge- und Squash-Commits, die auf `(#123)` enden.

Ein Release ist kein Deploy: Viele Webprojekte deployen jeden Merge und taggen nie. Für sie ist „nie veröffentlicht“ normal, und [ist mein Commit schon live?](https://deploycenter.app/de/anleitungen/ist-mein-commit-schon-live/) ist die bessere Frage. Der Befehl ist für Bibliotheken, Apps und Dienste, die in Versionen ausgeliefert werden.

## 3. Release Notes daraus machen

`--markdown` gibt eine Tabelle zum Einfügen in ein Issue oder einen Chat. Die Commit-Titel sind ein Anfang für die Release Notes; der Vergleichslink unter jedem Repo zeigt die ganze Liste. Deploy Center taggt nicht: Wenn du so weit bist, erstellst du das Release selbst, zum Beispiel:

```
gh release create v2.4.0 --generate-notes
```

## 4. In der Mac-App und für Agenten

In der Mac-App hat die Befehlspalette „Unveröffentlichtes kopieren (Markdown)“. Ein KI-Agent mit dem [MCP-Server](https://deploycenter.app/de/docs/integrations/mcp/) fragt mit `deploys_unreleased`; er liest, er taggt nicht.

## Fragen

### Taggt oder veröffentlicht deploys unreleased etwas?

Nein. Es liest Releases, Tags und Commits und zeigt an. Nichts wird getaggt, veröffentlicht oder deployt.

### Was braucht es?

Die GitHub-Kommandozeile `gh`, angemeldet, mit Zugriff auf die Repos.

### Warum ist mein Repo nie veröffentlicht?

Es hat kein GitHub-Release und keinen Tag. Viele Webprojekte deployen jeden Merge ohne; das ist in Ordnung.

### Welchen Tag nimmt es, wenn es kein Release gibt?

Den neuesten Tag, den GitHub für das Repo auflistet.
