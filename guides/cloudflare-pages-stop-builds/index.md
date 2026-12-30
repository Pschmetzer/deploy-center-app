<!-- https://deploycenter.app/guides/cloudflare-pages-stop-builds/ · 2026-12-30 · made by scripts/build-docs.py -->

# How to stop Cloudflare Pages building on every push

In the Pages project open **Settings → Build → Branch control**, turn off **automatic production branch deployments** and set **Preview branch** to **None**. A push then builds nothing and no longer uses one of your monthly builds. Deploy by hand when you want to ship.

Cloudflare does not charge per build. Pages plans have a **build count limit**, and every push to a connected repository, and every push to a preview branch, uses one build. Pushing often does not cost more money, but it uses up the quota and builds queue behind each other.

(picture: With auto-deploy every push builds. Without it pushes wait, and one deploy takes them all.)

## 1. In the dashboard

1. Open **Workers & Pages**, then your project, then **Settings → Build → Branch control**.
2. Turn off **Enable automatic production branch deployments**.
3. Under **Preview branch**, choose **None**, and save.

**Trade-offs.** No push builds anything, preview deployments per pull request included. A project made by direct upload (wrangler) has no Git connection, so pushes never build it and there is nothing to turn off.

## 2. Deploying afterwards

Whether Cloudflare builds a deployment you create by hand while production deployments are off is not documented. It may build, or it may create a deployment that is skipped. Check with one real build before you rely on it, and keep an eye on the deployment's stage the first time.

## Cloudflare Pages in Deploy Center

[Deploy Center](https://deploycenter.app/) supports Cloudflare Pages as an opt-in host: `deploys providers enable cloudflare`, then `pbpaste | deploys cloudflare set-key` with an API token that has **Cloudflare Pages: Edit**. `deploys cloudflare off <project>` sets both switches off and remembers what they were, `deploys cloudflare selftest <project> --yes` runs the one real build described above, and `deploys cloudflare deploy <project>` deploys the newest commit of the production branch. `deploys cloudflare on <project>` puts the old values back. Details: [the Cloudflare Pages provider docs](https://deploycenter.app/docs/cloudflare-pages/).

An example: 3 projects × 30 pushes a day are 90 builds a day, about 1,980 in a month of 22 working days. One deploy a day per project makes 66. If your plan bills builds, multiply by your own price per build: [the calculator with these numbers](https://deploycenter.app/vercel-build-cost-calculator/?p=3&u=30&d=1&w=22).

**Rather run a script?** The [shutdown script generator](https://deploycenter.app/shutdown-script-generator/) writes one for your host that turns auto-deploy off, and one that turns it back on.

## Questions

### Does Cloudflare charge for each build?

No. Pages plans have a build count limit per month instead. Every push to a connected repository uses one build, and so does each preview branch push.

### Which settings stop push builds?

Automatic production branch deployments and the preview branch, under Settings, Build, Branch control. Both have to be off for a push to build nothing.

### Do direct upload projects build on push?

No. A project made by direct upload with wrangler has no Git connection, so pushes never build it.

### Does Deploy Center support Cloudflare Pages?

Yes, as an opt-in host: deploys providers enable cloudflare. It turns both switches off, remembers their old values, and can turn them back on.
