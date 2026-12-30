<!-- https://deploycenter.app/guides/check-your-sitemap-after-each-deploy/ · 2026-12-30 · made by scripts/build-docs.py -->

# Check your sitemap after each deploy: found, readable, addresses that answer

`deploys sitemap-check` finds each production site's sitemap through the `Sitemap:` line of robots.txt, else at `/sitemap.xml`, counts its addresses and asks the first ten. Problems: a sitemap named in robots.txt that does not load as XML, addresses on another host (often staging), and addresses that answer 404 or 500. Notes: no sitemap, addresses that redirect, no lastmod, a newest lastmod over 180 days old. It only reads.

## 1. Run it

```
deploys sitemap-check
deploys sitemap-check shop-web
deploys sitemap-check --json
```

The answer looks like this (made-up projects and domains):

```
Sitemaps of the production sites, most problems first:
  vercel:shop-web  412 addresses in https://shop.example/sitemap.xml
    PROBLEM  addresses on another host, e.g. https://shop-staging.example/products
    note     2 addresses redirect; list the final ones
  netlify:docs-web  none
    note     no sitemap (not in robots.txt, none at /sitemap.xml)
  render:blog-web  86 addresses in https://blog.example/sitemap.xml
    note     newest lastmod is 240 days old
Regenerate the sitemap from the deployed pages (most frameworks have a plugin) and name it in robots.txt. Nothing was changed here.
```

With a problem the command exits 1, so it fits a script after a deploy; `--exit-zero` keeps 0.

## 2. What it checks

- **Found and readable**: the sitemap named in robots.txt, else `/sitemap.xml`. For a sitemap index, its first sitemap. One named in robots.txt that does not load as XML is a problem; no sitemap at all is a note.
- **On the site**: an address on another host, usually staging or a preview URL baked in at build time.
- **Answering**: the first ten addresses are asked without following redirects. 404 or 500 is a problem; a redirect is a note, because a sitemap should list the final address.
- **Fresh**: no `lastmod`, or a newest one more than 180 days old, hints at a sitemap that is no longer generated.

## 3. Fix it

Generate the sitemap at build time from the pages you deploy (next-sitemap, @astrojs/sitemap, the sitemap module of Nuxt, the plugin of your static site generator), with the production domain set, not a preview URL. Name it in robots.txt:

```
User-agent: *
Allow: /

Sitemap: https://shop.example/sitemap.xml
```

Deploy the change yourself, then run the check again.

## 4. In the Mac app and for agents

The Mac app's "Site checks" card in Settings → Websites & Domains has a row for the sitemap, and `deploys site-check` runs it with the other checks. An AI agent with the [MCP server](https://deploycenter.app/docs/integrations/mcp/) asks with `deploys_sitemap_check`.

## Questions

### Does deploys sitemap-check change anything?

No. It reads robots.txt, the sitemap and ten of its addresses, and prints. Nothing starts a build, a deploy or a rollback without a click or a command with `--yes`.

### Why only ten addresses?

Ten catch a sitemap that points at the wrong domain or at pages that were removed, without hammering a large site. For every link on the pages themselves, see [find broken links](https://deploycenter.app/guides/find-broken-links-on-your-sites/).

### Do I need a sitemap?

A small site with good internal links is found without one. For a shop or a docs site with many pages, it tells search engines what exists and what changed.
