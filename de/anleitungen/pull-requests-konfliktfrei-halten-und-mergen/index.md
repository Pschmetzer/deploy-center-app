<!-- https://deploycenter.app/de/anleitungen/pull-requests-konfliktfrei-halten-und-mergen/ · 2026-12-30 · made by scripts/build-docs.py -->

# Viele Pull Requests konfliktfrei halten und die grünen mergen

`deploys prs` liest mit einer Suche jeden offenen Pull Request, den du geschrieben hast, in jedem Repo. Ein Durchlauf merged die Basis in einen Branch mit Konflikt (mit Claude Code, wenn git es nicht allein schafft), lässt GitHub Branches aktualisieren, die zurückliegen, und merged die grünen. Lösen und Mergen sind beide aus, bis du sie einschaltest, und es rebased oder force-pusht nie.

## 1. Sehen, was jeden aufhält

```
deploys prs                          # deine offenen Pull Requests und was jeden aufhält
deploys prs run --dry-run            # was ein Durchlauf täte; fasst nichts an
```

Jeder Pull Request bekommt einen Zustand (Konflikt, zurück, bereit, rot, läuft, Änderungen gewünscht, Entwurf) und die Risiko-Ampel eines Deploys aus den Dateien, die er ändert: Migrationen rot; Lockfiles, Env-Dateien und Build-Konfiguration gelb.

## 2. Einschalten, was es darf

```
deploys prs set autoResolve on       # Merge-Konflikte lösen (standardmäßig aus)
deploys prs set autoMerge on         # grüne Pull Requests mergen (standardmäßig aus)
deploys prs allow example-org/shop-web   # nur diese Repos (leer: alle)
deploys prs schedule on              # ein Durchlauf alle 5 Minuten; der erste meldet nur
```

In der Mac-App: Einstellungen → Pull Requests. Ein Durchlauf hat Grenzen: 2 Konfliktlösungen und Branch-Aktualisierungen je Durchlauf (`perRun`), 8 je Tag (`perDay`) und 10 Merges je Durchlauf (`mergesPerRun`). `deploys prs set perRun 4` ändert eine; 0 heißt ohne Grenze.

**autoMerge merged auch die Pull Requests von Autofix.** Ein [Fix für einen fehlgeschlagenen Build](https://deploycenter.app/de/anleitungen/fehlgeschlagene-builds-mit-claude-autofix/), der bereit ist, wird wie jeder andere gemergt, und ist der Build dann noch rot, deployt Deploy Center ihn: live ohne Review.

## 3. Die Regeln eines Durchlaufs

- Nie ein Rebase, ein Force-Push, ein Admin-Merge oder ein Merge mit roten oder fehlenden Checks.
- Ein Konflikt wird in einem temporären Worktree gelöst; ein Merge-Commit wird nur gepusht, wenn kein Konfliktmarker übrig ist und Claude meldet, dass die Checks des Repos durchliefen.
- Der Merge-Zug ist standardmäßig an: Mehrere Pull Requests je Basis können in einem Durchlauf gemergt werden, und direkt vor dem Merge kommt main in jeden Branch. In einem Repo mit Checks wartet ein gepushter Branch auf sie. `deploys prs set train off` geht zurück zu höchstens einem Merge je Repo und Basis pro Durchlauf.
- Nach einem gelösten Konflikt läuft vor dem Merge ein Vercel-Preview-Build des Branches, für jedes Vercel-Projekt des Repos. Er kostet Build-Minuten; `deploys prs set cloudTypecheck off` schaltet ihn ab.
- Ein Branch, den eine beschäftigte Claude-Code-Session auf diesem Mac ausgecheckt hat, wird übersprungen, Forks auch.
- Mergen ist alles, was es tut: Ob ein Merge auf main deployt, bleibt bei deinen Anbietern.

## 4. Was dieser Mac nicht löst

`deploys prs set cloudResolve on` gibt einen Konflikt, der hier scheiterte, an eine Claude-Code-Routine in der Cloud. Die Routine merged die Basis in den Branch und pusht; sie öffnet, schließt oder merged nie einen Pull Request, also merged ihn der nächste Durchlauf wie sonst.

## 5. Ein Rückstau von Hunderten

```
deploys speed on                     # Runden ohne Pause, ein Worker je Repo
deploys speed set deploy off         # der Standard: die Deploys bleiben bei dir
deploys speed status                 # Merges pro Minute, Deploys, Last
```

Der Speed-Modus fährt Runden ohne Pause, mit einem Worker je Repo, so viele, wie der Mac Kerne hat, ohne die Grenzen oben. Eine Runde wartet nur, solange Speicher oder Swap knapp sind; eine hohe CPU-Last hält sie nie an. Er deployt nur nach `deploys speed set deploy on` (standardmäßig aus): Dann geht nach einer Runde, die etwas gemergt hat, live, was sich geändert hat. Der Speed-Modus selbst ist standardmäßig aus; `deploys speed off` beendet ihn.

## Fragen

### Braucht es eine Einrichtung je Repo?

Nein. Eine Suche, `is:pr is:open author:@me`, deckt jedes Repo ab. `allow` und `deny` grenzen sie ein.

### Welches Claude-Konto löst Konflikte?

Die eigene Anmeldung der Claude-Code-CLI, ohne die Claude-Einstellungen und MCP-Server des Repos. `deploys prs claude use` wählt ein anderes gespeichertes Konto.

### Merged es einen Pull Request mit roten Checks?

Nein. Nur grüne, außer du erlaubst ein Repo ganz ohne Checks mit `set mergeWithoutChecks on`.

### Was verbrauchen die Konfliktlösungen?

`deploys prs-usage` listet die Claude-Läufe und Tokens je Repo der letzten 7 Tage (`--days` für mehr); `--json` nennt dazu die Kosten, die die CLI angibt. Gespeichert werden nur Zeit, Repo und Zahlen, kein Text.
