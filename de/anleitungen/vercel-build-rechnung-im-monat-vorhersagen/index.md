<!-- https://deploycenter.app/de/anleitungen/vercel-build-rechnung-im-monat-vorhersagen/ · 2026-12-30 · made by scripts/build-docs.py -->

# Die Vercel-Build-Rechnung dieses Monats vorhersagen

Führe `deploys forecast` aus. Der Befehl liest, was Vercel in diesem Monat schon berechnet hat, teilt es durch die vergangenen Tage, rechnet auf das Monatsende hoch, verteilt die Kosten danach, wie oft jedes Projekt deployt hat, und warnt, wenn die Prognose sich dem Budget nähert, das du mit `deploys budget set` gesetzt hast.

Die Build-Rechnung überrascht, weil sie erst nach dem Monat kommt. Die Hochrechnung ist einfach: Kosten die ersten zehn Tage eines Monats mit 30 Tagen 12 $, endet der Monat bei etwa 36 $. `deploys forecast` rechnet das für dich aus und zeigt, welche Projekte die Kosten treiben. Es ist eine Schätzung, und das steht auch dabei.

## 1. Ein Budget setzen

Mit dem Budget vergleicht die Prognose ihre Zahl. Es wird auf deinem Mac gespeichert.

```
deploys budget set 50
```

## 2. Die Prognose starten

```
deploys forecast
deploys forecast --warn 70   # ab 70 % des Budgets warnen
deploys forecast --json
```

Die Ausgabe sieht so aus (erfundene Zahlen):

```
Forecast for 2026-11 (day 10 of 30), an estimate
  Spent so far: $12
  End of month: about $36 of the $50 budget
  Per project (deploys this month, share of the spend by deploys):
    vercel/example-web: 31 deploys, about $27.9
    vercel/example-api: 9 deploys, about $8.1
```

Standardmäßig erscheint eine Warnung ab 80 Prozent des Budgets (`--warn` ändert das). Liegt die Prognose über dem Budget, endet der Befehl mit Exit-Code 1. So kann ein geplanter Job oder ein CI-Schritt daran scheitern.

## 3. Die Zahlen richtig lesen

Die Kosten kommen aus der Abrechnung von Vercel. Die Aufteilung je Projekt kommt aus dem Deploy-Journal auf deinem Mac, deshalb zählen dort nur Deploys, die über Deploy Center liefen. Für Render gibt es hier keine Abrechnungs-API, seine Projekte zeigen nur die Zahl der Deploys. Am Monatsanfang ist die Prognose grob, und ein einziger großer Build verschiebt sie stark.

**Was du beachten musst.** Die Prognose zeigt den Trend, keine Rechnung. Die genaue Zahl steht auf der Usage-Seite deines Anbieters. Um den Trend zu ändern, schalte zuerst die Builds ab, die niemand braucht: [Vercel Auto-Deploy abschalten](https://deploycenter.app/de/anleitungen/vercel-auto-deploy-abschalten/).

## 4. Eine Grenze je Vercel-Team

Du baust für mehrere Vercel-Teams, als Agentur oder mit einem Nebenprojekt? `deploys team-budget` gibt jedem Team eine eigene Monatsgrenze neben dem einen Budget, liest die Ausgaben jedes Teams einzeln und rechnet sie genauso aufs Monatsende hoch.

```
deploys team-budget set team_shop 20 --name "Shop team"   # 20 $ im Monat für dieses Team
deploys team-budget                                    # Ausgaben, Prognose und Grenze jedes Teams
deploys team-budget off team_shop
```

```
Vercel build spend per team this month (forecast to the end of the month, an estimate):
  Shop team (team_shop): $12 so far, about $26 by the end of the month, 130 % of $20  OVER
  Docs team (team_docs): $3 so far, about $7 by the end of the month, 35 % of $20
```

Es warnt nahe der Grenze (standardmäßig bei 80 %, `--warn`) und endet mit 1, wenn die Prognose eines Teams darüber liegt, für Cron oder CI. Es ist nur eine Warnung: Nichts wird angehalten oder gestartet, und die Bremse von `deploy-changed --yes` bleibt das gemeinsame Budget. Die Ausgabe ist englisch.

## Fragen

### Ist die Prognose die echte Rechnung?

Nein. Sie rechnet den Monat aus den bisherigen Kosten hoch. Ein großer Build spät im Monat verschiebt sie, und die Aufteilung je Projekt ist geschätzt.

### Geht das auch für Render oder Netlify?

Gelesen werden nur die Kosten bei Vercel. Für Render gibt es hier keine Abrechnungs-API, deshalb zeigen seine Projekte nur die Zahl der Deploys ohne Dollarbeträge.

### Kann ein Skript die Prognose nutzen?

Ja. `deploys forecast --json` gibt die Zahlen aus, und der Exit-Code ist 1, wenn die Prognose über dem Budget liegt.

### Woher kommt das Budget?

Aus `deploys budget set`, zum Beispiel `deploys budget set 50`. Ohne Budget läuft die Prognose trotzdem und sagt, dass keines gesetzt ist.
