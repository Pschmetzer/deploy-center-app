<!-- https://deploycenter.app/de/anleitungen/deploy-status-und-deploys-in-emacs/ · 2026-12-30 · made by scripts/build-docs.py -->

# Deploy-Status und Deploys von Hand in Emacs: was wartet, warum es nicht live ist, und eine Zahl in der Modeline

Das Deploy-Center-Paket für Emacs zeigt, was bei Vercel, Render und den anderen Anbietern fehlgeschlagen ist, baut oder wartet, in einer Liste, die du mit `M-x deploy-center` öffnest. Aus einer Zeile heraus siehst du, warum ein Projekt nicht live ist, liest sein Build-Log oder deployst es; der Deploy fragt vorher mit `yes-or-no-p`. Ein Minor-Mode setzt `✗1 ⚙1 ⏳3` in die Modeline und lässt Emacs nie warten. Es ruft die `deploys`-CLI auf und hält keine Schlüssel.

## 1. Installieren

```
;; aus einem Klon des Repos
(add-to-list 'load-path "~/src/deploy-center/integrations/emacs")
(require 'deploy-center)
(deploy-center-mode-line-mode 1)
```

Es ist eine Datei, `deploy-center.el`, für Emacs 27.1 oder neuer, ohne weitere Pakete; `use-package` mit `:load-path` geht auch. Es braucht die `deploys`-CLI, die es in der Mac-App, in `$DEPLOYS` oder im `exec-path` findet.

## 2. Die Liste öffnen

```
   Project    Host    State
✗  shop-api   render  fehlgeschlagen
⚙  docs-web   vercel  baut
⏳ shop-web   vercel  4 Commit(s) warten
✓  site       vercel  live
```

Zuerst kommt Fehlgeschlagenes, dann was baut, dann was wartet, mit der Zahl der Commits, dann was live ist. w oder RET fragt `deploys why`, l öffnet das neueste Build-Log, d deployt nach einer Frage, g liest neu und q schließt. Ein Name, den es auf zwei Anbietern gibt, steht als `plattform:name` da.

## 3. Schon live?, warum, deployen

```
M-x deploy-center-is-live RET RET      ; ist HEAD dieses Repos schon live?
M-x deploy-center-why RET shop-web     ; was es aufhält, und der Befehl, der es aufhebt
M-x deploy-center-deploy RET shop-web  ; fragt; tipp yes, sonst startet nichts
```

Die Modeline zeigt, was das letzte Lesen fand, und liest alle fünf Minuten im Hintergrund neu (`deploy-center-refresh`); solange alles live ist, steht nichts da. `deploy-center-deploy` fragt „shop-web (vercel) jetzt in Produktion deployen?“, und nur ein getipptes `yes` führt `deploys vercel deploy shop-web` aus. Eine Sperre, der Beobachter-Modus oder eine fehlende Freigabe hält es mit dem Grund der CLI an.

## Fragen

### Deployt das Paket von selbst?

Nein. Es liest nur, außer bei deploy-center-deploy oder d in der Liste, und beide fragen mit yes-or-no-p, bevor etwas startet.

### Blockiert es Emacs?

Nein. Die CLI läuft als asynchroner Prozess; die Modeline gibt sofort das letzte Ergebnis zurück und liest höchstens alle deploy-center-refresh Sekunden neu.

### Wo sind meine Schlüssel?

Wo die CLI sie hält: im macOS-Schlüsselbund oder in der Umgebung. Das Paket sieht sie nie.
