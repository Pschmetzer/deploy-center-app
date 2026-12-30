<!-- https://deploycenter.app/blog/a-green-deploy-is-not-a-working-site/ · 2026-12-30 · made by scripts/build-docs.py -->

# A green deploy is not a working site

A deploy that turns green proves the build ran and the files are served. It says nothing about the security headers a config change dropped, the sitemap that now points at staging or the missing page that answers 200. One read-only command checks fifteen of those after each deploy.

## What "Ready" checks

Vercel, Render and Netlify mark a deploy as ready when the build command exited 0 and the output is uploaded. Some run a health check on a port. None of them opens your home page and reads it the way a browser, a search engine or a screen reader does. That is fair: they cannot know what your site should look like. But it means the green dot covers the build, not the site.

## Five things a deploy breaks without failing

- **Headers.** A rewritten `vercel.json`, `netlify.toml` or `_headers` file drops HSTS or the frame protection. The site looks the same.
- **Redirects.** A new domain is added, the old one points nowhere or redirects twice. Bookmarks and links from other sites end in an error.
- **The sitemap.** The build bakes in a preview URL, and the sitemap lists addresses on another host. Search engines index staging.
- **Missing pages.** A single-page app's fallback answers every address with 200, so a deleted page is a "soft 404" that stays in search results.
- **Images.** A designer drops a 2 MB PNG into the hero; an image without alt text is read out as its file name.

None of these makes the build fail. Each is found in seconds once you look.

## One command after each deploy

```
deploys site-check
deploys site-check shop-web
```

`deploys site-check` runs fifteen checks of each production site side by side: DNS, search engines, security headers, redirects, mixed content, cookies, cache, compression, head tags, TLS, missing pages, security.txt, images, the sitemap and accessibility. It prints one line per check and exits 1 when one found a problem, so it fits at the end of a deploy script; `--exit-zero` keeps 0, `--json` gives every check's answer. It only reads.

## What to fix first

A site that does not answer or a TLS problem first, then missing security headers and broken redirects, then the sitemap and missing pages, then images and head tags. Each check has its own guide with the fix; the [site check guides](https://deploycenter.app/guides/#sites) list them. In the Mac app the same checks are the "Site checks" card in Settings → Websites & Domains; an AI agent with the [MCP server](https://deploycenter.app/docs/integrations/mcp/) uses the `site-health` prompt.

## Questions

### Does deploys site-check change anything?

No. It fetches each production home page and a few addresses around it, and prints. Nothing starts a build, a deploy or a rollback without a click or a command with `--yes`.

### Why not run it in CI?

You can: it exits 1 on a problem. After the deploy is the better moment, though, because it checks what is live, not what the build produced.

### Which sites does it check?

The production domains of your connected projects. `deploys site-check shop-web` limits it to one project; the DNS check always covers every custom domain.
