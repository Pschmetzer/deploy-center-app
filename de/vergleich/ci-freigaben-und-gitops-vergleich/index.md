<!-- https://deploycenter.app/de/vergleich/ci-freigaben-und-gitops-vergleich/ · 2026-12-30 · made by scripts/build-docs.py -->

# CI-Freigaben, Argo CD, Flux oder Deploy Center

Jenkins, CircleCI und GitLab CI können eine Pipeline anhalten, bis ein Mensch sie weiterlaufen lässt. Argo CD ohne automatischen Sync wartet auf einen Sync; Flux wendet Änderungen selbst an, bis du es anhältst. Deploy Center sammelt, was über Projekte und Anbieter hinweg wartet, und startet es auf deinen Klick.

## Nebeneinander

|  | Jenkins / CircleCI / GitLab CI | Argo CD | Flux | Deploy Center |
| --- | --- | --- | --- | --- |
| Wo es wartet | In der Pipeline: `input`-Schritt, Job mit `type: approval`, Job mit `when: manual` | Eine Anwendung ist nicht synchron | Nur solange angehalten | Ein Projekt hat Commits, die nicht live sind |
| Standard | Läuft durch, bis du eine Freigabe einbaust | Wartet, wenn kein automatischer Sync eingestellt ist | Gleicht selbst ab | Schaltet Push-Builds beim Anbieter ab |
| So gibst du frei | Auf der Seite der CI zustimmen | `argocd app sync` oder der Sync-Knopf | `flux resume` | Ein Klick oder ein Befehl mit `--yes` |
| Gedacht für | Jede Build-Pipeline | Kubernetes | Kubernetes | Plattformen wie Vercel und Render |
| Eigener Server | Jenkins ja; die anderen gehostet oder selbst betrieben | Im Cluster | Im Cluster | Keiner |

## Was wofür

- **Deine CI baut und deployt:** Nimm ihre manuelle Freigabe.
- **Kubernetes mit GitOps:** Argo CD mit manuellem Sync, oder Flux mit Suspend für die Zeiten, in denen nichts rausgehen soll.
- **Plattformen, die bei jedem Push bauen:** Deploy Center. Argo-CD-Anwendungen kennt es auch, als zuschaltbaren Anbieter.

**Eine Freigabe hält nur auf, was durch sie läuft.** Baut ein Anbieter zusätzlich bei demselben Push, wartet dieser Build nicht auf deine CI.

## Fragen

### Ersetzt Deploy Center ein CI-System?

Nein. Es führt keine Builds oder Tests aus. Es entscheidet, wann ein Anbieter baut, und kann auf grüne Prüfungen warten.

### Wie arbeitet es mit Argo CD?

Schalte den Anbieter argocd ein. Auto-Deploy aus entfernt die automatische Sync-Regel der Anwendung, an stellt sie wieder her.

### Hat Flux eine manuelle Freigabe?

Nicht von Haus aus. Du hältst eine Kustomization oder ein HelmRelease an und setzt es fort, wenn die Änderung angewendet werden soll.
