<!-- https://deploycenter.app/guides/preview-links-for-pull-requests/ · 2026-12-30 · made by scripts/build-docs.py -->

# Preview links for a pull request, across every project

`deploys preview-links --pr 42` lists the preview address of every project for one pull request, ready to paste. `deploys review-queue` shows the open pull requests that have a ready preview, and `deploys stale-previews` the previews nobody needs any more. All three only read.

## 1. The previews of one pull request

```
deploys preview-links --pr 42
deploys preview-links --branch feature/checkout
deploys preview-links --pr 42 --markdown   # to paste into the pull request
deploys preview-links                      # newest ready preview per project
deploys preview-links --all                # every preview a host keeps
```

A frontend on Vercel and docs on Netlify built from the same pull request show up together (made-up projects and addresses):

```
Previews of PR #42 (2):
  shop-web (vercel)  PR #42  feature/checkout  2h ago
    https://preview-42.shop-web.example
  shop-docs (netlify)  PR #42  feature/checkout  2h ago
    https://preview-42.shop-docs.example
```

The hosts with previews are asked: Vercel, Netlify, Cloudflare Pages and Firebase preview channels.

## 2. What is ready to review

`deploys review-queue` asks GitHub for the open pull requests of your projects' repos and puts the ready previews under each, newest first:

```
deploys review-queue
deploys review-queue --no-drafts
deploys review-queue --all        # also pull requests without a ready preview
deploys review-queue --markdown
```

```
Review queue (2):
  acme/shop#42  Checkout: new payment form  by dev-one
    shop-web (vercel)  https://preview-42.shop-web.example
  acme/shop#40  Search: faster filters  [draft]  by dev-two
    shop-web (vercel)  https://preview-40.shop-web.example
```

Paste the Markdown version into the chat where reviews are asked for, and whoever reviews clicks through.

## 3. Previews to tidy up

A preview whose pull request is merged or closed, or that nobody touched for 14 days while its pull request is not open, is a candidate to remove:

```
deploys stale-previews
deploys stale-previews --days 30
```

```
Previews to tidy up (2):
  shop-web (vercel)  feature/old-banner  PR #31 is merged
    https://preview-31.shop-web.example
  shop-docs (netlify)  untouched since 23d ago
    https://preview-27.shop-docs.example
Nothing was deleted: tidy them up in each host's dashboard (Firebase: firebase hosting:channel:delete).
```

It deletes nothing. Remove the ones you do not need in the host's dashboard.

## 4. In the Mac app and for agents

The Mac app's command palette (⌘K) has "Copy preview links (Markdown)" and "Copy the review queue (Markdown)". An AI agent with the [MCP server](https://deploycenter.app/docs/integrations/mcp/) asks with `deploys_preview_links`, `deploys_review_queue` and `deploys_stale_previews`.

## Questions

### Do these commands start a deploy or delete a preview?

No. They read the hosts and GitHub and print. Nothing starts a build, a deploy or a rollback without a click or a command with `--yes`, and nothing here deletes a preview.

### Why is my host missing?

Only hosts that keep previews per pull request or branch are asked: Vercel, Netlify, Cloudflare Pages and Firebase preview channels.

### Why does the review queue stay empty?

It needs `gh`, logged in, and repos on GitHub. A pull request without a ready preview shows only with `--all`.

### Can I get JSON?

Yes. Each command takes `--json` for a script.
