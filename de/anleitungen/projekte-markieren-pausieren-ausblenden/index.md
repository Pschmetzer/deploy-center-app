<!-- https://deploycenter.app/de/anleitungen/projekte-markieren-pausieren-ausblenden/ · 2026-12-30 · made by scripts/build-docs.py -->

# Viele Projekte? Die wichtigen markieren, den Rest pausieren oder ausblenden

Bei Dutzenden Projekten halten drei Befehle die Liste kurz. `deploys star` setzt Favoriten in `changed`, `plan` und `deploy-changed` nach oben, und die Mac-App heftet sie oben an. `deploys snooze` lässt ein Projekt für Stunden oder Tage aus `changed` und `deploy-changed` heraus, danach kommt es von selbst zurück. `deploys ignore` lässt es für immer weg. Keiner der drei startet oder stoppt einen Build.

## 1. Die wichtigen markieren

```
deploys star shop-web shop-api           # zuerst in changed, plan und deploy-changed
deploys star vercel:docs-web            # nur bei einer Plattform
deploys changed --starred               # nur die markierten
deploys star shop-api --off
deploys star                            # alle Markierungen
```

Markierte Projekte stehen vorn, in der Reihenfolge, die sie sonst hätten, und `--json` kennzeichnet sie mit `"starred": true`. `--starred` bei `changed`, `plan` und `deploy-changed` sieht nur sie an. Wer in der Mac-App ein Projekt anheftet, markiert es auch.

## 2. Eines eine Weile pausieren

```
deploys snooze old-landing 2d           # zwei Tage aus changed heraus, danach von selbst zurück
deploys snooze old-landing --until 2026-12-21
deploys snooze --list
deploys snooze old-landing --undo
```

Eine Pause dauert 30 Minuten bis 30 Tage. Ein Name, den die Liste nie gezeigt hat, wird abgelehnt, damit kein Tippfehler still pausiert wird.

## 3. Eines für immer ausblenden

```
deploys ignore playground               # für immer aus changed und deploy-changed heraus
deploys ignore playground --undo
deploys why playground                  # nennt das Ausblenden, die Pause oder die Sperre
```

Ein ausgeblendetes Projekt fehlt auch in `deploys failing`, außer `--all` fragt danach. `deploys why` nennt den Grund, warum ein Projekt nicht auftaucht, und den Befehl, der es rückgängig macht.

## 4. Aufräumen

Projekte, die niemand mehr deployt: [finde sie](https://deploycenter.app/de/anleitungen/projekte-ohne-deploy-finden/) und pausiere oder lösche sie beim Anbieter. Projekte, die immer zusammen rausgehen: [der Reihe nach deployen](https://deploycenter.app/de/anleitungen/projekte-der-reihe-nach-deployen/). Wer sich um welches kümmert: [ein Besitzer je Projekt](https://deploycenter.app/de/anleitungen/projekt-besitzer-und-digest-je-besitzer/).

## Fragen

### Wird ein markiertes Projekt früher deployt?

Nein. Eine Markierung ändert nur die Reihenfolge der Liste. Sie startet nichts und ändert von sich aus keine Reihenfolge von Builds.

### Schaltet ignore die Builds beim Anbieter ab?

Nein. Es lässt das Projekt nur aus den Listen von Deploy Center heraus. Ein Push, den dein Anbieter von selbst baut, wird weiter gebaut.

### Wo wird das gespeichert?

Im Konfigurationsordner: `stars.json` und `snoozed.json`, neben der Liste der ausgeblendeten Projekte. Es sind einfache Dateien, die du sichern kannst.
