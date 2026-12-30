<!-- https://deploycenter.app/de/anleitungen/vercel-previews-je-branch-abschalten/ · 2026-12-30 · made by scripts/build-docs.py -->

# Vercel Preview-Deployments je Branch abschalten

Führe die Branches unter `git.deploymentEnabled` in `vercel.json` auf und setze sie auf `false`. Commits auf diesen Branches lösen kein Deployment mehr aus; jeder nicht genannte Branch tut es weiterhin.

## 1. Ein Branch

```
{
  "git": {
    "deploymentEnabled": {
      "dev": false
    }
  }
}
```

## 2. Eine Gruppe von Branches

Die Schlüssel dürfen [minimatch](https://github.com/isaacs/minimatch)-Muster sein. Das hält jeden Branch an, der mit `internal-` beginnt:

```
{
  "git": {
    "deploymentEnabled": {
      "internal-*": false
    }
  }
}
```

Ein einzelnes `*` passt nicht auf `/`. Für Branch-Namen mit Schrägstrich nimm `dependabot/**`.

## 3. Nur der Produktions-Branch

Passt ein Branch auf mehrere Regeln und eine davon ist `true`, wird deployt. So baut nur `main`:

```
{
  "git": {
    "deploymentEnabled": {
      "**": false,
      "main": true
    }
  }
}
```

Um automatische Deployments für alle Branches abzuschalten, setze `"deploymentEnabled": false`.

**Nachteile.** Ein Pull Request aus einem angehaltenen Branch hat keine Preview-Adresse.

## Wieder einschalten

Entferne den Eintrag aus `vercel.json` und pushe. Nicht genannte Branches werden standardmäßig deployt.

## Fragen

### Ist das dasselbe wie der Ignored Build Step?

Nein. Der Ignored Build Step läuft, nachdem ein Deployment gestartet wurde, und bricht es ab. Diese Einstellung verhindert, dass der Branch eines auslöst.

### Wird das Repository getrennt?

Nein. Das Projekt behält Repository und Produktions-Branch.

### Was gilt für einen neuen Branch?

An. Vercel behandelt jeden nicht genannten Branch als `true`.
