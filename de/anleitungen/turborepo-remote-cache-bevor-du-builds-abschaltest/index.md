<!-- https://deploycenter.app/de/anleitungen/turborepo-remote-cache-bevor-du-builds-abschaltest/ · 2026-12-30 · made by scripts/build-docs.py -->

# Turborepo Remote Cache: kürzere Builds, bevor du welche abschaltest

Nutzt dein Monorepo Turborepo, kann ein Build mit dem Remote Cache von Vercel die Ergebnisse von Aufgaben übernehmen, deren Eingaben gleich geblieben sind. Er ist von selbst an, wenn `turbo` in einem Vercel-Build läuft. Er verkürzt einen Build, verhindert ihn aber nicht: Klonen, Installieren und Hochladen kosten bei jedem Push weiter Zeit, die berechnet wird.

## 1. Prüfen, ob er an ist

Vercel schaltet Remote Caching für Teams mit Turborepo im Monorepo ein, in jedem Tarif. Ein Owner findet den Schalter in den Team-Einstellungen unter **Settings → Build and Deployment → Remote Caching**. Der Build-Befehl des Projekts muss über `turbo` laufen, zum Beispiel `turbo run build`.

So teilst du den Cache auch mit deinem eigenen Rechner:

```
npx turbo login
npx turbo link
```

## 2. Den Standard-Branch einmal bauen

Vercel legt Ergebnisse in getrennten Bereichen ab. Ein Push auf den Standard-Branch füllt den gemeinsamen Bereich des Repositorys. Jeder andere Branch liest diesen und seinen eigenen, schreibt aber nur in den eigenen. Der erste Build des Standard-Branches macht also spätere Branches schnell. Ein Redeploy lädt nie Ergebnisse hoch.

Deployments mit `vercel deploy` nutzen beides nicht: Sie teilen einen Cache nur mit anderen CLI-Deployments desselben Projekts.

## 3. Nach Treffern sehen

Öffne die **Run Summary** des Deployments (ab Turborepo 1.9). Sie zeigt den Cache-Status je Aufgabe, und bei einem Fehltreffer kannst du die Eingaben mit dem früheren Deployment vergleichen. Zwei häufige Gründe für Fehltreffer sind eine abweichende Umgebungsvariable und eine Datei, die sich bei jedem Build ändert.

## 4. Die Rechnung lesen, nicht das Gefühl

`vercel inspect <deployment-url>` nennt die berechnete Dauer und die CPU-Minuten. Vercel rundet auf die nächste volle Minute auf: Von 70 auf 55 Sekunden halbiert die Kosten dieses Builds, von 55 auf 30 Sekunden ändert nichts.

## Was er nicht spart

Auch ein Build, bei dem jede Aufgabe aus dem Cache kommt, startet, klont und installiert. Bauen am Tag zehn Pushes und einer wird angesehen, werden die anderen neun trotzdem berechnet. Diese Reihenfolge spart am meisten: Projekte überspringen, die ein Push nicht berührt, für den Rest den Cache nutzen, und die Produktion nur bauen, wenn du es entscheidest.

`deploys simulate` schätzt, wie viele Builds die Pushes auf deine Deploy-Branches starten; `deploys costs` zeigt, was Vercel pro Tag für Builds berechnet hat.

**Der Preis dafür.** Eine Aufgabe, die etwas liest, wovon Turborepo nichts weiß, kann ein altes Ergebnis liefern. Gib Ausgaben und Umgebungsvariablen jeder Aufgabe an, bevor du dich auf den Cache verlässt. Turborepo speichert auch Logs als Ergebnis, gib also keine Geheimnisse aus.

## Abschalten

Schalte Remote Caching in den Team-Einstellungen aus, oder führe auf deinem Rechner `npx turbo unlink` aus. Der nächste Build führt wieder jede Aufgabe aus.

## Fragen

### Brauche ich den Remote Cache neben einem Ignored Build Step?

Beide tun etwas anderes. Der Ignored Build Step entscheidet, ob ein Build läuft; der Cache verkürzt einen, der läuft.

### Geht das auch ohne Hosting bei Vercel?

Ja. CI an anderer Stelle kann den Remote Cache von Vercel mit einem Token oder OpenID Connect nutzen.

### Kann ein Fork meinen Produktions-Cache ändern?

Laut Vercel nein: Ein Fork schreibt nur in seinen eigenen Bereich, und den gemeinsamen füllen nur geprüfte Pushes auf den Standard-Branch.
