<!-- https://deploycenter.app/de/vergleich/github-actions-deploy-oder-git-anbindung/ · 2026-12-30 · made by scripts/build-docs.py -->

# Deploy mit GitHub Actions oder mit der Git-Anbindung des Anbieters?

Die Git-Anbindung braucht keine Einrichtung und baut jeden Push beim Anbieter. Mit einem Workflow bestimmst du, wann deployt wird und was vorher grün sein muss, aber du schreibst ihn selbst, und er braucht ein Deploy-Token. Egal, was du wählst: Schalte das andere ab, sonst baut jeder Push zweimal.

## Nebeneinander

|  | Git-Anbindung des Anbieters | GitHub Actions |
| --- | --- | --- |
| Startet bei | jedem Push, außer eine Regel überspringt ihn | den Ereignissen, die du nennst: Push, Label, Zeitplan, Klick |
| Führt den Build aus | der Anbieter | der Anbieter, wenn der Workflow einen Hook aufruft; der Runner, wenn er einen fertigen Build hochlädt |
| Was es verbraucht | Build-Minuten oder Credits des Anbieters | dazu Actions-Minuten, bei privaten Repositorys |
| Cache | verwaltet der Anbieter | richtest du im Workflow ein |
| Secrets | Umgebungsvariablen beim Anbieter | dazu ein Deploy-Token oder eine Hook-Adresse als Repository-Secret |
| Previews | je Pull Request, von selbst | ein Schritt, den du schreibst |
| Erst Tests | je nach Anbieter, zum Beispiel „After CI Checks Pass“ bei Render | `needs:` zwischen Jobs |
| Rollback | der Knopf beim Anbieter; nichts wird neu gebaut | derselbe Knopf; ein Revert-Commit baut neu |
| Pflege | keine | der Workflow, seine festen Versionen, das Token |

## Die Rollback-Falle

Ein Rollback beim Anbieter ändert das Repository nicht. Bei beiden Wegen deployt der nächste Push wieder den neuesten Commit, auch den, den du zurückgenommen hast. Mach zusätzlich einen Revert, oder halte Deploys an, bis die Korrektur da ist.

## Auswählen

- **Git-Anbindung**, wenn jeder Push sichtbar sein soll und die Zahl der Builds nicht stört.
- **Ein Workflow**, wenn vorher etwas grün sein muss oder nur manche Merges live gehen sollen.
- **Keins von beiden beim Push**, wenn die Produktion auf einen Menschen warten soll: Schalte die Produktions-Deploys der Anbindung ab und starte das Deploy über einen Knopf, einen Befehl oder [einen Pull Request mit Label](https://deploycenter.app/de/anleitungen/vercel-aus-github-actions-deployen/).

## Nicht beides anlassen

Ein Workflow, der bei einem Push deployt, schaltet die Anbindung nicht ab. Dann [baut jeder Commit zweimal](https://deploycenter.app/de/anleitungen/warum-baut-vercel-meinen-commit-zweimal/). Bei Vercel hält `deploys vercel autodeploy-off <projekt>` oder `git.deploymentEnabled` in `vercel.json` die Hälfte des Anbieters an.

## Fragen

### Ist das Bauen im Runner billiger?

Es verschiebt die Minuten vom Anbieter zu GitHub. Für öffentliche Repositorys sind die Standard-Runner von GitHub kostenlos; bei privaten zähle beide Seiten.

### Was ist sicherer?

Die Anbindung braucht kein Token, das du aufbewahren musst. Das Token eines Workflows kann deployen; lege es in ein Environment mit Regeln und gib es keinem Workflow, der für Pull Requests aus Forks läuft.

### Wo passt Deploy Center hinein?

Es startet Deploys auf Verlangen, vom Mac, aus dem Terminal oder über [seine eigene GitHub Action](https://deploycenter.app/de/vergleich/deploy-center-oder-github-actions-gating/), die nur berichtet, bis du `deploy: true` setzt.
