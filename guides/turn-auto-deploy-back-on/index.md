<!-- https://deploycenter.app/guides/turn-auto-deploy-back-on/ · 2026-12-30 · made by scripts/build-docs.py -->

# Turn auto-deploy back on, for one project or all of them

Turn the guard off first, or it switches auto-deploy off again within 30 minutes. Then `deploys <host> autodeploy-on <project>` puts back what turning it off changed. For a few hours only, `deploys autodeploy allow` lets one project deploy on push while the guard stays on.

## 1. Guard off, then Vercel and Render

```
deploys guard schedule off                     # first, or the guard turns it off again
deploys vercel autodeploy-on shop-web          # connects Git again from the remembered repo
deploys render autodeploy-on shop-api          # the mode it had before
```

Vercel needs the repo that was remembered in `~/.config/deploys/vercel-repos.json` when you turned it off; afterwards check that the production branch in the project's Git settings matches.

`--all` only takes back what Deploy Center switched off; a project or service that was off before stays off and is listed. On Vercel it connects each project that Deploy Center disconnected and whose repo it knows. On Render each service gets the mode it had, "On Commit" or "After CI Checks Pass". `autodeploy-on --all --dry-run` shows the list first and changes nothing.

## 2. The other hosts

```
deploys cloudflare autodeploy-on docs-web      # the settings from before off
deploys digitalocean autodeploy-on shop-app    # only the deploy_on_push flags from the saved spec
deploys coolify autodeploy-on shop-admin       # what off found
deploys amplify autodeploy-on shop-landing     # auto-build on the production branch
```

**Netlify** is different: the ignore rule lives in your repo's `netlify.toml`, which only you change. Remove the line and merge; `deploys netlify autodeploy-on <site>` takes Deploy Center's build hook away again. For a Render [Blueprint](https://deploycenter.app/docs/glossary/#blueprint), also remove `autoDeployTrigger: off` from `render.yaml`, or the next sync turns it off again.

## 3. Or only for a few hours

```
deploys autodeploy allow vercel shop-web 4     # 4 hours of auto-deploy; the guard leaves it alone until then
```

Useful for a busy day of small fixes: every push deploys, and afterwards the guard turns auto-deploy off again by itself.

## 4. Keep the record

Keep `vercel-repos.json` until every Vercel project is connected again: for a project disconnected with Deploy Center it is the only record of where it deployed from. The app then shows the row as deploying on every push again.

## Questions

### Why did auto-deploy turn itself off again?

The guard was on. It turns auto-deploy off within 30 minutes wherever it was turned on again, unless an allowance covers that project. Turn the guard off first.

### Does turning it back on deploy right away?

Not by itself; the next push builds. Vercel and Render then deploy every push as before.

### Do I have to go all the way back?

No. Deploy a project by hand with `deploys deploy <project>`, or allow auto-deploy for just that one.
