<!-- https://deploycenter.app/guides/accessibility-basics-of-your-home-page/ · 2026-12-30 · made by scripts/build-docs.py -->

# Accessibility basics of your home pages, checked after each deploy

`deploys access-check` reads the HTML of each production home page as it is served and flags what most often locks people out: links and buttons with no text a screen reader could say, form fields with no label, and a viewport that blocks zooming. It also notes a missing or doubled `<h1>`, heading levels that skip and iframes without a title. It only reads, and it is a first look, not an audit.

## 1. Run it

```
deploys access-check
deploys access-check shop-web
deploys access-check --json
```

The answer looks like this (made-up projects):

```
Accessibility basics of the production home pages, most problems first:
  vercel:shop-web  48 links, 6 buttons, 2 form fields
    PROBLEM  3 links without text (e.g. /cart)
    PROBLEM  1 form field without a label (email)
    PROBLEM  the viewport blocks zooming
    note     heading levels skip: h2 → h4
  netlify:docs-web  120 links, 2 buttons, 1 form field
    note     no <h1>
Give icon links and buttons an aria-label, every form field a <label>, and let people zoom. Only the HTML as served was read. Nothing was changed here.
```

With a problem the command exits 1, so it fits a script after a deploy; `--exit-zero` keeps 0.

## 2. What it looks for

- **Links and buttons without a name**: no words, no `aria-label` or `title`, and no image with alt text inside. A screen reader says "link" and nothing more; icon buttons are the usual cause.
- **Form fields without a label**: no `<label for>`, no wrapping `<label>`, no `aria-label`, `aria-labelledby` or `title`. A placeholder is not a label: it disappears as soon as someone types.
- **Zoom blocked**: `user-scalable=no` or `maximum-scale=1` in the viewport stops people who need larger text.
- Notes: no `<h1>` or more than one, heading levels that skip (h2 to h4), iframes without a title.

Only the HTML as served is read: what a script adds later is not seen. Images without alt text are [`deploys image-check`](https://deploycenter.app/guides/check-your-production-sites/).

## 3. Fix it

```
<!-- an icon link: give it a name -->
<a href="/cart" aria-label="Cart"><svg aria-hidden="true">…</svg></a>

<!-- a form field: a label, not only a placeholder -->
<label for="email">Email</label>
<input id="email" type="email" placeholder="you@example.com">

<!-- let people zoom -->
<meta name="viewport" content="width=device-width, initial-scale=1">
```

Deploy the change yourself, then run the check again. For a full review, test with a screen reader (VoiceOver on the Mac: Command-F5) and a tool such as axe or Lighthouse.

## 4. In the Mac app and for agents

The Mac app's "Site checks" card in Settings → Websites & Domains has a row for accessibility, and `deploys site-check` runs it with the other checks. An AI agent with the [MCP server](https://deploycenter.app/docs/integrations/mcp/) asks with `deploys_access_check`.

## Questions

### Does deploys access-check change anything?

No. It reads one page per site and prints. Nothing starts a build, a deploy or a rollback without a click or a command with `--yes`.

### Does a clean result mean my site is accessible?

No. It checks a few basics in the HTML of the home page. Contrast, keyboard use, focus order and content added by scripts need a real test.

### Why only the home page?

It is the page most people land on, and the header and navigation it shares with every other page are where unnamed icon links usually sit.
