<!-- https://deploycenter.app/de/anleitungen/vor-dem-push-sehen-wie-viele-builds-er-startet/ · 2026-12-30 · made by scripts/build-docs.py -->

# Vor dem git push sehen, wie viele Builds er startet

Der pre-push-Hook in `integrations/hooks` prüft vor jedem Push, welche Projekte dieses Repos noch bei jedem Push deployen, und sagt, wie viele Builds der Push starten würde: Vercel baut jeden Branch, den du pushst (den Production-Branch als Production, jeden anderen als Vorschau), Render nur den eingestellten Branch. Standardmäßig warnt er und pusht. Mit einer Zeile `git config` stoppt er den Push stattdessen.

## 1. Den Hook installieren

```
integrations/hooks/install.sh ~/code/shop-web              # oder im Repo ohne Pfad
integrations/hooks/install.sh ~/code/shop-web --uninstall  # entfernen, den alten Hook zurücklegen
```

Ein `pre-push`-Hook, den das Repo schon hat, bleibt als `pre-push.local` erhalten und läuft zuerst, mit denselben Refs; sagt er nein, stoppt der Push wie bisher. Ein Repo, das seine Hooks aus `core.hooksPath` startet (husky, lefthook, ein gemeinsamer Ordner), bleibt, wie es ist, und das Skript gibt die eine Zeile aus, die in den `pre-push`-Hook dieses Werkzeugs gehört.

## 2. Was er sagt

```
deploys: this push starts 2 build(s), auto-deploy is still on for:
  vercel  shop-web  (production, branch main)
  render  shop-api  (production, branch main)
```

Ein Projekt zählt, wenn sein Repo das Remote ist, auf das du pushst, und Auto-Deploy dort noch an ist. Die Prüfung liest beide Plattformen ohne GitHub-Aufruf und braucht ein paar Sekunden; nach `DEPLOYS_PREPUSH_TIMEOUT` Sekunden (20) gibt sie auf und lässt den Push durch. Fehlt `deploys` oder `jq`, liegt das Remote nicht auf GitHub oder geht etwas schief, geht der Push ohne ein Wort durch.

## 3. Warnen oder den Push stoppen

```
git config deploys.prepush.block true   # den Push stoppen, wenn er Builds starten würde
git push --no-verify                     # trotzdem pushen, dieses eine Mal
git config deploys.prepush.skip true    # in diesem Repo nicht prüfen
```

Warnen ist der Standard. Mit `deploys.prepush.block` stoppt der Push, wenn er Builds starten würde, und `--no-verify` pusht trotzdem. `DEPLOYS_PREPUSH=off` in der Umgebung überspringt die Prüfung für einen Push. Die dauerhafte Lösung ist, Auto-Deploy für diese Projekte abzuschalten, damit ein Push gar nicht mehr baut.

## Fragen

### Deployt oder ändert der Hook etwas?

Nein. Er liest die Plattformen und gibt eine Zeile aus; mit der Block-Einstellung kann er nur deinen eigenen Push stoppen.

### Ersetzt er meinen vorhandenen pre-push-Hook?

Nein. Der alte Hook bleibt als `pre-push.local` und läuft zuerst; `--uninstall` legt ihn zurück.

### Warum zählt ein Vorschau-Branch?

Mit verbundenem Git baut Vercel jeden Branch, den du pushst, als Vorschau, wenn es nicht der Production-Branch ist. Jeder dieser Builds zählt.
