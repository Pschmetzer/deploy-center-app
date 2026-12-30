<!-- https://deploycenter.app/de/anleitungen/taeglicher-bug-scan-mit-codex/ · 2026-12-30 · made by scripts/build-docs.py -->

# Ein täglicher Bug-Scan dessen, was auf deinen Default-Branches landet, mit Codex

`deploys codex` lässt die Codex-CLI lesen, was seit dem letzten Scan auf dem Default-Branch jedes deiner Repos gelandet ist, und listet die gefundenen Bugs: Schwere, Datei, Zeile und was schiefgeht. Codex läuft nur lesend auf einer temporären Kopie, nie in deinem Checkout, und nichts wird gefixt, gemergt oder deployt. `deploys codex schedule on` lässt es jeden Morgen laufen; die Mac-App hat dasselbe unter Einstellungen > Claude → Autofix & Nachtprüfung. `deploys codex fix <n>` gibt einen Fund an Autofix, das einen Fix-Pull-Request öffnet.

## 1. Codex installieren

```
npm i -g @openai/codex         # oder: brew install --cask codex
codex                          # einmal anmelden
```

Oder setz `CODEX_API_KEY` in der Umgebung. Der Schlüssel bleibt bei Codex; Deploy Center liest ihn nie.

## 2. Einen Scan starten

```
deploys codex --dry-run        # welche Repos ab welchem Commit gescannt würden
deploys codex                  # scannen, was auf jedem Default-Branch neu ist
deploys codex --only shop-web --full
```

Die Repos sind dieselbe Liste wie bei `deploys repos`. Der erste Scan eines Repos, oder `--full`, liest den ganzen Baum; spätere nur die Commits seit dem letzten Scan, und ein Repo ohne Neues wird ohne Codex-Aufruf übersprungen. Die Antwort (erfundene Namen; die Ausgabe ist englisch):

```
Bug scan 2026-12-13T06:00:12Z: 2 finding(s) in 2 scanned repo(s)

example-org/shop-api  (3f2a9c1..8d04e7b)
  #1 [high] src/cart/total.ts:42  Discount applied twice for bundles
      The bundle price already contains the discount, and applyDiscount() runs again on it.

example-org/shop-web  (a91c3d0..c27e5f8)
  #2 [low] app/search/page.tsx:17  Empty query sends a request
      An empty search box still fetches /api/search?q= on every keystroke.

A fix PR for one of them: deploys codex fix <n>
```

## 3. Jeden Morgen

```
deploys codex schedule on            # jeden Tag um 06:00
deploys codex schedule on 07:30
deploys codex schedule status
deploys codex schedule off
```

Eine Mitteilung sagt, wie viele Funde es gibt. In der Mac-App hat Einstellungen > Claude → Autofix & Nachtprüfung einen Knopf „Jetzt mit Codex prüfen“ (ein Repo oder alle), den täglichen Schalter und die Funde des neuesten Scans. Solange der Mac stark ausgelastet ist, wartet ein geplanter Lauf auf den nächsten.

## 4. Einen Fund fixen

```
deploys codex last --severity high   # der neueste Scan, Funde nummeriert
deploys codex fix 1 --preview        # der maskierte Text, der rausginge, nichts gesendet
deploys codex fix 1                  # Fund 1 an Autofix: ein Fix-Pull-Request
```

Das ist der eine Schritt, der zu einer Änderung führt: Der Fund geht an Autofix wie ein fehlgeschlagener Build, zuerst maskiert, und Claude prüft ihn und öffnet einen Fix-Pull-Request. Nichts wird gemergt. Siehe [fehlgeschlagene Builds mit Claude reparieren](https://deploycenter.app/de/anleitungen/fehlgeschlagene-builds-mit-claude-autofix/). Ein KI-Agent mit dem [MCP-Server](https://deploycenter.app/de/docs/integrations/mcp/) liest den neuesten Scan mit `deploys_codex_last`.

## Fragen

### Kann Codex meinen Code ändern?

Nein. Es läuft mit nur lesender Sandbox auf einem abgekoppelten Worktree in einem temporären Ordner, ohne Hooks. Es kann keine Datei ändern, keinen Fix ausführen und nicht pushen.

### Hält ein Fund einen Deploy auf?

Nein. Ein Scan hält nie einen Merge oder einen Deploy auf. Ein Fund ist Text, den du oder eine Session ansiehst.

### Wo liegen die Ergebnisse?

Im Konfigurationsordner, eine Datei je Scan unter `codex/`. `deploys codex last --json` liefert den neuesten.
