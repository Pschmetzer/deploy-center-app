<!-- https://deploycenter.app/de/anleitungen/alte-branches-zum-loeschen-finden/ · 2026-12-30 · made by scripts/build-docs.py -->

# Alte Branches zum Löschen finden, über alle Repos

`deploys stale-branches` vergleicht jeden Branch der Repos deiner Projekte mit dem Standard-Branch. Es listet die gemergten (kein Commit, der dem Standard-Branch fehlt) und die, deren letzter Commit älter als 90 Tage ist, gemergte zuerst. Der Standard-Branch, geschützte Branches und Branches mit offenem Pull Request bleiben draußen. Es löscht nichts.

## 1. Aufrufen

```
deploys stale-branches
deploys stale-branches --days 180
deploys stale-branches --repo acme/shop
deploys stale-branches --markdown     # eine Liste für ein Issue
deploys stale-branches --json
```

Die Antwort sieht so aus (erfundene Repos und Branches; die Ausgabe ist englisch):

```
Branches to clean up: 3 merged, 2 untouched for 90 days or more
  acme/shop  (default main)
    fix/cart-rounding  merged, last commit 41 days ago
    feat/new-checkout  merged, last commit 12 days ago
    try/redis-cache  6 commits not merged, last commit 203 days ago
    https://github.com/acme/shop/branches/stale
  acme/docs  (default main)
    docs/old-api  merged, last commit 95 days ago
    spike/search  2 commits not merged, last commit 130 days ago
    https://github.com/acme/docs/branches/stale
Nothing was deleted; delete on GitHub or with git push origin --delete <branch>.
```

## 2. Wie es entscheidet

Für jedes GitHub-Repo deiner Projekte, oder jedes `--repo`, das du nennst, liest es die Branches mit `gh` (bis zu 300) und vergleicht jeden mit dem Standard-Branch.

- **Gemergt**: Der Branch hat keinen Commit, der dem Standard-Branch fehlt. Ein per Squash gemergter Branch gilt danach nicht als gemergt, weil seine eigenen Commits den Standard-Branch nie erreichen; er erscheint, sobald er alt ist.
- **Alt**: Sein letzter Commit ist älter als `--days` (90), mit Commits, die nie gemergt wurden. Sieh vor dem Löschen hin: Er kann Arbeit enthalten, die jemand zurückhaben will.

Ein Vergleich bleibt in `stale-branches-cache.json`, solange der Branch auf denselben Commit zeigt, also ist der nächste Lauf schnell.

## 3. Selbst löschen

Deploy Center löscht nie einen Branch. Lösch in GitHubs eigener Liste (der Link unter jedem Repo) oder im Terminal:

```
git push origin --delete fix/cart-rounding
```

GitHub kann den Branch eines gemergten Pull Requests selbst löschen: Settings → General → „Automatically delete head branches“. Alte Vorschau-Deploys gelöschter Branches behandelt [Vorschau-Links für Pull Requests](https://deploycenter.app/de/anleitungen/vorschau-links-fuer-pull-requests/).

## 4. In der Mac-App und für Agenten

In der Mac-App hat die Befehlspalette „Aufzuräumende Branches kopieren (Markdown)“. Ein KI-Agent mit dem [MCP-Server](https://deploycenter.app/de/docs/integrations/mcp/) fragt mit `deploys_stale_branches`; er kann auflisten, nie löschen.

## Fragen

### Löscht deploys stale-branches Branches?

Nein. Es liest und listet. Löschen ist deine Sache, auf GitHub oder mit `git push origin --delete`.

### Was braucht es?

Die GitHub-Kommandozeile `gh`, angemeldet, mit Zugriff auf die Repos.

### Warum fehlt ein Branch mit offenem Pull Request?

Branches mit offenem Pull Request sind in Gebrauch und bleiben draußen, wie der Standard-Branch und geschützte Branches.

### Warum steht ein per Squash gemergter Branch als nicht gemergt da?

Ein Squash-Merge macht einen neuen Commit, also erreichen die eigenen Commits des Branches den Standard-Branch nie. Sieh im Pull Request nach: Wurde er gemergt, kann der Branch weg.
