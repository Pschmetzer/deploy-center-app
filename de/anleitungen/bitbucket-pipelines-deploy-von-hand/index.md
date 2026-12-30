<!-- https://deploycenter.app/de/anleitungen/bitbucket-pipelines-deploy-von-hand/ · 2026-12-30 · made by scripts/build-docs.py -->

# Den Deploy-Schritt in Bitbucket Pipelines von Hand starten

Setze `trigger: manual` an den Deploy-Schritt in `bitbucket-pipelines.yml`. Die Schritte davor laufen bei jedem Push; der Deploy wartet, bis jemand mit Schreibrecht ihn auf der Pipelines-Seite startet.

## Die Pipeline

```
pipelines:
  branches:
    main:
      - step:
          name: Build
          script:
            - npm run build
          artifacts:
            - dist/**
      - step:
          name: Deploy
          trigger: manual
          script:
            - ./deploy.sh
```

## Die Regeln für Schritte von Hand

- Der erste Schritt einer Pipeline kann nicht manuell sein. Lass einen Build- oder Test-Schritt davor.
- Manuelle Schritte laufen in ihrer Reihenfolge und erst, wenn der Schritt davor erfolgreich war.
- Starten dürfen nur Nutzer mit Schreibrecht am Repository, in der Weboberfläche von Pipelines.

Soll eine ganze Pipeline von Hand laufen, nimm stattdessen eine [custom pipeline](https://support.atlassian.com/bitbucket-cloud/docs/pipeline-start-conditions/).

Baut dein Anbieter zusätzlich selbst aus dem Repository, schalte das dort auch ab. Sonst geht ein Push trotzdem live.

**Nachteile.** Nicht gestartete Deploy-Schritte sammeln sich. Starte den neuesten, keinen älteren Lauf, sonst deployst du einen alten Stand.

## Wieder automatisch

Entferne die Zeile `trigger: manual`.

## Fragen

### Laufen die Tests weiter bei jedem Push?

Ja. Nur der Schritt mit dem manuellen Auslöser wartet.

### Kann auch eine Stage manuell sein?

Ja. Bitbucket erlaubt `trigger: manual` an einer Stage.

### Wer kann den Deploy starten?

Jeder mit Schreibrecht am Repository.
