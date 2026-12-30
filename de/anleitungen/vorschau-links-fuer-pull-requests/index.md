<!-- https://deploycenter.app/de/anleitungen/vorschau-links-fuer-pull-requests/ · 2026-12-30 · made by scripts/build-docs.py -->

# Vorschau-Links eines Pull Requests, alle Projekte

`deploys preview-links --pr 42` listet die Vorschau-Adresse jedes Projekts für einen Pull Request, fertig zum Einfügen. `deploys review-queue` zeigt die offenen Pull Requests mit fertiger Vorschau und `deploys stale-previews` die Vorschauen, die niemand mehr braucht. Alle drei lesen nur.

## 1. Die Vorschauen eines Pull Requests

```
deploys preview-links --pr 42
deploys preview-links --branch feature/checkout
deploys preview-links --pr 42 --markdown   # für den Pull Request
deploys preview-links                      # neueste Vorschau je Projekt
deploys preview-links --all                # jede Vorschau eines Anbieters
```

Ein Frontend bei Vercel und eine Doku bei Netlify, gebaut aus demselben Pull Request, stehen zusammen (erfundene Projekte und Adressen; die Ausgabe ist englisch):

```
Previews of PR #42 (2):
  shop-web (vercel)  PR #42  feature/checkout  2h ago
    https://preview-42.shop-web.example
  shop-docs (netlify)  PR #42  feature/checkout  2h ago
    https://preview-42.shop-docs.example
```

Gefragt werden die Anbieter mit Vorschauen: Vercel, Netlify, Cloudflare Pages und Firebase-Preview-Channels.

## 2. Was bereit zum Review ist

`deploys review-queue` fragt GitHub nach den offenen Pull Requests der Repos deiner Projekte und setzt die fertigen Vorschauen darunter, neueste zuerst:

```
deploys review-queue
deploys review-queue --no-drafts
deploys review-queue --all        # auch Pull Requests ohne fertige Vorschau
deploys review-queue --markdown
```

```
Review queue (2):
  acme/shop#42  Checkout: new payment form  by dev-one
    shop-web (vercel)  https://preview-42.shop-web.example
  acme/shop#40  Search: faster filters  [draft]  by dev-two
    shop-web (vercel)  https://preview-40.shop-web.example
```

Füg die Markdown-Fassung in den Chat ein, in dem nach Reviews gefragt wird, und wer reviewt, klickt sich durch.

## 3. Vorschauen zum Aufräumen

Eine Vorschau, deren Pull Request gemergt oder geschlossen ist oder die 14 Tage niemand anfasste, während ihr Pull Request nicht offen ist, kann weg:

```
deploys stale-previews
deploys stale-previews --days 30
```

```
Previews to tidy up (2):
  shop-web (vercel)  feature/old-banner  PR #31 is merged
    https://preview-31.shop-web.example
  shop-docs (netlify)  untouched since 23d ago
    https://preview-27.shop-docs.example
Nothing was deleted: tidy them up in each host's dashboard (Firebase: firebase hosting:channel:delete).
```

Es löscht nichts. Entferne die, die du nicht brauchst, im Dashboard des Anbieters.

## 4. In der Mac-App und für Agenten

Die Befehlspalette der Mac-App (⌘K) hat „Vorschau-Links kopieren (Markdown)“ und „Review-Liste kopieren (Markdown)“. Ein KI-Agent mit dem [MCP-Server](https://deploycenter.app/de/docs/integrations/mcp/) fragt mit `deploys_preview_links`, `deploys_review_queue` und `deploys_stale_previews`.

## Fragen

### Starten diese Befehle einen Deploy oder löschen sie eine Vorschau?

Nein. Sie lesen bei den Anbietern und GitHub und zeigen an. Nichts startet einen Build, einen Deploy oder einen Rollback ohne Klick oder einen Befehl mit `--yes`, und nichts hier löscht eine Vorschau.

### Warum fehlt mein Anbieter?

Gefragt werden nur Anbieter, die Vorschauen je Pull Request oder Branch aufheben: Vercel, Netlify, Cloudflare Pages und Firebase-Preview-Channels.

### Warum bleibt die Review-Liste leer?

Sie braucht `gh`, angemeldet, und Repos bei GitHub. Ein Pull Request ohne fertige Vorschau erscheint nur mit `--all`.

### Gibt es JSON?

Ja. Jeder Befehl nimmt `--json` für ein Skript.
