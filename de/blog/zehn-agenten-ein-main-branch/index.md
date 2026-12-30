<!-- https://deploycenter.app/de/blog/zehn-agenten-ein-main-branch/ · 2026-12-30 · made by scripts/build-docs.py -->

# Zehn Agenten, ein main-Branch

Viele Claude-Code-Sessions in einem Repo machen drei stille Unordnungen: Pull Requests, die sich nicht mehr mergen lassen, lokale Checkouts weit hinter `main` und Arbeit in Worktrees, die niemand mehr öffnet. Ein Konflikt-Durchlauf, ein Checkout-Sync mit Rettung und ein Deploy am Tag halten Ordnung.

## Was schiefgeht

Eine Session in einem Repo ist einfach. Zehn Sessions im selben Repo, jede in ihrem eigenen Worktree oder in der Cloud, jede mit einem Pull Request, sind eine andere Aufgabe. Drei Dinge sammeln sich still an:

- **Konflikte.** Jeder Merge bewegt `main`, und die Pull Requests von vor einer Stunde lassen sich nicht mehr mergen. Jeder wartet darauf, dass jemand den Basis-Branch hineinmergt.
- **Veraltete Checkouts.** Der Haupt-Checkout auf deinem Mac bleibt auf dem Branch, auf dem er zuletzt war. Ein paar Tage später liegt er Hunderte Commits zurück, und die nächste lokale Session startet mit altem Code.
- **Liegengebliebene Arbeit.** Eine Session, die stehen blieb oder versehentlich archiviert wurde, lässt Änderungen im Worktree zurück, die niemand committet hat.

Und am Ende des Tages stehen dreißig Merges und, mit Auto-Deploy, dreißig Builds.

## 1. Ein Durchlauf hält Pull Requests mergebar

```
deploys prs                       # jeder offene Pull Request von dir und was ihn blockiert
deploys prs run --dry-run         # was ein Durchlauf tun würde
deploys prs set autoResolve on    # Konflikte lösen (Standard: aus)
deploys prs schedule on           # alle 5 Minuten ein Durchlauf
```

Ein Durchlauf mergt den Basis-Branch in jeden Pull Request mit Konflikt, in einem temporären Worktree. Schafft git das nicht allein, löst ein Claude ohne Oberfläche den Konflikt und lässt die Checks des Repos laufen; gepusht wird nur, wenn keine Markierung übrig ist und die Checks bestehen. Mit `autoMerge` mergt er die grünen. Beides bleibt aus, bis du es einschaltest. Mehr dazu: [viele Pull Requests konfliktfrei halten](https://deploycenter.app/de/anleitungen/pull-requests-konfliktfrei-halten-und-mergen/).

## 2. Checkouts auf origin halten und Liegengebliebenes retten

```
deploys repos status              # was jeder Checkout ist und was ein Sync täte
deploys repos sync --yes          # zurück auf origin, nur wo nichts verloren geht
deploys repos stranded            # Ordner mit Arbeit, die niemand committet oder gepusht hat
deploys repos rescue shop-web-wt --yes   # ein neuer Branch und ein Entwurfs-PR
```

`repos sync` bewegt einen Checkout nur, wenn dabei nichts verloren gehen kann; alles andere wird genannt und bleibt dir. `rescue` fasst den Ordner nie an: Es baut den Commit in einem temporären Index, pusht ihn als neuen Branch mit Entwurfs-PR und lehnt ab, wenn die Änderungen etwas enthalten, das wie ein Geheimnis aussieht. Mehr dazu: [lokale Checkouts auf origin/main halten](https://deploycenter.app/de/anleitungen/checkouts-auf-origin-main-halten-und-arbeit-retten/).

## 3. Einmal deployen, nicht je Merge

```
deploys sessions --summary        # heutige Cloud-Sessions: gestartet, mit PR, gemergt, live
deploys deploy-changed            # was gemergt und nicht live ist; startet nichts
deploys deploy-changed --when-green --yes   # ein Deploy je Projekt, CI grün
```

Mit Auto-Deploy aus kosten Merges nichts. Ein `deploy-changed` macht aus den Merges des Tages einen Build je Projekt, und `--when-green` nimmt nur Commits, deren CI bestanden hat. Nichts startet ohne `--yes` oder einen Klick.

## 4. Die Sessions ansehen, nicht nur den Code

`deploys control list` zeigt, welche Sessions auf diesem Mac hängen, auf dich warten oder eine Berechtigungsfrage stellen; `deploys local-sessions` ergänzt die Leerlaufzeit und dieselbe Aufgabe, die zweimal gestartet wurde. Die Leiste „Heute erledigt“ oben im Hauptfenster der Mac-App listet die Desktop-Sessions, die heute fertig wurden. Dort fällt eine stehengebliebene Session auf, bevor ihr Worktree vergessen ist. Siehe [viele Claude-Code-Sessions im Blick behalten](https://deploycenter.app/de/anleitungen/claude-code-sessions-im-blick/).

## Fragen

### Mergt oder deployt irgendetwas davon von selbst?

Nur, was du einschaltest. Der Pull-Request-Durchlauf löst und mergt nur mit `autoResolve` und `autoMerge`, und `deploy-changed` startet nichts ohne `--yes`.

### Braucht das einen API-Schlüssel für Claude?

Nein. Konfliktlösungen laufen mit dem eigenen Login der Claude-Code-CLI, eingeschränkt, sodass die Claude-Einstellungen und MCP-Server des Repos nicht gelten.

### Kann eine Rettung private Arbeit veröffentlichen?

Bei einem öffentlichen Repo sagt sie das vor dem Push, und der automatische Modus rettet nie in ein öffentliches Repo.
