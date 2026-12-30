<!-- https://deploycenter.app/de/anleitungen/projekt-sperren-oder-deploys-begrenzen/ · 2026-12-30 · made by scripts/build-docs.py -->

# Ein Projekt sperren oder begrenzen, wie oft es deployt wird

`deploys lock <Projekt> "warum"` sperrt ein Projekt für Starts, bis jemand `deploys unlock` aufruft: ohne Zeitfenster, anders als ein Deploy-Freeze, der alle Projekte zu festen Zeiten schließt. `deploys limit <Projekt> 3/h` erlaubt einem Projekt höchstens so viele Produktions-Deploys pro Stunde oder Tag und bremst so eine Schleife von Deploys aus einem Skript, einem Hook oder einem Bot. Über beidem wird ein Start abgelehnt, außer er trägt `--force "warum"`, und der Grund kommt ins Journal.

## 1. Ein Projekt sperren

```
deploys lock shop-api "migration running"   # gesperrt, bis jemand es wieder öffnet
deploys lock                                 # jedes gesperrte Projekt, seit wann, von wem, warum
deploys unlock shop-api
```

Ein Start eines gesperrten Projekts antwortet (die Ausgabe ist englisch):

```
shop-api is locked: migration running. Starts are refused until: deploys unlock shop-api
```

Die Sperren liegen in `project-locks.json` im Konfigurationsordner, mit Grund, Zeitpunkt und wer gesperrt hat. Eine beschädigte Datei schließt jedes Projekt, statt alle zu öffnen.

## 2. Die Starts begrenzen

```
deploys limit shop-web 3/h      # höchstens 3 Produktionsstarts pro Stunde
deploys limit '*' 20/d          # höchstens 20 pro Tag, alle Projekte zusammen
deploys limit                   # jede Grenze mit den gerade gezählten Starts
deploys limit shop-web off
```

```
  shop-web                     3/h, 3 now  (closed until older starts drop out)
  * (all projects)             20/d, 11 now
```

Die Starts werden aus dem Journal gezählt: jeder Produktionsstart aus dem Terminal (`deploy`, `deploy-changed`, Autoship, `deploy-at`). Previews und Rollbacks zählen nicht, ebenso wenig Pushes, die dein Anbieter von selbst baut. Mit `'*'` wird ein Start abgelehnt, wenn seine eigene Grenze oder die für alle aufgebraucht ist.

## 3. Trotzdem deployen

```
deploys deploy shop-api --yes --force "Hotfix für den Checkout"
```

Ein erzwungener Start kommt mit seinem Grund ins Journal, sodass das Team später sieht, warum die Sperre oder die Grenze übergangen wurde. `deploys group run` fragt die Sperre jedes Mitglieds, bevor das erste startet, damit eine Gruppe nie mittendrin anhält.

## 4. Für alle Projekte auf einmal

Um alle Projekte zu festen Zeiten zu schließen, nimm das Deploy-Fenster: [ein Deploy-Freeze für Freitagnachmittag](https://deploycenter.app/de/anleitungen/deploy-freeze-freitag/) oder [Freezes im Kalender](https://deploycenter.app/de/anleitungen/deploy-freezes-im-kalender/). Eine Sperre gilt für ein Projekt und hat kein Ende.

## Fragen

### Hält eine Sperre meinen Anbieter davon ab, einen Push zu bauen?

Nein. Sie sperrt die Starts, die über den Befehl `deploys` laufen: `deploy`, `deploy-changed`, Autoship und `group run`. Ein Push, den dein Anbieter von selbst baut, läuft weiter; schalte das beim Anbieter ab, wenn nötig.

### Wer sieht eine Sperre?

Jeder, der diesen Konfigurationsordner nutzt. Im Team-Modus hat die geteilte Konfiguration ihr eigenes Deploy-Fenster für alle.

### Gibt es standardmäßig eine Grenze?

Nein. Nichts ist gesperrt oder begrenzt, bis du es setzt, und `off` entfernt eine Grenze wieder.
