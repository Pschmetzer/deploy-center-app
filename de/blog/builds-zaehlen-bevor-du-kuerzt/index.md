<!-- https://deploycenter.app/de/blog/builds-zaehlen-bevor-du-kuerzt/ · 2026-12-30 · made by scripts/build-docs.py -->

# Zähle deine Builds, bevor du sie kürzt

Fang nicht bei der Einstellung an. Fang beim Zählen an: Builds sind Pushes mal verbundene Projekte, und wenige Quellen machen meist den größten Teil aus. Finde sie, kürze sie der Reihe nach und miss erneut, mit deinen eigenen Zahlen.

## Die Formel

```
Builds pro Tag = Pushes x Projekte, die mit dem Repository verbunden sind
```

Die Zahlen unten sind ausgedacht, um die Rechnung zu zeigen, keine Messwerte. Bekommt ein Repository mit 3 verbundenen Projekten 10 Pushes am Tag, sind das 30 Builds. Zwei dieser 10 Pushes kommen von einem Bot, und das sind trotzdem 6 der 30 Builds. Hat sich in jedem Push nur ein Projekt geändert, waren 2 der 3 Builds umsonst.

Ein Push auf einen Feature-Branch baut eine Preview, also zählen Previews mit. Ein Coding-Agent, der nach jedem Schritt pusht, vervielfacht die Zahl der Pushes, ohne dass das jemand entscheidet.

## Finde heraus, woher deine kommen

```
deploys history web 20     # die letzten 20 Deploys eines Projekts
deploys costs 14           # Vercel: Kosten pro Tag der letzten 14 Tage
deploys triggers           # Builds, die niemand von hier gestartet hat, letzte 24 Stunden
deploys simulate --days 30 # eine Schätzung gegen einen Deploy am Tag
```

Die Nutzungsseite deines Anbieters ist die Referenz dafür, was er abgerechnet hat. Die Befehle helfen dir zu sehen, welche Projekte und Tage auffallen. Jede Schätzung von Deploy Center ist als Schätzung gekennzeichnet.

`simulate` zählt die Pushes auf den Deploy-Branch jedes Projekts bei GitHub und multipliziert sie mit dem Durchschnitt der letzten 20 fertigen Builds, Preview-Builds auf anderen Branches stecken also nicht in seiner Zahl. Es braucht ein angemeldetes `gh`. Der Preis pro Build kommt aus der Vercel-Abrechnung des Projekts, wenn sie bekannt ist, sonst aus dem Preis des Teams pro Build-Minute, sonst aus dem Satz, den du mit `DEPLOYS_VERCEL_USD_PER_MIN` setzt. `deploys forecast` rechnet die Build-Kosten dieses Monats bis zum Monatsende hoch. All das liest nur.

## Kürze in dieser Reihenfolge

1. **Bots und Agenten.** Ihre Branches sind viele, und niemand öffnet die Previews: [Previews sind für Menschen](https://deploycenter.app/de/blog/previews-sind-fuer-menschen/).
2. **Projekte, die ein Commit nicht berührt hat.** Siehe [Ignore-Regeln für Monorepos](https://deploycenter.app/de/anleitungen/monorepo-unveraenderte-builds-ueberspringen/).
3. **Production-Pushes.** Schalte Auto-Deploy ab und deploye einmal, was sich geändert hat, wenn du es entscheidest.
4. **Build-Dauer.** Erst jetzt lohnt sich ein schnellerer Build, denn jeder frühere Schritt entfernt ganze Builds.

## Miss erneut

Führe nach einer Woche `deploys ledger` für eine Schätzung deiner Ersparnis aus und vergleiche die Nutzungsseite des Anbieters mit der Woche davor. Taucht ein Build auf, den du nicht erwartet hast, sagen dir `deploys explain <project>` und `deploys triggers`, was ihn gestartet hat.

## Worauf du verzichtest

Weniger Builds heißt weniger Previews und einen Fix, der erst nach deinem Deploy live ist. Die Zählung sagt dir, welcher dieser Tausche billig ist: Eine Preview, die niemand öffnet, kostet Build-Zeit und gibt nichts zurück. Die ganze Liste steht in der [Anleitung zu Build-Minuten](https://deploycenter.app/de/anleitungen/build-minuten-sparen/).

## Fragen

### Warum zählen, bevor ich Einstellungen ändere?

Weil wenige Quellen meist den größten Teil der Builds machen und das Kürzen der falschen wenig spart. Die Zählung zeigt auf die richtige.

### Sind die Zahlen im Beispiel echt?

Nein. Sie sind ausgedacht, um die Formel zu zeigen. Echte Zahlen findest du auf der Nutzungsseite deines Anbieters.

### Misst Deploy Center meine Rechnung?

Es schätzt aus deinem Deploy-Verlauf und liest bei Vercel die Kosten pro Tag. Die Rechnung deines Anbieters ist die maßgebliche Quelle.

### Und wenn ich Vercel nicht nutze?

Die Formel und die Reihenfolge sind dieselben. Nimm die Nutzungsseite deines Anbieters und `deploys history` für das Projekt.
