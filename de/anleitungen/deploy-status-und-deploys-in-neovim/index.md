<!-- https://deploycenter.app/de/anleitungen/deploy-status-und-deploys-in-neovim/ · 2026-12-30 · made by scripts/build-docs.py -->

# Deploy-Status und Deploys von Hand in Neovim: was wartet, warum es nicht live ist, und eine Zahl in der Statuszeile

Das Deploy-Center-Plugin für Neovim zeigt, was bei Vercel, Render und den anderen Anbietern fehlgeschlagen ist, baut oder wartet, in einer Liste, die du mit `:Deploys` öffnest. Aus einer Zeile heraus siehst du, warum ein Projekt nicht live ist, liest sein Build-Log oder deployst es; der Deploy fragt vorher. Eine Statuszeilen-Funktion zeigt `✗1 ⚙1 ⏳3` und lässt Neovim nie warten. Es ruft die `deploys`-CLI auf und hält keine Schlüssel.

## 1. Installieren

```
-- lazy.nvim, aus einem Klon des Repos
{ dir = "~/src/deploy-center/integrations/neovim",
  config = function() require("deploy-center").setup() end }
```

Oder kopier `integrations/neovim` nach `~/.local/share/nvim/site/pack/deploy-center/start/`. Es braucht Neovim 0.9 oder neuer und die `deploys`-CLI, die es in der Mac-App, in `$DEPLOYS` oder im `PATH` findet.

## 2. Die Liste öffnen

```
Deploy Center  ✗1 ⚙1 ⏳1
<CR> Aktionen · d deployen · w warum · l Log · r neu laden · q schließen

✗ shop-api   render     fehlgeschlagen
⚙ docs-web   vercel     baut
⏳ shop-web   vercel     4 Commit(s) warten
✓ site       vercel     live
```

Zuerst kommt Fehlgeschlagenes, dann was baut, dann was wartet, mit der Zahl der Commits, dann was live ist. w fragt `deploys why`, l öffnet das neueste Build-Log, r liest neu und Enter zeigt die Aktionen der Zeile. Ein Name, den es auf zwei Anbietern gibt, steht als `plattform:name` da.

## 3. Statuszeile, schon live?, deployen

```
vim.o.statusline = "%f %m%=%{v:lua.require'deploy-center'.statusline()} %l:%c"
:DeploysLive            " ist HEAD dieses Repos schon live?
:DeploysWhy shop-web    " was es aufhält, und der Befehl, der es aufhebt
:DeploysDeploy shop-web " fragt vorher; Abbrechen startet nichts
```

Die Statuszeile zeigt, was das letzte Lesen fand, und liest alle fünf Minuten im Hintergrund neu (`refresh` in `setup()`); solange alles live ist, steht nichts da. `:DeploysDeploy` fragt „shop-web (vercel) jetzt in Produktion deployen?“, mit Abbrechen als Vorgabe, und führt dann `deploys vercel deploy shop-web` aus. Eine Sperre, der Beobachter-Modus oder eine fehlende Freigabe hält es mit dem Grund der CLI an.

## Fragen

### Deployt das Plugin von selbst?

Nein. Es liest nur, außer bei :DeploysDeploy oder d in der Liste, und beide fragen, bevor etwas startet.

### Bremst es Neovim?

Nein. Die CLI läuft als Hintergrundjob; die Statuszeile gibt sofort das letzte Ergebnis zurück und liest höchstens alle refresh Sekunden neu.

### Wo sind meine Schlüssel?

Wo die CLI sie hält: im macOS-Schlüsselbund oder in der Umgebung. Das Plugin sieht sie nie.
