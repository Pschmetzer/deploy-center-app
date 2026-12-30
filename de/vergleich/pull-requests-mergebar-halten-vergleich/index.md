<!-- https://deploycenter.app/de/vergleich/pull-requests-mergebar-halten-vergleich/ · 2026-12-30 · made by scripts/build-docs.py -->

# Pull Requests mergebar halten: Auto-Merge, Merge Queue oder deploys prs

GitHubs Auto-Merge mergt einen Pull Request, sobald Checks und Reviews bestehen, und eine Merge Queue testet ihn zusammen mit denen davor, damit `main` grün bleibt. Keins von beiden löst einen Merge-Konflikt: Das bleibt bei einem Menschen. `deploys prs` löst auch Konflikte, mit Claude, wenn git es nicht schafft, über alle deine Repos, läuft aber auf deinem Mac und ist aus, bis du es einschaltest.

## Nebeneinander

|  | GitHub-Auto-Merge | GitHub-Merge-Queue | `deploys prs` |
| --- | --- | --- | --- |
| Löst einen Merge-Konflikt | Nein | Nein: Ein Pull Request mit Konflikt kommt nicht in die Queue | Ja: erst git, dann ein Claude ohne Oberfläche in einem temporären Worktree; gepusht nur ohne Konfliktmarkierung und mit bestandenen Checks |
| Branches, die zurückliegen | „Update branch“, ein Klick je Pull Request | Gegen die neueste Basis und die Pull Requests davor getestet | Lässt GitHub sie aktualisieren, bei jedem Durchlauf |
| Mergt grüne Pull Requests | Ja, jeden, für den du es einschaltest | Ja, in der Reihenfolge der Queue | Mit `prs set autoMerge on` |
| Hält main grün | Jeder Pull Request wird allein geprüft | Ja: jeder wird mit denen davor getestet | Jeder Pull Request wird allein geprüft |
| Läuft wo | GitHub | GitHub, mit CI, die auf den Branches der Queue läuft | Dein Mac (ein Durchlauf alle 5 Minuten); was hier scheitert, kann an eine Claude-Routine in der Cloud gehen |
| Einrichtung | In den Repo-Einstellungen erlauben, dann je Pull Request | Eine Branch-Regel oder ein Ruleset und CI für das Ereignis `merge_group` | Keine je Repo: Eine Suche deckt alle deine offenen Pull Requests ab; standardmäßig aus |

## Was du nimmst

- **Wenige Pull Requests, die selten kollidieren:** Auto-Merge reicht. Einschalten, und er mergt, wenn die Checks bestehen.
- **Ein vielbenutzter gemeinsamer main-Branch, der grün bleiben muss:** eine Merge Queue. Sie braucht CI, die für die Branches der Queue läuft, und Konflikte gehen weiter an den Autor zurück.
- **Viele Agenten, die in vielen Repos Pull Requests öffnen:** `deploys prs`. Es löst die Konflikte, die die anderen liegen lassen, und sein [Speed-Modus](https://deploycenter.app/de/anleitungen/rueckstau-von-hunderten-pull-requests-abarbeiten/) arbeitet einen Rückstau ab. Einrichten mit der Anleitung, [Pull Requests konfliktfrei zu halten](https://deploycenter.app/de/anleitungen/pull-requests-konfliktfrei-halten-und-mergen/).

**Sie arbeiten zusammen.** `deploys prs` kann Konflikte lösen und das Mergen Auto-Merge oder der Queue überlassen: `autoResolve` einschalten, `autoMerge` aus lassen.

## Fragen

### Ersetzt deploys prs eine Merge Queue?

Nein. Eine Merge Queue testet Pull Requests zusammen, bevor sie main erreichen; `deploys prs` prüft jeden allein. Nutz es, um Konflikte zu lösen, und lass die Queue mergen.

### Mergt deploys prs standardmäßig etwas?

Nein. Lösen und Mergen sind zwei Schalter, `autoResolve` und `autoMerge`, beide aus, bis du sie einschaltest.

### Welches Claude löst die Konflikte?

Das eigene Login der Claude-Code-CLI auf deinem Mac, eingeschränkt, sodass die Claude-Einstellungen und MCP-Server des Repos nicht gelten. Ein API-Schlüssel ist nicht nötig.
