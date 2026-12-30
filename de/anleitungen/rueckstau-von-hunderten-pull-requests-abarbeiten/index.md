<!-- https://deploycenter.app/de/anleitungen/rueckstau-von-hunderten-pull-requests-abarbeiten/ · 2026-12-30 · made by scripts/build-docs.py -->

# Rückstau von Hunderten Pull Requests abarbeiten: der Speed-Modus

`deploys speed on` (oder der Blitz im Kopf des Hauptfensters) ersetzt den Pull-Request-Durchlauf alle 5 Minuten durch Runden ohne Pause. GitHub wird je Runde einmal gelesen, und jedes Repo mit Arbeit bekommt einen eigenen Worker, so viele gleichzeitig, wie der Mac Kerne hat. Nach einer Runde, die etwas gemergt hat, läuft `deploy-changed --yes --skip-failed` nur, wenn du `speed set deploy on` setzt. Der Speed-Modus ist standardmäßig aus, und `prs set autoMerge` und `autoResolve` entscheiden weiter, was ein Worker darf.

## 1. Starten

```
deploys prs                          # wie viele offen sind und was sie blockiert
deploys speed set deploy off         # optional: live gehen bleibt deine Entscheidung
deploys speed on                     # Runden ohne Pause, ein Worker je CPU-Kern
deploys speed status                 # Merges pro Minute, Deploys, die Last
```

Worker haben keine Grenzen und dürfen mehrere Pull Requests in dieselbe Basis mergen; ein gescheiterter Merge wird in der nächsten Runde erneut versucht. Autofix übergibt gescheiterte Builds ebenfalls ohne Grenzen; `speed set autofix off` lässt das weg.

## 2. Den Mac nutzbar halten

```
deploys speed set workers 4          # weniger parallele Worker (0 = einer je Kern)
deploys speed set loadguard on       # ein Viertel der Worker, solange der Mac überlastet ist
deploys speed focus on --yes         # Claude und Terminal-Sessions beenden, bis der Rückstau weg ist
deploys speed focus off              # sie jetzt wieder öffnen
```

Eine Runde wartet, solange Speicher oder Swap knapp sind; eine hohe CPU-Last allein hält das Mergen nie auf. Mit dem Lastwächter verlassen Konflikte diesen Mac (an die Claude-Routine, wenn sie eingerichtet ist, sonst warten sie), bis `deploys perf` wieder grün meldet. `focus` gibt beschäftigten Sessions bis zu 3 Minuten, ihren Zug zu beenden; Transkripte und Dateien bleiben, und `claude --resume` setzt sie fort.

## 3. Von selbst ein- und ausschalten lassen

```
deploys speed auto on --threshold 50 # von selbst an ab 50 mergebaren Pull Requests
deploys speed log --follow           # was jede Runde tut
deploys speed off                    # zurück zu einem Durchlauf alle 5 Minuten
```

Der Automodus schaltet Speed unter der Hälfte der Schwelle wieder aus. `speed status --json` trägt den Zustand, und die Mac-App zeigt ihn als Blitz. Focus öffnet die Apps wieder, sobald der Rückstau 0 ist. Mehr steht in der [Pull-Request-Doku](https://deploycenter.app/de/docs/prs/).

## Fragen

### Deployt der Speed-Modus?

Nur wenn du es mit `deploys speed set deploy on` einschaltest (standardmäßig aus). Dann nutzt er nach einer Runde, die etwas gemergt hat, `deploy-changed --yes --skip-failed`, ein Projekt mit gescheitertem neuestem Build bleibt also draußen.

### Mergt er Pull Requests, die ich nicht erlaubt habe?

Nein. Er tut nur, was `prs set autoMerge` und `autoResolve` erlauben, in den Repos, die `prs allow` und `prs deny` übrig lassen.

### Was passiert mit dem normalen Durchlauf?

Die Runde hält die globale Sperre, also wartet der 5-Minuten-Durchlauf. `deploys speed off` entfernt den launchd-Job, und der normale Durchlauf übernimmt.
