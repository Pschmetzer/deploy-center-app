<!-- https://deploycenter.app/de/anleitungen/claude-code-nach-zeitplan-an-repos-arbeiten-lassen/ · 2026-12-30 · made by scripts/build-docs.py -->

# Claude Code nach Zeitplan an deinen Repos arbeiten lassen, auch über Nacht

Eine Aufgabe ist ein Repo, ein oder mehrere Prompt-Bausteine und ein Zeitplan. Ist sie fällig, schickt Deploy Center sie an eine deiner Claude-Code-Routinen in der Cloud; die Routine arbeitet in diesem Repo und öffnet ein paar Pull Requests. Nichts geht raus, bevor du den Zeitplan einschaltest, und Deploy Center deployt, merged oder force-pusht nie für eine Aufgabe.

## 1. Eine Routine anlegen, einmal je Konto

Auf claude.ai/code: Routines → New. Häng jedes Repo an, in dem eine Aufgabe arbeiten soll, wähl Sonnet und eine Cloud-Umgebung, die deine Paket-Registries erreicht, und füg den Prompt ein, den `deploys tasks prompt` ausgibt. Dann einen API-Trigger hinzufügen und sein Token erzeugen.

```
deploys tasks routine trig_XXXXXXXX --label "Work"
pbpaste | deploys tasks set-token --routine trig_XXXXXXXX   # das Token, von stdin gelesen
```

Das Token kommt in den Schlüsselbund und geht über stdin an curl, nie auf eine Befehlszeile. In der Mac-App steht all das unter Einstellungen → Claude → Geplante Aufgaben.

## 2. Eine Aufgabe anlegen

Ein Baustein ist ein Prompt mit Namen: Vier sind dabei (Ideen und Verbesserungen, Bugs fixen, UI/UX fixen, Tests und Doku), und `deploys tasks templates` hat mehr, etwa Abhängigkeiten, wackelige Tests oder Barrierefreiheit. Ein Preset sind ein paar Vorlagen mit Zeit und Modell.

```
deploys tasks add example-org/shop-web --preset maintenance --at 04:00
deploys tasks add example-org/shop-api --blocks bugs --every daily --at 02:00
deploys tasks run shop-web --dry-run        # was rausginge; sendet nichts
```

## 3. Einschalten

Eine Aufgabe ist aus, bis du sie einschaltest, und nichts wird gesendet, bevor der Zeitplan an ist.

```
deploys tasks enable shop-web
deploys tasks schedule on                  # alle 10 Minuten: senden, was fällig ist
deploys tasks                              # die Aufgaben und wie der letzte Versand lief
```

Jeder Termin geht einmal raus. Ein Mac, der geschlafen hat, sendet ihn beim Aufwachen, bis zu 6 Stunden später am selben Tag; danach wird der Termin übersprungen. Jeder Versand trägt feste Regeln: nur in diesem Repo arbeiten, zuerst die offenen Pull Requests lesen, nie deployen, nie force-pushen, keine Secrets.

## 4. Prüfen, was zurückkam

Jeder Versand ist eine Zeile im Journal mit dem Link zu seiner Cloud-Session. Die Pull Requests der Routine prüfst du. Die [Pull-Request-Pflege](https://deploycenter.app/de/docs/prs/) (`deploys prs`) kann sie mergen, aber nur, wenn du das eingeschaltet hast; ein Deploy braucht weiter deinen Klick.

## Fragen

### Kann sie selbst deployen oder mergen?

Nein. Eine Aufgabe öffnet nur Pull Requests. Deploy Center deployt, merged oder force-pusht nie für eine.

### Was, wenn ich mehrere Claude-Konten nutze?

Jedes Konto bekommt seine eigene Routine und sein Token. Eine Aufgabe geht an die Routine des gerade angemeldeten Kontos oder an das, das sie mit `--account` nennt.

### Gibt es eine Grenze für Versände?

Standardmäßig keine. Du kannst eine je Tag für alle Aufgaben oder eine je Aufgabe in `tasks.json` setzen.

### Wo liegen meine Prompts?

Nur auf diesem Mac, in `~/.config/deploys/tasks.json`. `deploys tasks export` teilt eine Aufgabe ohne Konto, Routine oder Token.
