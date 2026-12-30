<!-- https://deploycenter.app/de/anleitungen/projekt-besitzer-und-digest-je-besitzer/ · 2026-12-30 · made by scripts/build-docs.py -->

# Jedem Projekt einen Besitzer geben, und ein Deploy-Digest je Besitzer

`deploys owners set <Projekt> <Besitzer>` notiert, wer sich um ein Projekt kümmert: eine Person, ein Team oder eine Bereitschaft, als freier Text. `deploys digest --by-owner` gruppiert dann die Deploys und Fehlschläge der Woche nach Besitzer, sodass jeder seine eigenen sieht. `deploys failing` nennt den Besitzer neben jedem scheiternden Projekt. Es wird nichts deployt; die Liste ist eine Datei auf deinem Mac, `owners.json`.

## 1. Besitzer setzen

```
deploys owners set shop-web team-web
deploys owners set 'shop-*' team-web          # jedes Projekt, das mit shop- beginnt
deploys owners set render:shop-api "Kim (backend)"
deploys owners                                  # jedes gesehene Projekt mit Besitzer
deploys owners remove shop-web
```

Ein Projekt ist ein Name, `Plattform:Name` oder ein Präfix mit `*`. Der genaueste Eintrag gewinnt: `Plattform:Name`, dann der Name, dann das längste Präfix. Ein Besitzer ist eine Zeile Text, höchstens 80 Zeichen; einen mit Leerzeichen setzt du in Anführungszeichen.

## 2. Das Digest je Besitzer

```
deploys digest --by-owner                      # die letzten 7 Tage
deploys digest --by-owner --days 30 --json
```

Die Antwort (erfundene Namen; die Ausgabe ist englisch):

```
Digest of the last 7 day(s) by owner (owners.json):
  team-web: 23 deploys, 2 failed (shop-web, shop-admin, docs-web)
  Kim (backend): 9 deploys, 0 failed (shop-api)
  no owner: 4 deploys, 1 failed (old-landing)
Give a project an owner: deploys owners set <project> <owner>
```

Der Besitzer mit den meisten Deploys steht oben, „no owner“ zuletzt, mit der Zeile, die sagt, wie du einen setzt. `--json` liefert `{days, byOwner}` für ein Skript oder den Team-Chat.

## 3. Wen fragen, wenn es scheitert

`deploys failing` zeigt `owner: …` neben jedem scheiternden Projekt, zusammen mit einem offenen Claim und wer Bereitschaft hat: siehe [Bereitschaft und Übergabe für Deploys](https://deploycenter.app/de/anleitungen/bereitschaft-und-uebergabe-fuer-deploys/). Ein KI-Agent mit dem [MCP-Server](https://deploycenter.app/de/docs/integrations/mcp/) liest die Liste mit `deploys_owners`.

## 4. Projekte ohne Besitzer

Ein Projekt, das wochenlang unter „no owner“ steht, ist eine gute Frage ans Team. Zusammen mit [Projekten ohne Deploy](https://deploycenter.app/de/anleitungen/projekte-ohne-deploy-finden/) zeigt es, was sich stilllegen lässt.

## Fragen

### Schickt Deploy Center dem Besitzer etwas?

Nein. Der Besitzer ist eine Bezeichnung in deiner eigenen Datei. Das Digest und `failing` zeigen ihn; wer Bescheid bekommt, entscheidest du, etwa mit dem [wöchentlichen Deploy-Bericht](https://deploycenter.app/de/anleitungen/woechentlicher-deploy-bericht/).

### Ist das der Besitzer auf GitHub oder beim Anbieter?

Nein. Es ist nur die Person oder das Team, das du einträgst. Mit dem Besitzer des Repositorys oder des Kontos beim Anbieter hat es nichts zu tun.

### Kann ich die Datei prüfen?

Ja. `deploys lint` prüft `owners.json` zusammen mit den anderen Einstellungsdateien.
