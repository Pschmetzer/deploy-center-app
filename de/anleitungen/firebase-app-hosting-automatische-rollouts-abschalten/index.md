<!-- https://deploycenter.app/de/anleitungen/firebase-app-hosting-automatische-rollouts-abschalten/ · 2026-12-30 · made by scripts/build-docs.py -->

# Automatische Rollouts bei Firebase App Hosting abschalten

Öffne das Backend, gehe zu **Settings → Deployment** und deaktiviere die automatischen Rollouts. Pushes auf den Live-Branch rollen dann nichts aus; lege einen Rollout in der Konsole oder mit `firebase apphosting:rollouts:create` an.

Hier geht es um App Hosting. Das klassische Firebase Hosting deployt bei einem Push nicht von selbst; das täte ein Workflow, der `firebase deploy` ausführt.

## 1. Automatische Rollouts abschalten

1. Öffne das Backend in der Firebase-Konsole unter **App Hosting**.
2. Gehe zu **Settings → Deployment**.
3. Deaktiviere die automatischen Rollouts.

## 2. Von Hand ausrollen

Öffne in der Konsole das Backend, wähle **Create rollout** und dann Branch und Commit. Mit der CLI:

```
firebase apphosting:rollouts:create BACKEND_ID --git-branch main
```

Das startet einen Build und einen Rollout.

## 3. Oder Rollouts auf Pfade begrenzen

Fülle unter **Settings → Rollouts → Rollout triggers** die **Required Paths** aus. Nur Commits, die diese Pfade ändern, starten einen Rollout. Trage jeden Pfad ein, der zählt.

**Nachteile.** Eine gemergte Änderung ist erst live, wenn jemand einen Rollout anlegt. Mit Required Paths geht ein vergessener Ordner nie von selbst live.

## Wieder einschalten

Aktiviere die automatischen Rollouts an derselben Stelle oder leere **Required Paths**.

## Fragen

### Kann ich einen älteren Commit ausrollen?

Ja. Lege einen Rollout an und gib die Commit-ID an, in der Konsole oder mit `--git-commit`.

### Ändert das die Live-Seite?

Nein. Die Einstellung zu ändern rollt nichts aus.

### Betrifft das Firebase-Hosting-Seiten?

Nein. Es ist eine Einstellung des App-Hosting-Backends.
