<!-- https://deploycenter.app/guides/find-broken-links-on-your-sites/ · 2026-12-30 · made by scripts/build-docs.py -->

# Find broken links on your production sites

`deploys link-check` gathers the links of each production home page and the addresses in its `/sitemap.xml`, and asks each one with curl. It lists the broken ones (404, any 4xx or 5xx, or no answer) with the page that links to them, most broken first. Same site only by default; `--external` checks links to other sites too. It changes nothing.

## 1. Run it

```
deploys link-check
deploys link-check shop-web --max 300
deploys link-check --external          # links to other sites too
deploys link-check --markdown          # a list for an issue
deploys link-check --json
```

The answer looks like this (made-up projects and pages):

```
Links on the production sites, most broken first:
  shop-web  60 of 148 links checked, 2 broken, 1 behind a login or a limit
    404  https://shop.example/help/returns-2024  (https://shop.example/sitemap.xml)
    no answer  https://shop.example/old-landing  (https://shop.example/)
  docs-web  41 of 41 links checked, 0 broken
Fix or remove the links, or add redirects; nothing was changed here.
```

With a broken link the command exits 1, so it fits a script or a CI step after a deploy; `--exit-zero` keeps 0.

## 2. What it asks

For each project's production address (its custom domain, else its URL), it reads the `<a href>` links of the home page and the addresses in `/sitemap.xml`. Up to `--max` (60) per site are asked, one after the other, with `HEAD`, and `GET` where a server refuses `HEAD`.

- **Broken**: 404, any other 4xx or 5xx, or no answer.
- **Not checked**: 401, 403 and 429, a login wall or a rate limit, which is not the link's fault.
- Left out: `mailto:`, `tel:`, `#` anchors and `javascript:`.

## 3. Fix what it finds

A page that moved needs a redirect from the old address, so links from other sites and search results keep working. A page that is gone needs the link removed, and the address taken out of the sitemap. Redirects go in the host's config (`redirects` in `vercel.json`, a `_redirects` file on Netlify and Cloudflare Pages). To check that http:// and the www twin redirect well, see [check your production sites](https://deploycenter.app/guides/check-your-production-sites/).

## 4. In the Mac app and for agents

In the Mac app, the command palette has "Copy broken links of the sites (Markdown)". An AI agent with the [MCP server](https://deploycenter.app/docs/integrations/mcp/) asks with `deploys_link_check`.

## Questions

### Does deploys link-check change anything?

No. It asks each address as a browser would and prints. No page, redirect or setting is changed.

### Why are only 60 links checked?

It asks one link after the other so as not to flood your site; `--max` takes up to 1000.

### Why is a link not checked?

It answered 401, 403 or 429: a login, a block for automated requests, or a rate limit. Open it in a browser to be sure.

### Are links on every page checked?

The home page's links and every address in the sitemap. A site without a sitemap is checked from its home page only.
