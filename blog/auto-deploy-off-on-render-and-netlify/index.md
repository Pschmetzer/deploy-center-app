<!-- https://deploycenter.app/blog/auto-deploy-off-on-render-and-netlify/ · 2026-12-30 · made by scripts/build-docs.py -->

# Auto-deploy off on Render and Netlify: what changes

With auto-deploy off, a push to the deploy branch no longer starts a build on the host. The code is on GitHub, production stays on the last build, and you deploy when you decide. The switch is per service, so check each one.

## What stops and what stays

A push still reaches GitHub, CI still runs and pull requests still merge. What stops is the host building production by itself. That is the point: ten merged pull requests become one build when you deploy, not ten.

The click path differs per host. The guides have it: [Render](https://deploycenter.app/guides/render-auto-deploy-off/), [Netlify](https://deploycenter.app/guides/netlify-stop-builds/). Deploy Center turns auto-deploy off on Vercel and Render in one click; on Netlify and other hosts it is opt-in.

## Deploying afterwards

```
deploys changed
deploys render deploy my-service
deploys deploy-changed --yes
```

`changed` lists what is merged and not live. `render deploy` starts one Render service; `deploy-changed --yes` starts everything that has changes, and without `--yes` it only shows the list. Add `--no-cache` to a Render deploy when you need a build without the host's cache.

## See which services are manual

```
deploys list --platform render --manual
deploys list --platform render --auto
```

`--manual` shows services where a push does not build; `--auto` shows the ones that still build by themselves. Run the second after a change on the host, because a service made later starts with auto-deploy on.

## Render has no billing API

Render shows pipeline minutes, not dollars, unless you give a price: set `DEPLOYS_RENDER_USD_PER_MIN` and `simulate` and `ledger` will price them. Without it the dollars stay unknown instead of guessed.

## Questions

### Does auto-deploy off stop previews too?

It is about the deploy branch. Previews are a separate setting on each host. See the guide for bots and previews.

### Can auto-deploy come back by itself?

A new service starts with it on, and a person can switch it on in the dashboard. The guard command turns it off again if it returns.

### Do I need Deploy Center to deploy afterwards?

No. The dashboard works. Deploy Center batches the pending changes and shows what is waiting.
