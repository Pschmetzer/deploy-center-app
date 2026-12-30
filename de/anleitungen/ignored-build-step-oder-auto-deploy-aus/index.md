<!-- https://deploycenter.app/de/anleitungen/ignored-build-step-oder-auto-deploy-aus/ · 2026-12-30 · made by scripts/build-docs.py -->

# Ignored Build Step oder Auto-Deploy aus: was passt?

Nimm einen **Ignored Build Step**, wenn die meisten Pushes weiter bauen sollen und du die Ausnahmen in einem Skript beschreiben kannst. **Schalte Auto-Deploy ab**, wenn du entscheiden willst, wann die Produktion live geht: Ein Push startet nichts, und du deployst in einem Schritt, was sich geändert hat.

Beides verhindert, dass ein Push einen vollen Build kostet. Sie greifen an verschiedenen Stellen: Der Ignored Build Step ist ein Skript, das Vercel vor jedem Git-Build ausführt, und Auto-Deploy aus in Deploy Center entfernt die Git-Verbindung des Projekts, sodass ein Push nichts startet. Diese Seite stellt beides nebeneinander. Skript-Beispiele stehen in [Vercel Ignored Build Step: Skript-Beispiele und Stolperfallen](https://deploycenter.app/de/anleitungen/vercel-ignored-build-step/).

(picture: Mit Auto-Deploy baut jeder Push. Ohne warten die Pushes, und ein Deploy nimmt alle mit.)

## Nebeneinander

|  | Ignored Build Step | Auto-Deploy aus (Deploy Center) |
| --- | --- | --- |
| Bei einem Push | Vercel legt das Deployment an, klont das Repository, führt deine Prüfung aus und bricht den Build ab, wenn sie mit 0 endet. | Nichts: Die Git-Verbindung ist entfernt, also entsteht kein Deployment. |
| Wer entscheidet, was live geht | Das Skript, bei jedem Push. | Du, wenn du deployst, was sich geändert hat. |
| Vorschau-Builds | Bleiben für die Branches, die dein Skript durchlässt. | Keine bei einem Push; `deploys vercel deploy <project> --preview` baut eine von Hand. |
| Pflege | Ein Skript je Projekt (oder ein gemeinsames), das getestet werden muss; ein Fehler baut, statt zu überspringen. | Ein Befehl für alle Projekte: `deploys vercel autodeploy-off --all`. |
| Zurück | Die Einstellung entfernen. | `deploys vercel autodeploy-on <project>` verbindet Git wieder, aus dem Repository, das Deploy Center sich notiert hat. |

## Wann der Ignored Build Step passt

- **Du willst Vorschauen auf Feature-Branches** und nur ein paar auslassen: Bot-Branches, einen unveränderten Ordner, einen Commit, der es sagt.
- **Ein Projekt, eine Regel.** Das Skript ist kurz, und niemand sonst muss es pflegen.
- **Ein Monorepo**, in dem jedes Projekt nur baut, wenn sich seine eigenen Ordner geändert haben.

Beispiele für alles stehen in der [Skript-Anleitung](https://deploycenter.app/de/anleitungen/vercel-ignored-build-step/) und in [Vercel-Vorschauen für Bots und Agenten überspringen](https://deploycenter.app/de/anleitungen/vercel-bei-jedem-push-nicht-bauen/#bot-branches).

## Wann Auto-Deploy aus passt

- **Du willst einen Deploy, wenn du es entscheidest**, zum Beispiel nach den Pushes des Tages, statt eines Builds je Push.
- **Viele Projekte.** Eine Regel je Projekt ist viel Pflege; ein Befehl deckt alle ab.
- **Coding-Agenten pushen den ganzen Tag.** Ihre Pushes kosten keine Builds mehr, und du siehst, was wartet, bevor es live geht. Den Unterschied schätzt der [Build-Kosten-Rechner](https://deploycenter.app/de/vercel-build-kosten-rechner/).

Schritte: [Vercel Auto-Deploy abschalten](https://deploycenter.app/de/anleitungen/vercel-auto-deploy-abschalten/). Was sich bei Vercel und Render ändert: [Auto-Deploy aus und wieder an](https://deploycenter.app/de/docs/auto-deploy/).

## Beides zusammen

Bei Vercel stapeln sich die beiden nicht. Sobald die Git-Verbindung entfernt ist, startet ein Push keinen Build, also bleibt für den Schritt nichts zu überspringen. Willst du auf manchen Branches Vorschauen, behalte den Ignored Build Step und lass Auto-Deploy für dieses Projekt an.

## Fragen

### Kann ich Vorschau-Builds behalten und die Produktion trotzdem von Hand deployen?

Ja, mit einem Ignored Build Step, der die Produktion überspringt: Exit 0 überspringt einen Build, also baut `bash -c '[ "$VERCEL_ENV" = production ] && exit 0 || exit 1'` Vorschauen und überlässt die Produktion dir. Mit Auto-Deploy aus in Deploy Center gibt es auf Vercel keine Git-Verbindung, also baut ein Push keine Vorschau; `deploys vercel deploy <project> --preview` baut eine von Hand.

### Kostet ein übersprungener Build etwas?

Der Ignored Build Step läuft, nachdem Vercel das Deployment angelegt und das Repository geklont hat, und bricht den Build ab, bevor dein Build-Befehl läuft. Der Build-Befehl läuft nicht, aber Vercel zählt das abgebrochene Deployment trotzdem für dein Deployment-Kontingent und deine gleichzeitigen Builds. Damit gar keins entsteht, setze `git.deploymentEnabled` in `vercel.json` auf false oder schalte Auto-Deploy ab.

### Was ist bei vielen Projekten weniger Arbeit?

Ein Ignored Build Step wird je Projekt eingestellt, und ein kaputtes Skript baut, statt zu überspringen. `deploys vercel autodeploy-off --all` schaltet Auto-Deploy für alle Vercel-Projekte auf einmal ab.

### Kann ich zurück?

Ja. Entferne die Einstellung für den Ignored Build Step, oder verbinde Git mit `deploys vercel autodeploy-on <project>` wieder, aus dem Repository, das Deploy Center sich notiert hat.
