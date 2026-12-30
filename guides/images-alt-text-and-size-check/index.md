<!-- https://deploycenter.app/guides/images-alt-text-and-size-check/ · 2026-12-30 · made by scripts/build-docs.py -->

# Images on your home pages: alt text, broken and oversized

`deploys image-check` reads the first 20 images of each production home page and fetches each once. Problems: an `<img>` with no `alt` attribute, an image that does not load, and an image over 500 KB. Notes: no width and height, which makes the page jump while it loads, and a JPEG or PNG over 100 KB, where WebP or AVIF is usually far smaller. It only reads.

## 1. Run it

```
deploys image-check
deploys image-check shop-web
deploys image-check --json
```

The answer looks like this (made-up projects and files):

```
Images on the production home pages, most problems first:
  vercel:shop-web  14 images, 3 problems, 2 notes
    /img/hero.png
      PROBLEM  1840 KB
      note     no width and height
    /icons/cart.svg
      PROBLEM  no alt attribute
    https://cdn.example/old-banner.jpg
      PROBLEM  does not load (404)
  netlify:docs-web  4 images
Give each <img> an alt text (alt="" when it only decorates) and shrink or convert the big ones. Nothing was changed here.
```

With a problem the command exits 1, so it fits a script after a deploy; `--exit-zero` keeps 0.

## 2. What it checks

- **No alt attribute**: a screen reader reads out the file name instead. `alt=""` is right for an image that only decorates, and is not flagged.
- **Does not load**: any answer that is not 2xx or 3xx, such as an image deleted in the last deploy.
- **Over 500 KB**: one image that size can be most of the page's weight on a phone.
- Notes: no `width` and `height` (layout shift), a JPEG or PNG over 100 KB.

Images inlined as `data:` addresses are not fetched. For the weight of the whole page, see [page weight after each deploy](https://deploycenter.app/guides/page-weight-after-each-deploy/).

## 3. Fix it

```
<!-- describes something: say what it shows -->
<img src="/img/team.webp" alt="The team at the 2026 launch" width="1200" height="630">

<!-- only decoration: an empty alt, so screen readers skip it -->
<img src="/img/divider.svg" alt="" width="800" height="12">

<!-- a big photo: a modern format, the PNG as fallback -->
<picture>
  <source srcset="/img/hero.avif" type="image/avif">
  <img src="/img/hero.png" alt="Shop front page on a phone" width="1600" height="900">
</picture>
```

Next.js `next/image`, Astro `<Image>` and Nuxt Image set width and height and convert the format for you. Deploy the change yourself, then run the check again.

## 4. In the Mac app and for agents

The Mac app's "Site checks" card in Settings → Websites & Domains has a row for images, and `deploys site-check` runs it with the other checks. An AI agent with the [MCP server](https://deploycenter.app/docs/integrations/mcp/) asks with `deploys_image_check`.

## Questions

### Does deploys image-check change anything?

No. It reads one page per site, fetches its images once and prints. Nothing starts a build, a deploy or a rollback without a click or a command with `--yes`.

### Why only 20 images?

Enough to catch the hero image, the logo and the icons in the header, without loading a whole gallery on every run.

### What makes a good alt text?

What the image tells someone who cannot see it, in a few words. Not "image of", not the file name. A logo that links home: the site's name.
