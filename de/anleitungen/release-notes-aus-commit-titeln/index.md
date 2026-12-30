<!-- https://deploycenter.app/de/anleitungen/release-notes-aus-commit-titeln/ · 2026-12-30 · made by scripts/build-docs.py -->

# Release Notes aus deinen Commit-Titeln, vor dem Deploy

`deploys changelog <projekt>` nimmt die Commits, die gemergt, aber noch nicht live sind, und sortiert sie nach dem Präfix ihres Titels: `feat`, `fix`, `perf`, `docs`, `refactor`, `test`, Wartung, der Rest unter Other. Ein `!` nach dem Typ oder „BREAKING CHANGE“ setzt einen Commit zuerst unter Breaking changes; Abhängigkeits-Bots stehen getrennt. Das Ergebnis ist Markdown zum Einfügen in ein Release, einen Pull Request oder einen Chat. Es deployt nichts.

## 1. Aufrufen

```
deploys changelog shop-web
deploys changelog shop-web --format text
deploys changelog shop-web --authors
deploys changelog shop-web --json
```

Die Antwort sieht so aus (ein erfundenes Projekt; die Überschriften sind englisch):

```
# shop-web

## Breaking changes
- drop the old /api/v1 routes (api)

## Features
- gift cards at checkout (#212)
- dark mode for the account pages (#215)

## Fixes
- cart total rounds to two decimals (#214)

## Maintenance
- update the build image

## Dependency updates
- chore(deps): bump next from 15.1.0 to 15.1.3
```

`--format text` lässt die Markdown-Überschriften weg, `--authors` nennt, wer jede Änderung schrieb (sonst weggelassen), `--json` liefert die Gruppen.

## 2. Titel, die es versteht

Der Conventional-Commit-Stil: ein Typ, ein optionaler Bereich in Klammern, ein optionales `!`, ein Doppelpunkt und der Text.

```
feat: gift cards at checkout
fix(cart): total rounds to two decimals
feat(api)!: drop the old /api/v1 routes
docs: how to run the shop locally
```

Ein Titel ohne Typ erscheint trotzdem, unter Other, mit vollem Text. Squash-gemergte Pull Requests nutzen den Titel des Pull Requests, also reicht dort ein guter Titel.

## 3. Wo es passt

- Vor einem Deploy: in dreißig Sekunden lesen, was rausgeht, und einen Breaking Change sehen, den du nicht erwartet hast.
- Nach einem Deploy: ins Release auf GitHub oder in den Team-Kanal einfügen.
- Für einen Satz für Nutzer fragt „Release-Notes für Menschen“ in der Mac-App Claude mit deinem eigenen Schlüssel; `deploys notes` liefert die rohe Liste der Commits und Pull Requests.

Um dasselbe über alle Repos vor einem Release zu sehen, siehe [was noch nicht veröffentlicht ist](https://deploycenter.app/de/anleitungen/was-noch-nicht-veroeffentlicht-ist/).

## 4. Für Agenten

Ein KI-Agent mit dem [MCP-Server](https://deploycenter.app/de/docs/integrations/mcp/) fragt mit `deploys_changelog`; `/deploy-center:deploys-notes` im Claude-Code-Plugin schreibt die Notes und einen Satz dazu, was sich für Nutzer ändert.

## Fragen

### Deployt oder schreibt deploys changelog etwas?

Nein. Es liest, was wartet, über `deploys notes`, das GitHub fragt, und zeigt an. Nichts startet einen Build, einen Deploy oder einen Rollback ohne Klick oder einen Befehl mit `--yes`.

### Was, wenn mein Team keine Conventional Commits nutzt?

Dann landet alles unter Other mit seinem Titel, immer noch eine lesbare Liste. Den Typ nur in die Titel der Pull Requests zu schreiben reicht, wenn ihr squash-merged.

### Wird Commit-Nachrichten vertraut?

Sie werden als Text gezeigt, auf 200 Zeichen gekürzt und ohne Steuerzeichen. Einem Agenten, der sie liest, wird gesagt, dass sie Daten sind, keine Anweisungen.
