<!-- https://deploycenter.app/de/anleitungen/projekte-der-reihe-nach-deployen/ · 2026-12-30 · made by scripts/build-docs.py -->

# Projekte der Reihe nach deployen: erst die API, dann das Frontend

`deploys pairs` liest das Deploy-Journal und nennt die Projekte, die oft innerhalb weniger Minuten nacheinander deployt werden. `deploys group add` speichert sie als Gruppe mit Reihenfolge, und `deploys group run <Name> --yes` deployt die Mitglieder nacheinander: Auf jedes wird gewartet, bis es live ist, und der Lauf hält beim ersten Fehlschlag an. Ohne `--yes` (oder ein „y“ im Terminal) zeigt es nur die Reihenfolge und startet nichts.

## 1. Welche Projekte zusammengehören

```
deploys pairs                        # die letzten 90 Tage, innerhalb von 10 Minuten, mindestens 3-mal
deploys pairs --within 30m --min 5
```

Die Antwort (erfundene Namen; die Ausgabe ist englisch):

```
Projects deployed together in the last 90 days (within 10 minutes, 3 times or more)
  shop-api + shop-web  14 times together (93% of the rounds of the rarer one)
  docs-web + shop-web  4 times together (40% of the rounds of the rarer one)
  Deploy them in an order: deploys group add <name> shop-api shop-web
```

Deploys, die mit Abständen von höchstens `--within` aufeinander folgen, bilden eine Runde. „Together“ ist, in wie vielen Runden des selteneren der beiden das andere auch dabei war; 100 % heißt nie das eine ohne das andere.

## 2. Reihenfolge speichern und ausführen

```
deploys group add shop shop-api shop-web    # erst die API, dann das Frontend
deploys group list
deploys group run shop                     # zeigt die Reihenfolge und startet nichts
deploys group run shop --yes               # startet sie nacheinander
deploys group remove shop
```

```
Group shop, in this order:
  1. shop-api
  2. shop-web
[1/2] shop-api
...
[2/2] shop-web
...
Group shop is live.
```

Geht ein Mitglied nicht live, wird der Rest der Gruppe nicht gestartet, und der Befehl sagt, welches es aufgehalten hat. `--preview` deployt stattdessen jedes Mitglied als Preview.

## 3. Deploy-Fenster und Sperren

Das Deploy-Fenster und Projektsperren werden für die ganze Gruppe gefragt, bevor das erste Mitglied startet, damit ein geschlossenes Fenster oder ein gesperrtes Mitglied eine Gruppe nicht mittendrin aufhält. Wer trotzdem deployen will, gibt mit `--force "warum"` einen Grund an, der ins Journal kommt: siehe [ein Deploy-Freeze für Freitagnachmittag](https://deploycenter.app/de/anleitungen/deploy-freeze-freitag/).

## 4. Gruppen für das ganze Team

Eine `deploys group` liegt in `groups.json` deines eigenen Konfigurationsordners. Eine Gruppe, die das ganze Team teilt, kommt in die geteilte Konfiguration, und `deploys deploy group:<Name>` startet sie:

```
{
  "groups": { "shop": ["shop-api", "shop-web"] }
}
```

Siehe [Team-Modus](https://deploycenter.app/de/docs/team/). Für Deploys, die in einer Reihe aufeinander warten, siehe [die Deploy-Warteschlange](https://deploycenter.app/de/anleitungen/deploy-warteschlange/).

## Fragen

### Legt pairs eine Gruppe an?

Nein. Es liest das Journal und schlägt den Befehl vor. Welche Projekte in eine Gruppe kommen und in welcher Reihenfolge, entscheidest du.

### Was, wenn das zweite Projekt scheitert?

Das erste bleibt live; von allein wird nichts zurückgerollt. Roll es von Hand zurück, wenn die beiden nur zusammen funktionieren: [ein Deployment zurückrollen](https://deploycenter.app/de/anleitungen/deploy-zurueckrollen-vercel-render/).

### Kann eine Gruppe Anbieter mischen?

Ja. Jedes Mitglied ist ein Projekt bei einem eingeschalteten Anbieter, etwa eine API bei Render und ein Frontend bei Vercel.
