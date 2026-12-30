<!-- https://deploycenter.app/de/anleitungen/vercel-on-demand-builds-oder-warteschlange/ · 2026-12-30 · made by scripts/build-docs.py -->

# Vercel On-Demand Concurrent Builds: wann sie sich lohnen

On-Demand Concurrent Builds lassen Builds bei Pro und Enterprise die Warteschlange überspringen; du zahlst die CPU-Minuten, die sie verbrauchen. Sie helfen, wenn jemand auf das Ergebnis wartet. Wartet niemand, reicht die Schlange.

## Was die Einstellung tut

Laut Vercel sind On-Demand Concurrent Builds in Projekten standardmäßig an. Hobby führt ein Deployment nach dem anderen aus.

## 1. Je Projekt

Unter **Settings → Build and Deployment** eines Projekts wählst du, ob alle Builds sofort laufen oder nur ein aktiver Build je Branch. Einer je Branch verhindert, dass ein fleißiger Branch mehrere alte Commits nebeneinander baut.

## 2. Nur den Eil-Build erzwingen

Wartet ein Build in der Warteschlange, öffne **Deployments**, wähle ihn und dann [**Start Building Now**](https://vercel.com/docs/builds/managing-builds#force-an-on-demand-build).

## 3. Produktion zuerst

Vercel kann außerdem [Produktions-Builds vorziehen](https://vercel.com/docs/builds/managing-builds#prioritize-production-builds), damit Previews kein Release aufhalten.

## Wie du entscheidest

On-Demand lohnt sich, wenn ein Mensch oder ein Release wartet. Nicht, wenn Pushes von Bots oder Agenten kommen und niemand die Preview ansieht. Dann schicke besser weniger zum Anbieter: siehe [Anleitung zur Warteschlange](https://deploycenter.app/de/anleitungen/build-minuten-sparen/#queue).

**Nachteile.** Parallele Builds sind früher fertig und können in derselben Stunde mehr CPU-Minuten kosten. Eine Schlange ist leichter zu überblicken und langsamer.

## Zurückstellen

Stelle die Gleichzeitigkeit des Projekts wieder wie vorher.

## Fragen

### Kostet ein wartender Build etwas?

Abgerechnet wird die Build- und Post-Build-Zeit eines laufenden Builds.

### Kann ein Projekt es nutzen und ein anderes nicht?

Ja. Es lässt sich je Projekt einstellen.

### Wird ein einzelner Build dadurch schneller?

Nein. Er startet früher. Eine größere Build-Maschine lässt ihn schneller laufen.
