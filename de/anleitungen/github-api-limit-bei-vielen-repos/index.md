<!-- https://deploycenter.app/de/anleitungen/github-api-limit-bei-vielen-repos/ · 2026-12-30 · made by scripts/build-docs.py -->

# GitHubs API-Limit bei vielen Repos: was Deploy Center verbraucht

GitHub erlaubt je Login eine feste Zahl API-Aufrufe pro Stunde. Deploy Center liest jeden Branch-Kopf mit dem ETag der letzten Antwort, und ein unveränderter Branch kommt als `304 Not Modified` zurück, was GitHub nicht zählt. Unter 1000 übrigen Aufrufen liest es drei Repos gleichzeitig statt acht. Unter 300 liest es nur die Branch-Köpfe und lässt Vergleiche und offene Pull Requests weg, bis die Stunde neu beginnt. `deploys github-budget` zeigt, was übrig ist.

## 1. Sehen, was übrig ist

```
deploys github-budget
{"remaining":4210,"limit":5000,"reset":1765623600}
```

`reset` ist die Unix-Zeit, zu der die Stunde neu beginnt. Ist das Budget fast aufgebraucht, sagt die App das, und die Zahlen wartender Commits kommen nach dem Reset zurück; was über „hat Änderungen“ entscheidet (der Branch-Kopf), wird weiter gelesen.

## 2. Weniger verbrauchen

```
deploys status --no-github             # was baut und fehlschlug: nur Plattformen, kein GitHub-Aufruf
DEPLOYS_NO_GITHUB=1 deploys list        # dasselbe für jeden Befehl
DEPLOYS_PARALLEL=4 deploys changed      # weniger Abfragen gleichzeitig (Standard 8)
```

Solange niemand pusht, kostet ein Neuladen fast nichts: Die Köpfe antworten mit 304. Aufrufe kosten der Vergleich des Live-Commits mit dem Branch und die offenen Pull Requests jedes Repos; genau das fällt weg, wenn das Budget knapp wird.

## 3. Wissen, wessen Budget es ist

```
gh auth status                          # auf welches Login die Aufrufe zählen
deploys details example-org/shop-web    # ein Repo im Detail, wenn die Übersicht nicht reicht
```

Die Aufrufe laufen über das Login der GitHub-CLI, sie teilen sich die Stunde also mit allem anderen, das es nutzt, etwa Skripten, anderen Werkzeugen oder einer fleißigen Claude-Code-Session mit `gh`. GitLab begrenzt stattdessen pro Minute; nur GitHubs Budget schaltet ein Neuladen auf Branch-Köpfe um, auch für GitLab-Repos.

## Fragen

### Warum verschwinden die wartenden Zahlen eine Weile?

Es waren weniger als 300 Aufrufe übrig, also wurden nur Branch-Köpfe gelesen. Die Zahlen kommen nach dem stündlichen Reset zurück.

### Kostet ein 304 wirklich nichts?

Ja. GitHub zählt eine bedingte Anfrage, die mit `304 Not Modified` antwortet, nicht gegen das Stundenbudget. Deploy Center hält die Antworten in `~/.config/deploys/etag` und löscht die, die eine Woche unberührt sind.

### Kann ich GitHub ganz abschalten?

Ja. `DEPLOYS_NO_GITHUB=1` fragt keinen Git-Anbieter, dann zählt aber nichts als geändert, weil die Branch-Köpfe unbekannt sind.
