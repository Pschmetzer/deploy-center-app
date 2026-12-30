<!-- https://deploycenter.app/de/anleitungen/auto-deploy-wieder-einschalten/ · 2026-12-30 · made by scripts/build-docs.py -->

# Auto-Deploy wieder einschalten, für ein Projekt oder alle

Schalt zuerst den Wächter ab, sonst schaltet er Auto-Deploy binnen 30 Minuten wieder aus. Dann setzt `deploys <host> autodeploy-on <projekt>` zurück, was das Abschalten geändert hat. Nur für ein paar Stunden lässt `deploys autodeploy allow` ein Projekt bei jedem Push deployen, während der Wächter an bleibt.

## 1. Wächter aus, dann Vercel und Render

```
deploys guard schedule off                     # zuerst, sonst schaltet der Wächter es wieder ab
deploys vercel autodeploy-on shop-web          # verbindet Git wieder aus dem gemerkten Repo
deploys render autodeploy-on shop-api          # der Modus von vorher
```

Vercel braucht das Repo, das beim Abschalten in `~/.config/deploys/vercel-repos.json` gemerkt wurde; prüf danach, ob der Produktions-Branch in den Git-Einstellungen des Projekts passt.

`--all` nimmt nur zurück, was Deploy Center abgeschaltet hat; ein Projekt oder Dienst, der vorher schon aus war, bleibt aus und wird genannt. Bei Vercel verbindet es jedes Projekt, das Deploy Center getrennt hat und dessen Repo es kennt. Bei Render bekommt jeder Dienst seinen alten Modus, „On Commit“ oder „After CI Checks Pass“. `autodeploy-on --all --dry-run` zeigt vorher die Liste und ändert nichts.

## 2. Die anderen Anbieter

```
deploys cloudflare autodeploy-on docs-web      # die Einstellungen von vor off
deploys digitalocean autodeploy-on shop-app    # nur die deploy_on_push-Flags aus der gesicherten Spec
deploys coolify autodeploy-on shop-admin       # was off vorfand
deploys amplify autodeploy-on shop-landing     # Auto-Build auf dem Produktions-Branch
```

**Netlify** ist anders: Die Ignore-Regel steht in der `netlify.toml` deines Repos, die nur du änderst. Entfern die Zeile und merge; `deploys netlify autodeploy-on <site>` nimmt den Build-Hook von Deploy Center wieder weg. Bei einem Render-Blueprint entfern auch `autoDeployTrigger: off` aus der `render.yaml`, sonst schaltet der nächste Sync es wieder ab.

## 3. Oder nur für ein paar Stunden

```
deploys autodeploy allow vercel shop-web 4     # 4 Stunden Auto-Deploy; der Wächter lässt es bis dahin in Ruhe
```

Praktisch für einen Tag voller kleiner Fixes: Jeder Push deployt, und danach schaltet der Wächter Auto-Deploy von selbst wieder ab.

## 4. Den Eintrag behalten

Behalt `vercel-repos.json`, bis jedes Vercel-Projekt wieder verbunden ist: Für ein mit Deploy Center getrenntes Projekt ist es der einzige Eintrag, wovon es deployt hat. Die App zeigt die Zeile dann wieder als „deployt bei jedem Push“.

## Fragen

### Warum hat sich Auto-Deploy wieder abgeschaltet?

Der Wächter war an. Er schaltet Auto-Deploy binnen 30 Minuten überall ab, wo es wieder eingeschaltet wurde, außer eine Freigabe deckt das Projekt. Schalt zuerst den Wächter ab.

### Deployt das Einschalten sofort?

Nicht von selbst; der nächste Push baut. Vercel und Render deployen dann jeden Push wie früher.

### Muss ich ganz zurück?

Nein. Deploye ein Projekt von Hand mit `deploys deploy <projekt>`, oder erlaub Auto-Deploy nur für dieses eine.
