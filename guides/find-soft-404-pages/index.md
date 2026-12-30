<!-- https://deploycenter.app/guides/find-soft-404-pages/ · 2026-12-30 · made by scripts/build-docs.py -->

# Find soft 404 pages: does a missing page answer 404?

A soft 404 is a page that says "not found" but answers with status 200. Search engines index it, uptime monitors and link checkers see nothing wrong. `deploys notfound-check` asks each production site for a made-up path that cannot exist and reports the status it gets: 404 is right, 200 is a soft 404, a 5xx is a server error. It only reads.

## 1. Run it

```
deploys notfound-check
deploys notfound-check shop-web
deploys notfound-check --json
```

The answer looks like this (made-up projects):

```
Missing pages on the production sites, most problems first:
  vercel:shop-web  /deploys-notfound-check-1797170000123  200 SOFT 404
    PROBLEM  a missing page answers 200: a soft 404
  netlify:docs-web  /deploys-notfound-check-1797170000123  404 ok
    note     the 404 page has no link back to the site
  render:blog-web  /deploys-notfound-check-1797170000123  404 ok
Answer unknown paths with status 404 (for a single-page app: a 404 rewrite for paths the app does not know). Nothing was changed here.
```

With a soft 404 or a server error the command exits 1, so it fits a script; `--exit-zero` keeps 0.

## 2. Why a soft 404 hurts

A missing page that answers 200 looks like a real page. Search engines may index the error page under many addresses, old links never drop out of the index, and a monitor or [link checker](https://deploycenter.app/guides/find-broken-links-on-your-sites/) cannot tell a broken link from a working one. It is common for single-page apps that answer every path with `index.html`.

The check also notes a redirect instead of a 404 (sending every unknown path to the home page is a soft 404 in disguise) and a 404 page with no link back to the site.

## 3. Fix it

Answer unknown paths with status 404. On a static host, make sure a `404.html` exists; Vercel, Netlify and Cloudflare Pages then send it with status 404. For a single-page app, rewrite only the app's own routes to `index.html`, not every path:

```
{
  "rewrites": [
    { "source": "/app/:path*", "destination": "/index.html" }
  ]
}
```

```
# public/_redirects: only the app's own routes go to index.html
/app/*   /index.html   200
/*       /404.html     404
```

A server-rendered app sets the status itself: `notFound()` in Next.js, or `res.status(404)` in Express. Deploy the change yourself, then run the check again.

## 4. In the Mac app and for agents

The Mac app's "Site checks" card in Settings → Websites & Domains has a row for missing pages, and `deploys site-check` runs it with the other checks. An AI agent with the [MCP server](https://deploycenter.app/docs/integrations/mcp/) asks with `deploys_notfound_check`.

## Questions

### Does deploys notfound-check change anything?

No. It asks one made-up address per site and prints what came back. Nothing starts a build, a deploy or a rollback without a click or a command with `--yes`.

### Which address does it ask?

A path like `/deploys-notfound-check-` followed by a number, which no site has. It follows up to five redirects.

### Is a redirect to the home page fine?

Not for search engines: Google treats it as a soft 404. Answer 404 and offer a link to the home page on the 404 page instead.
