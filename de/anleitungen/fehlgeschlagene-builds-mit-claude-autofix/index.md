<!-- https://deploycenter.app/de/anleitungen/fehlgeschlagene-builds-mit-claude-autofix/ · 2026-12-30 · made by scripts/build-docs.py -->

# Fehlgeschlagene Vercel-Builds automatisch mit Claude reparieren

Autofix von Deploy Center sucht alle 10 Minuten nach fehlgeschlagenen Builds bei Vercel und Render. Jeden davon gibt es mit dem Build-Log, erkannte Secrets maskiert, an Claude auf deinem Mac (oder, wenn du willst, an eine Claude-Code-Routine in der Cloud). Claude behebt den Fehler, und ein Pull Request öffnet sich. Standardmäßig prüfst und mergst du den PR. Ist der Build dann noch rot, deployt Deploy Center genau diesen Commit selbst.

1. Build schlägt fehl
2. Claude repariert
3. Fix-PR
4. Du mergst
5. Fix wird deployt

## Was du brauchst

- [Deploy Center](https://deploycenter.app/de/) auf einem Mac, verbunden mit Vercel und/oder Render.
- Die `claude`-CLI und `gh`, beide angemeldet.

## Einrichten

Standardmäßig läuft Claude auf deinem Mac: Es sind weder Routine noch Token einzurichten.

```
deploys autofix --dry-run        # zeigt, was übergeben würde
deploys autofix schedule on      # alle 10 Minuten (launchd; off entfernt es)
```

`deploys autofix list` zeigt jede Übergabe. Die vollständige Referenz steht in [der Autofix-Doku](https://deploycenter.app/de/docs/autofix/).

### Wahlweise: den Fix in der Cloud laufen lassen

`deploys autofix engine cloud` gibt fehlgeschlagene Builds stattdessen an eine Claude-Code-Routine (`engine local` schaltet zurück):

1. **Lege die Routine an** auf claude.ai/code: **Routines → New**. Hänge die Repositories an, wähle eine Umgebung, die deine Paket-Registries erreicht, und füge den Prompt ein, den `deploys autofix prompt` ausgibt.
2. **Füge einen API-Trigger hinzu** in der Routine: **Trigger → + → API → Generate token**. Das Token wird nur einmal angezeigt.
3. **Gib beides an Deploy Center**:

```
deploys autofix engine cloud
pbpaste | deploys autofix set-token      # das Token kommt in den Schlüsselbund
deploys autofix routine trig_XXXXXXXX
```

## Was es tut und was nicht

- **Löst aus bei** Vercel-Produktions-Deploys im Status `ERROR` und Render-Deploys im Status `build_failed`, `pre_deploy_failed` oder `update_failed` (und bei fehlgeschlagenen Deploys anderer Anbieter, deren Logs lesbar sind).
- **Autofix selbst mergt nie.** Den Merge machst du, oder das Auto-Merge des Repos auf GitHub. Ist der Build dann noch rot, deployt Deploy Center genau diesen Commit selbst.
- **Mit Auto-Merge prüft niemand.** Nach `deploys prs set autoMerge on` merged die [Pflege der Pull Requests](https://deploycenter.app/de/anleitungen/pull-requests-konfliktfrei-halten-und-mergen/) auch die Pull Requests von Autofix, sobald sie bereit sind (Checks grün, kein Entwurf). Ist der Build dann noch rot, geht dieser Commit ohne Review live. Wer das Review behalten will, lässt autoMerge aus oder nimmt das Repo mit `deploys prs deny owner/name` von der Pflege aus.
- **Grenzen:** 2 fehlgeschlagene Builds je Projekt und 6 je Konto in 24 Stunden, änderbar mit `deploys autofix limits`. Keine neue Übergabe, solange ein Fix-PR für dieses Projekt offen ist.
- **Es wiederholt sich, bis der Build grün ist.** Auf einen gescheiterten Lauf oder Fix folgt ein neuer. Dieselbe Fehlerart zum dritten Mal oder `deploys autofix dismiss` stoppt das.
- **Secrets werden maskiert**, wenn sie im Log erkannt werden. Das hilft, ist aber keine Garantie: Wenn deine Build-Logs Secrets ausgeben könnten, nutze Autofix nicht.

## Was es kostet

- **Claude-Verbrauch:** ein Lauf je Übergabe, erneut, solange der Build rot bleibt.
- **Bisect:** Ab der zweiten Übergabe eines Vercel-Projekts suchen mehrere Preview-Builds (etwa log2 der Commits plus einer) den Commit, der es kaputt gemacht hat.
- **Previews von main** sind standardmäßig an: höchstens einer je Projekt und Lauf, dazu einer eines gemergten Fixes, bevor er live geht. `deploys autofix main off` stoppt sie, den Bisect nicht.
- **Grenzen:** `deploys autofix limits perDay 3` senkt sie. Sie zählen fehlgeschlagene Builds, nicht die Wiederholungen eines Builds und nicht die Preview-Builds.

## Ehrliche Grenzen

- Ein Build kann in Claudes Lauf durchgehen und bei Vercel trotzdem scheitern: Einer Cloud-Sitzung fehlen die Umgebungsvariablen deiner Plattform, und der Lauf auf deinem Mac führt standardmäßig nur die Tests zu seiner Änderung aus. Rechne mit einigen PRs, die den Deploy nicht reparieren.
- Ursachen außerhalb des Codes, etwa ein fehlendes Secret, ein abgelaufener Schlüssel oder ein Ausfall der Plattform, lassen sich nicht per PR beheben. Claude nennt dann die Ursache.
- Die Erkennung läuft, solange dein Mac wach ist.
- Mit der Cloud: Die Routines-API ist eine Research Preview und kann sich ändern.

## Ohne Autofix: Für Claude kopieren

Für einen einzelnen Fehler öffnest du das Build-Log in Deploy Center und klickst auf **Für Claude kopieren** (englisch **Copy for Claude**). Damit kopierst du Projekt, Commit und Fehlerzeilen als Reparaturauftrag, den du in Claude Code einfügst.

## Fragen

### Wie repariere ich einen fehlgeschlagenen Vercel-Build mit KI?

Gib dem Agenten die Fehlerzeilen aus dem Build-Log und den Commit. Deploy Center macht das für dich: „Für Claude kopieren“ für einen einzelnen Fehler oder Autofix, das fehlgeschlagene Builds an Claude gibt und einen Fix-PR öffnet.

### Merged oder deployt Autofix selbst?

Autofix selbst mergt nie, aber bei eingeschaltetem Auto-Merge für Pull Requests mergt Deploy Center den Fix-PR ohne Review. Ist sein Fix-PR gemergt und der Build noch rot, deployt Deploy Center genau diesen Commit selbst.

### Wird mein Build-Log irgendwohin gesendet?

An Claude unter deinem eigenen Konto, erkannte Secrets maskiert: an die claude-CLI auf deinem Mac, oder an deine Claude-Code-Routine, wenn du die Cloud gewählt hast. An einen Server von uns geht das Log nicht.

### Geht das auch mit Render?

Ja. Fehlgeschlagene Builds, Pre-Deploy-Befehle und Updates werden übergeben (build_failed, pre_deploy_failed, update_failed); abgebrochene Deploys nicht.
