<!-- https://deploycenter.app/de/anleitungen/deploy-im-notfall-stoppen/ · 2026-12-30 · made by scripts/build-docs.py -->

# Einen Deploy im Notfall stoppen

`deploys cancel my-project` stoppt den laufenden Build; was live ist, bleibt live. Danach sperrt `deploys lock my-project "Grund"` neue Starts. Ist die kaputte Version schon live, rollst du mit `deploys rollback my-project` zurück.

`my-project` ist ein erfundener Name. Bei jedem Befehl steht, ob er etwas ändert.

## 1. Den laufenden Build abbrechen

```
deploys cancel my-project
```

Er fragt vorher nach (`--yes` im Skript) und geht auf jeder Plattform, auf der das Projekt liegt. Kann eine Plattform keinen Build abbrechen, sagt der Befehl das.

## 2. Das Projekt sperren

```
deploys lock my-project "Kasse ist kaputt" --for 2h
deploys lock list
```

Ein gesperrtes Projekt lehnt neue Starts ab, bis du `deploys unlock my-project` aufrufst oder die Zeit von `--for` um ist. Ein Start braucht dann `--force "Grund"`, und das steht im Journal. Die Sperre führt Deploy Center: Ein Push, der über Auto-Deploy beim Anbieter baut, wird davon nicht gestoppt, also [schalte Auto-Deploy aus](https://deploycenter.app/de/docs/auto-deploy/).

## 3. Zurückrollen, wenn es schon live ist

```
deploys rollback my-project --dry-run
deploys rollback my-project
```

`--dry-run` sagt nur, zu welchem Deploy es zurückginge. Der zweite Befehl ändert die Produktion; er fragt vorher nach.

## 4. Eine Seite für die Vertretung

```
deploys emergency my-project
```

Er liest nur und druckt, was wo läuft, wie man zurückrollt und wen man anruft.

**Der Preis dafür.** Eine Sperre hält auch den Fix zurück, bis jemand entsperrt oder erzwingt. Ein Rollback bringt den alten Code zurück, keine alte Datenbank: prüf vorher die Migrationen.

## Wieder öffnen

Öffne das Projekt mit `deploys unlock my-project`. Deploye den Fix dann wie gewohnt.

## Fragen

### Nimmt ein Abbruch die Live-Seite vom Netz?

Nein. Abbrechen stoppt den laufenden Build. Der Deploy, der live ist, bleibt live.

### Macht ein Rollback eine Datenbank-Migration rückgängig?

Nein. Er stellt einen früheren Stand des Codes wieder her. Die Migration bleibt ausgeführt.

### Kann ich statt eines Projekts alles fürs Wochenende schließen?

Ja, `deploys freeze add sat,sun 0 --reason "Wochenende"` trägt geschlossene Zeiten ins Deploy-Fenster ein.
