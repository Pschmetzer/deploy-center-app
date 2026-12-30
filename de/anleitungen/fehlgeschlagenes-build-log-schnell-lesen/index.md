<!-- https://deploycenter.app/de/anleitungen/fehlgeschlagenes-build-log-schnell-lesen/ · 2026-12-30 · made by scripts/build-docs.py -->

# Fehlgeschlagenes Build-Log schnell lesen: nur Fehler, und was seit dem letzten Erfolg neu ist

Öffne das Build-Log mit ⌘L auf der hervorgehobenen Zeile. **Nur Fehler** behält die Zeilen um Fehler, **Neu seit letztem Erfolg** zeigt die Warnungen und Fehler, die der letzte Live-Build nicht hatte, meist das, was kaputt ist, und **Für Claude kopieren** kopiert ein Prompt mit dem Fehler. Im Terminal filtert `deploys logs <projekt> --grep error` genauso. Ein Log zu lesen ändert nichts.

## 1. Log öffnen

Wähl eine Zeile und drück ⌘L, oder wähl **Build-Log** im Menü der Zeile. Du siehst die letzten 200 Zeilen ohne ANSI-Codes, Fehler in Rot; **Mehr laden** zeigt bis zu 2000. Schlüssel im Log sind maskiert. ⌘+ und ⌘− ändern die Schriftgröße.

## 2. Nur Fehler, und springen

**Nur Fehler** behält die Zeilen um Fehler. **Zum ersten Fehler** scrollt dorthin, und die Pfeile daneben gehen zum vorigen und nächsten Fehler. Bei einem fehlgeschlagenen Build nennt eine Karte über dem Log bekannte Ursachen und den Befehl, der sie behebt. Für eine Meldung, die sie nicht kennt, speichert **Als Muster merken …** den Text, was er bedeutet und einen optionalen Befehl, damit das nächste Log mit diesem Text den Hinweis zeigt.

## 3. Neu seit letztem Erfolg

**Neu seit letztem Erfolg** nimmt den neuesten früheren Build des Projekts, der live ging, liest sein Log und zeigt nur die Warn- und Fehlerzeilen, die dieser Build nicht hatte. Zeiten, Dauern und Hashes zählen nicht, dieselbe Meldung mit einer anderen Zahl ist also nicht neu. Den Knopf gibt es nur, wenn das Journal dieses Macs den früheren Deploy kennt.

```
deploys logs shop-web 2000 --id dpl_7Hq2xK  # das Log eines früheren Deploys, zum Vergleichen
```

## 4. Für Claude kopieren

**Kopieren** → **Für Claude kopieren** kopiert ein Prompt mit Projekt, Commit, Fehler und dem Log drumherum, fertig zum Einfügen in Claude Code. **Nochmal bauen …** fragt, bevor etwas gebaut wird.

## 5. Im Terminal

```
deploys logs shop-web                      # das Ende des neuesten Build-Logs, Schlüssel maskiert
deploys logs shop-web 2000 --grep error     # nur die Zeilen mit error (Exit 1: keine)
deploys logs shop-web --follow             # während es baut: was neu ist, bis der Build endet
```

`--grep` achtet nicht auf Groß- und Kleinschreibung und durchsucht, was jetzt da ist, geht also nicht mit `--follow`. Für das laufende Log eines Dienstes statt des Build-Logs häng `--runtime` an, wo der Anbieter das anbietet.

## Fragen

### Warum gibt es keinen Knopf „Neu seit letztem Erfolg“?

Er braucht einen früheren Live-Deploy des Projekts, mit seiner Deploy-ID, im Journal dieses Macs. Ein Projekt, das von hier nie live ging, oder dessen Journal geleert wurde, hat nichts zum Vergleichen.

### Schickt das Kopieren das Log irgendwohin?

Nein. Kopieren legt es in die Zwischenablage, mit maskierten Schlüsseln; nichts verlässt den Mac, bis du es einfügst.

### Kann ich das Log eines älteren Deploys lesen?

Ja: `deploys logs <projekt> --id <deploy>` liest das Log dieses Deploys statt des neuesten.
