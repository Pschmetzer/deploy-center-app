<!-- https://deploycenter.app/compare/self-hosting-vs-managed-hosting-build-costs/ · 2026-12-30 · made by scripts/build-docs.py -->

# Self-hosting (Coolify, Dokploy) or managed hosting: who pays for a build?

On a managed host each build is counted, in minutes, credits or deployments. On your own server with Coolify or Dokploy a build costs nothing extra, but it uses the same processor and memory as your live apps. Moving to your own server does not remove needless builds; it changes who feels them.

## Side by side

|  | Your own server (Coolify, Dokploy) | Managed host (Vercel, Netlify, Render) |
| --- | --- | --- |
| What a build uses | your server's processor, memory and disk | the host's machines |
| What you pay | the server, whether it builds or not | per minute, credit or deploy, above what the plan includes |
| Ten pushes in a row | ten builds compete with your live apps, unless a separate server builds | ten builds on the bill, or in the queue |
| When it is too much | apps get slow, the disk fills with old images | a limit, a bill or a pause |
| Who keeps it running | you: updates, backups, certificates, disk space | the host |
| Stop builds on push | the Auto Deploy switch per application | a setting per project, different on each host |

This page compares how costs arise and names no prices: a server's price and your number of builds decide, and both are yours to look up.

## Work it out for your case

1. Count your builds: `deploys simulate` estimates how many the pushes to your deploy branches start in a month. Pushes to other branches come on top if previews are on.
2. On a managed host, read the build part of last month's bill. `deploys costs` lists it for Vercel.
3. For your own server, take its monthly price and the hours a month you spend on updates and backups.

If most builds are ones nobody looks at, turn them off first and compare again. The managed bill may then be small enough to stay.

## Turn the push build off on both sides

- **Coolify:** the Auto Deploy switch of the application. [Steps](https://deploycenter.app/guides/coolify-auto-deploy-off/).
- **Dokploy:** Auto Deploy in the application's settings. [Steps](https://deploycenter.app/guides/turn-off-auto-deploy-dokploy-and-dokku/).
- **Managed hosts:** [the switch on Vercel, Netlify, Render and Cloudflare compared](https://deploycenter.app/compare/stop-push-builds-compared/).

Deploy Center supports Coolify next to the managed hosts, so what is waiting shows up in one list.

## Questions

### Are builds free on my own server?

They cost no extra money, but they need room. Plan memory for a build on top of what your apps use, or build on a second server.

### Do I get previews when I host myself?

Coolify has preview deployments for pull requests. Each one is a build and a running app on your server.

### Does Deploy Center support Dokploy?

Not as its own host. A deploy webhook can be used through the generic hook provider.
