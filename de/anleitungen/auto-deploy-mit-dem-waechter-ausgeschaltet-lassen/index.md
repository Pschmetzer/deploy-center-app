<!-- https://deploycenter.app/de/anleitungen/auto-deploy-mit-dem-waechter-ausgeschaltet-lassen/ · 2026-12-30 · made by scripts/build-docs.py -->

# Auto-Deploy mit dem Wächter ausgeschaltet lassen

`deploys guard --dry-run` zeigt, wo Auto-Deploy an ist, `deploys guard` schaltet es aus, und `deploys guard schedule on` prüft alle 30 Minuten. Sollen Pushes eine Weile bauen, gibst du eine Freigabe: `deploys autodeploy allow vercel my-project 4`.

Auto-Deploy kann von selbst wieder an sein: Jemand verbindet Git im Dashboard neu, ein Render-Blueprint-Sync setzt den Trigger zurück oder jemand aus dem Team legt den Schalter um.

## 1. Erst schauen

```
deploys guard --dry-run
```

Er liest nur und sagt, was er ausschalten würde.

## 2. Ausführen, dann nach Zeitplan

```
deploys guard
deploys guard schedule on
deploys guard status
```

`schedule on` nutzt launchd auf dem Mac und prüft alle 30 Minuten; `--every 10`, `15` oder `60` ändert das. Der erste geplante Lauf ist ein Probelauf, der nur meldet. Er läuft, solange der Mac wach ist.

## 3. Auto-Deploy für ein paar Stunden freigeben

```
deploys autodeploy allow vercel my-project 4
deploys autodeploy allowed
deploys autodeploy revoke vercel my-project
```

Die Freigabe schaltet Auto-Deploy ein, der Wächter lässt es bis zum Ablauf an und schaltet es dann aus. `once` statt Stunden endet nach einem Build.

## 4. Sehen, wie oft er eingegriffen hat

```
deploys guard report --days 30
```

**Der Preis dafür.** Solange Auto-Deploy freigegeben ist, baut jeder Push und kostet Geld, und auch ein gemergter Fix-Pull-Request deployt. Anbieter ohne Auto-Deploy-Schalter beobachtet der Wächter nicht.

## Wieder abschalten

```
deploys guard schedule off
```

Damit hören die Prüfungen auf. Wie du Auto-Deploy wieder einschaltest, steht in [Auto-Deploy wieder einschalten](https://deploycenter.app/de/anleitungen/auto-deploy-wieder-einschalten/).

## Fragen

### Startet der Wächter einen Build?

Nein. Er schaltet Auto-Deploy nur aus und liest den Stand zurück. Eine Freigabe schaltet es ein, weil du darum gebeten hast.

### Was, wenn eine Plattform nicht gelesen werden kann?

Das ist ein Fehler mit Mitteilung, nie ein stilles „nichts ist an“. Die anderen Plattformen werden trotzdem geprüft.

### Erfahre ich, wer Auto-Deploy eingeschaltet hat?

Nein. Das weiß der Wächter nicht. Schau ins Aktivitätsprotokoll des Anbieters.
