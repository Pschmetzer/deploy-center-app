<!-- https://deploycenter.app/guides/roll-back-netlify-cloudflare-digitalocean-coolify-amplify/ · 2026-12-30 · made by scripts/build-docs.py -->

# Roll back on Netlify, Cloudflare Pages, DigitalOcean, Coolify or Amplify

`deploys rollback <project>` puts production back on the deploy before the live one, on whichever host the project is. `--dry-run` first names that deploy and starts nothing. Netlify, Cloudflare Pages and DigitalOcean switch to a deploy that already built; Coolify rebuilds only when the old image is gone; Amplify always builds the earlier commit again.

## 1. See where it goes

```
deploys rollback shop-web --dry-run         # which deploy it goes back to, and what is live now
deploys rollback shop-web                   # asks [y/N], then rolls back
deploys rollback shop-web <deploy-id>       # back to that one instead
```

The dry run shows the id, commit and age of the target and what is live now. It is allowed in observer mode. Without `--dry-run` the command asks [y/N] in a terminal before it rolls back; without a terminal (a script, cron, CI) it stops unless you pass `--yes`. Run the dry run first. In the Mac app, **Roll back production …** asks before it starts.

## 2. What each host does

- **Netlify**: restores the newest ready production deploy older than the live one. Netlify still has its files, so it is live at once and nothing builds.
- **Cloudflare Pages**: production goes back to the newest good production deployment before the live one, without a new build.
- **DigitalOcean App Platform**: back to the deployment that was live before the active one. Each candidate is checked with DigitalOcean's rollback validation first, and the rollback is committed at once, so the app is not left pinned.
- **Coolify**: goes back to the commit of the newest finished deployment of another commit. When that image is still on the server nothing builds; otherwise Coolify builds it. It needs Coolify v4.3 or newer.
- **AWS Amplify Hosting**: Amplify has no instant rollback for Git builds, so this is a new build of the newest earlier commit that built. It costs build minutes.

## 3. After the rollback

A rollback does not undo a database migration or a changed environment variable. With auto-deploy still on, the next push deploys again, so fix forward or turn it off first. Ask the site, not the dashboard: `deploys verify <project> --path /health` checks it after a deploy and rolls back on a 5xx by itself.

## 4. A known-good commit

`deploys pin shop-web --live` remembers the commit that is live and works. `rollback --dry-run` then names it, and `deploys pin restore shop-web --yes` goes back to it later, even several deploys back.

## Questions

### Which hosts rebuild on a rollback?

AWS Amplify always does, and Coolify when the old image is no longer on the server. Netlify, Cloudflare Pages and DigitalOcean switch to a deploy that already built.

### Can I pick an older deploy than the one before?

Yes: pass its id, `deploys rollback <project> <deploy-id>`. On Coolify give the commit hash instead.

### What about Vercel, Render, Heroku or Railway?

They roll back the same way; Vercel and Render have their own guide, and Heroku, Railway and Firebase Hosting have theirs.
