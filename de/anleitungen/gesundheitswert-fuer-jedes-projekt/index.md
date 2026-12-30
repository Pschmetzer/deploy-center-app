<!-- https://deploycenter.app/de/anleitungen/gesundheitswert-fuer-jedes-projekt/ · 2026-12-30 · made by scripts/build-docs.py -->

# Ein Gesundheitswert von 0 bis 100 für jedes deiner Projekte

`deploys health` gibt jedem Projekt einen Wert von 0 bis 100 aus vier Teilen: wie oft Deploys scheiterten, wie schnell ein Fehlschlag behoben war, wie alt der letzte Deploy ist und das CI des Branch-Kopfs. Das schlechteste Projekt steht oben; ab 80 ist gut, ab 50 beobachten, darunter schlecht. `deploys weeks` stellt die letzte Woche der davor gegenüber. Beide lesen das Deploy-Journal und starten nichts.

## 1. Aufrufen

```
deploys health                   # jedes Projekt, die letzten 30 Tage, das schlechteste zuerst
deploys health --no-ci           # offline, ohne den CI-Teil
deploys health --project shop-api --json
```

Die Antwort (erfundene Namen; die Ausgabe ist englisch):

```
Health of your projects, last 30 days (0-100, worst first)
   41  shop-api (Render)  poor: 9 deploys, 4 failed, a failure is still open, last deploy 2 d ago, CI failure
   78  docs-web (Vercel)  watch: 6 deploys, 1 failed, last deploy 9 d ago, CI success
   97  shop-web (Vercel)  good: 22 deploys, 0 failed, last deploy 0 d ago, CI success
  Average 72.
```

Projekte ohne Deploy oder Fehlschlag in den letzten 365 Tagen werden nicht gelistet. Die Mac-App zeigt den Durchschnitt und die schwächsten Projekte unter Einstellungen > Builds & Aufräumen.

## 2. Wie der Wert entsteht

| Teil | Punkte | Wie |
| --- | --- | --- |
| Fehlschläge | 40 | 0 % gescheitert bringt alle 40, 50 % oder mehr bringt 0 |
| Erholung | 25 | kein Fehlschlag 25; ein offener 0; sonst 1 Stunde oder weniger 25, 72 Stunden oder mehr 0 |
| Frische | 20 | letzter Deploy vor 7 Tagen oder weniger 20, vor 90 Tagen oder mehr 0 |
| CI | 15 | grün oder keins 15, läuft 10, rot 0 |

Ein Teil ohne Daten, etwa kein Deploy im Zeitraum oder CI, das sich nicht lesen lässt, wird weggelassen und die übrigen auf 100 hochgerechnet, sodass eine fehlende Angabe nie als gut oder schlecht zählt.

## 3. Diese Woche gegen die letzte

```
deploys weeks                    # die letzten 7 Tage gegen die 7 davor
deploys weeks --days 30 --by-project
```

Deploys, Fehlerquote, typische Erholung und offene Fehlschläge, jeweils gegen dieselbe Anzahl Tage davor.

## 4. Einen niedrigen Wert heben

Viele Fehlschläge: [wackelige Builds finden](https://deploycenter.app/de/anleitungen/wackelige-deploy-builds-finden/). Langsame Erholung: [wie lange fehlgeschlagene Deploys dauern](https://deploycenter.app/de/anleitungen/wie-lange-dauern-fehlgeschlagene-deploys/). Veraltete Projekte: [Projekte ohne Deploy](https://deploycenter.app/de/anleitungen/projekte-ohne-deploy-finden/). Ein Ziel für die Erfolgsquote: [ein Ziel für die Deploy-Erfolgsquote](https://deploycenter.app/de/anleitungen/ziel-fuer-die-deploy-erfolgsquote/).

## Fragen

### Braucht es das Internet?

Nur für den CI-Teil, der GitHub oder GitLab fragt. `--no-ci` bleibt offline und lässt diesen Teil weg.

### Warum wird ein Projekt ohne CI nicht abgewertet?

Kein CI zählt als grün, und CI, das sich nicht lesen lässt, wird weggelassen. Der Wert geht darum, wie Deploys laufen, nicht darum, welche Werkzeuge ein Projekt nutzt.

### Kann ein Skript es nutzen?

Ja. `--json` liefert jedes Projekt mit Wert, Einstufung und Teilen.
