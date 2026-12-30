<!-- https://deploycenter.app/de/anleitungen/checkouts-auf-origin-main-halten-und-arbeit-retten/ · 2026-12-30 · made by scripts/build-docs.py -->

# Lokale Checkouts auf origin/main halten und liegengebliebene Arbeit retten

`deploys repos sync` bringt jeden lokalen Checkout wieder auf `origin/main`: ein Fast-Forward auf main, zurück auf main von einem gemergten Branch, und alte Worktrees werden entfernt. Ein Checkout mit nicht committeten Änderungen oder eigenen Commits wird nie angefasst. `deploys repos stranded` findet Arbeit, die eine gestoppte Session liegen ließ, und `rescue` pusht sie in einen Draft-Pull-Request, ohne den Ordner anzufassen.

## 1. Die Checkouts aufholen

```
deploys repos status            # fetch, dann was jeder Checkout ist und was ein Sync täte
deploys repos sync --yes        # machen (ohne --yes: derselbe Bericht)
deploys repos schedule on       # alle 30 Minuten und beim Anmelden, mit niedriger Priorität
```

In der Mac-App: Deploy-Menü → **Repo-Pflege …**, mit **Jetzt pflegen** und dem Schalter für den Zeitplan. Die Repos kommen aus `~/.config/deploys/repos.json` (Wurzeln, weitere Repos, Namen zum Auslassen).

## 2. Was es tut und was nicht

- Auf main und zurück: `git merge --ff-only`, nie ein Merge-Commit.
- Auf einem gemergten Branch: zurück auf main, und der Branch wird gelöscht; sein Commit steht im Journal, also holt `git branch <name> <commit>` ihn zurück.
- Nicht committete Änderungen, unversionierte Dateien, ein laufender Merge oder Rebase oder ein lokales main mit eigenen Commits: nie angefasst, als „braucht dich“ gezeigt.
- Auch in Ruhe gelassen: ein Checkout, der in der letzten Stunde benutzt wurde, und ein Update, das eine ignorierte Datei wie eine lokale `.env` überschreiben würde. Git-Hooks bleiben aus, also startet nichts `npm install`.

## 3. Liegengebliebene Arbeit retten

```
deploys repos stranded                  # Ordner mit nicht committeter Arbeit oder Commits auf keinem Remote
deploys repos rescue ~/Code/shop-web     # was eine Rettung pushen würde
deploys repos rescue ~/Code/shop-web --yes   # ein neuer Branch und ein Draft-Pull-Request
```

Eine Rettung baut den Commit in einem temporären Index und pusht ihn als neuen Branch, nie mit Force; der Ordner selbst wird nicht geändert. Sie lehnt ab und nennt die Dateien, wenn die Änderungen eine geheim aussehende Datei, etwas wie ein Token, eine Datei über 5 MB oder mehr als 300 Dateien enthalten. Sie sagt, wenn das Repo öffentlich ist. In der Menüleiste listet „Liegengebliebene Arbeit“ die Ordner und fragt vor jedem Push.

## 4. Das wöchentliche Aufräumen

```
deploys repos clean              # was ginge und wie viel Platz es frei macht
deploys repos clean schedule on  # sonntags um 04:00
```

Es entfernt Worktrees, deren Branch gemergt oder weg ist, ohne `--force`. Ist die automatische Rettung an, läuft sie zuerst, damit nichts Liegengebliebenes verloren geht.

## Fragen

### Kann ein Sync meine Änderungen verlieren?

Nein. Ein Checkout mit nicht committeten Änderungen, unversionierten Dateien oder eigenen Commits wird nur gemeldet.

### Fasst es die Worktrees der Claude-App an?

`repos sync` überlässt `.claude/worktrees` der Claude-App. Das wöchentliche `repos clean` entfernt nur die, deren Branch gemergt oder weg ist.

### Kann die Rettung von selbst laufen?

Erst nach `deploys repos rescue schedule on`. Dann rettet sie Ordner archivierter Sessions oder solche, die 24 Stunden unberührt sind, nie ein öffentliches Repo.
