<!-- https://deploycenter.app/de/vergleich/deploy-center-oder-vercel-cli-skripte/ · 2026-12-30 · made by scripts/build-docs.py -->

# Deploy Center oder eigene Skripte um die Vercel-CLI

Für ein oder zwei Projekte genügt ein Skript um `vercel deploy --prod`, ohne ein weiteres Werkzeug zu lernen. Bei vielen Projekten oder mehreren Anbietern schreibst du nach und nach das Drumherum: was wartet, in welcher Reihenfolge, ob CI grün ist, und wie es zurückgeht. Deploy Center ist dieses Drumherum und nutzt darunter API und CLI von Vercel.

## Nebeneinander

|  | Eigenes Skript mit der Vercel-CLI | Deploy Center |
| --- | --- | --- |
| Ein Projekt deployen | `vercel deploy --prod` in seinem Ordner | `deploys deploy web`, von überall |
| Viele deployen | eine Schleife über Ordner, die du pflegst | `deploys deploy-changed --yes`: nur Projekte mit wartenden Commits |
| Sehen, was wartet | Live-Commit und Branch selbst vergleichen | `deploys changed` |
| Builds pro Push stoppen | ein API-Aufruf je Projekt und eine Notiz des Repositorys | `deploys vercel autodeploy-off --all`, merkt sich das Repository |
| Zurückgehen | `vercel rollback` | `deploys vercel rollback web`; `deploys verify` kann es tun, wenn die Website mit Fehlern antwortet |
| Auf CI warten | eine Abfrage, die du schreibst | `--when-green` |
| Andere Anbieter | je Anbieter ein weiteres Skript | dieselben Befehle |
| Ein Protokoll | was du mitschreibst | ein Journal aller hier gestarteten Deploys |
| Was du pflegst | dein Skript | Updates eines Werkzeugs |

## Wann ein Skript besser ist

- Ein Projekt, eine Person, ein Anbieter.
- Du brauchst einen Schritt, den kein Werkzeug hat, zum Beispiel lokal bauen und mit `--prebuilt` hochladen.
- Das Skript läuft schon in einer Pipeline, die dein Team prüft.

## Wann Deploy Center besser ist

- Mehrere Projekte teilen sich Repositorys, und niemand weiß, welche davon hinterher sind.
- Agenten oder Kollegen pushen oft, und die Produktion soll einmal am Tag live gehen.
- Du nutzt auch Render, Netlify oder einen anderen Anbieter.

## Beides nutzen

`deploys` ist ein Kommandozeilenwerkzeug, ein Skript kann es also aufrufen. `deploys changed --json` gibt einem Skript die wartenden Projekte, und [die Exit-Codes sind beschrieben](https://deploycenter.app/de/anleitungen/deploys-in-skripten-exit-codes-und-json/).

## Fragen

### Ersetzt Deploy Center die Vercel-CLI?

Nein. Es nutzt ihre Anmeldung oder ein Token, das du speicherst. Alles andere, was die Vercel-CLI kann, bleibt dort.

### Gibt es das nur für den Mac?

Die App ja. Der Befehl `deploys` läuft auch unter Linux, in WSL und in CI.

### Komme ich wieder davon weg?

Ja. `deploys vercel autodeploy-on --all` verbindet die Projekte, die es getrennt hat, und deine Skripte laufen die ganze Zeit weiter.
