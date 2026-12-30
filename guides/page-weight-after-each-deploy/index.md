<!-- https://deploycenter.app/guides/page-weight-after-each-deploy/ · 2026-12-30 · made by scripts/build-docs.py -->

# Page weight after each deploy: did the bundle grow?

`deploys page-weight` fetches each production home page and the scripts and style sheets it names on the same site, and adds up the bytes as sent, per kind. Each run is kept, so the next one says how much the page grew since the run before and since the first: a growing bundle shows up after the deploy that grew it. It changes nothing on the sites.

## 1. Run it

```
deploys page-weight                  # every production site, the run is kept
deploys page-weight shop-web
deploys page-weight --no-save        # look without adding to the history
deploys page-weight --json
```

The answer looks like this (made-up projects):

```
What the home pages ship, biggest first:
  shop-web  1.4 MB  (HTML 38.2 KB, JS 1.2 MB in 9 files, CSS 96.4 KB in 2)  +212.6 KB since the last run, +480.1 KB since the first
  docs-web  310.5 KB  (HTML 22.1 KB, JS 251.3 KB in 4 files, CSS 37.1 KB in 1)  unchanged since the last run
  blog-web  88.0 KB  (HTML 61.7 KB, JS 0 KB in 0 files, CSS 26.3 KB in 1)
```

## 2. How it measures

For each project's production address (its custom domain, else its URL), `curl` fetches the home page, then the scripts (`<script src>`) and style sheets (`<link rel=stylesheet>`) it names on the same site, up to 40. The bytes are counted as sent: compressed when the server compresses. Images, fonts and scripts from other sites are left out, and so is what the page loads later by itself.

Each run is kept in `page-weight.json` in the config folder, the last 60 per project, with the commit of the live deploy when the journal knows it. That is how it can say when the page grew.

## 3. When it grows

Run it after a deploy, or let a script run it each morning. When a page grew by a lot, compare the commit of that run with the one before: a new dependency or a library imported whole is the usual cause. Your bundler's own analyzer shows which module it is. Big pages build longer too: see [how to save build minutes](https://deploycenter.app/guides/save-build-minutes/).

## 4. In the Mac app and for agents

In the Mac app, the command palette has "Measure the page weight of the sites". An AI agent with the [MCP server](https://deploycenter.app/docs/integrations/mcp/) asks with `deploys_page_weight`, which always adds `--no-save`: an agent never changes your history.

## Questions

### Does deploys page-weight change anything?

Not on the sites: it fetches pages as a browser would. It keeps its own history in `page-weight.json`; `--no-save` leaves that alone too.

### Are images counted?

No. HTML, the same-site scripts and the style sheets only, as sent. Images and fonts vary by screen and are often loaded later.

### Why does a page show no answer?

The address did not answer, or answered with an error. Check it in a browser.

### Is this the same as Lighthouse?

No. It is a quick byte count over time, not a performance score. It shows when a page grew, so you know which deploy to look at.
