<!-- https://deploycenter.app/guides/check-your-production-sites/ · 2026-12-30 · made by scripts/build-docs.py -->

# Check your production sites: DNS, SEO, headers

A site can be live and still be broken for visitors or hidden from search engines. `deploys site-check` checks the production sites of all your projects in one run that only reads.

It runs fifteen checks and changes nothing:

- DNS of each custom domain points at the host the project runs on
- no site is hidden from search engines by accident
- security headers, graded A to F
- http:// and the www twin lead to one https address
- no page loads anything over plain http://
- the flags of the cookies
- a deploy reaches browsers at once
- pages are sent compressed
- head tags: title, viewport, canonical link, link preview
- the old TLS 1.0 and 1.1 are not accepted any more
- a missing page answers 404
- a valid security.txt
- images have alt text and load at a sane size
- the sitemap loads and lists addresses that answer
- links, buttons and form fields have names a screen reader can say

## 1. Run it

```
deploys site-check                # all fifteen, one line each
deploys site-check shop-web       # one project
deploys dns-check
deploys seo-check
deploys headers-check
deploys redirect-check
deploys mixed-content
deploys cookie-check
deploys cache-check
deploys compress-check
deploys meta-check
deploys tls-check
deploys notfound-check
deploys security-txt
deploys image-check
deploys sitemap-check
deploys access-check
deploys site-check --json
```

The answer looks like this (made-up projects and domains):

```
Site checks:
  DNS             3 domains, 1 not pointing at their host: shop.example
  Search engines  3 sites, 1 HIDDEN: shop-web (robots.txt disallows all)
  Headers         shop-web C, docs-web A, blog-web F (1 without HSTS and frame protection)
  Redirects       3 domains, 1 redirect badly: blog.example
  Mixed content   1 blocked, 2 warned: blog-web
  Cookies         4 cookies, none weak
  Caching         a deploy reaches browsers at once
  Compression     text files are sent compressed
  Head tags       1 to fix: docs-web
  TLS             no site accepts TLS 1.0 or 1.1
  Missing pages   1 do not answer 404: blog-web
  security.txt    valid where there is one; 2 sites have none
  Images          2 to fix: shop-web
  Sitemap         every site has one, its addresses answer
  Accessibility   1 to fix: shop-web
Details: deploys dns-check, seo-check, headers-check, redirect-check, mixed-content, cookie-check, cache-check, compress-check, meta-check, tls-check, notfound-check, security-txt, image-check, sitemap-check, access-check. Nothing was changed.
```

Each check can run on its own, with its own details. With a problem the commands exit 1, so they fit a script or a CI step; `--exit-zero` keeps 0.

## 2. What each check looks at

- **DNS** (`deploys dns-check`): the CNAME, else the A records, of each custom domain, from your Mac's own resolver. ok when it points at the project's host, elsewhere when it names another host (a move half done), none when the name does not resolve, unknown behind a proxy.
- **Search engines** (`deploys seo-check`): the home page and `/robots.txt` of each production address. Flagged: a noindex header or meta tag, and a robots.txt with `Disallow: /` for every crawler, the staging setting that reached production. Previews are not checked; they should stay hidden.
- **Security headers** (`deploys headers-check`): HSTS (180 days or more), Content-Security-Policy, nosniff, frame protection, Referrer-Policy and Permissions-Policy. All six give an A. A Server or X-Powered-By header that names a version is noted.
- **Redirects** (`deploys redirect-check`): http:// and https:// of each custom domain and of its twin (www.example.com for example.com, and back). http:// should end on https://, and every address that answers on the same one.
- **Mixed content** (`deploys mixed-content`): scripts, style sheets, images, frames, media and fonts the home page loads over plain http://. Browsers block scripts, styles and frames loaded that way and warn about images and media.
- **Cookies** (`deploys cookie-check`): Secure, HttpOnly and SameSite of each cookie the home page sets. Weak: no Secure on an https site, or a session cookie that scripts can read. Only names are kept, never a value.
- **Caching** (`deploys cache-check`): the Cache-Control of the home page and up to six of its scripts and style sheets. A problem: HTML kept longer than five minutes without revalidation, or an asset without a content hash in its name kept for a day or more, so a deploy does not reach browsers at once.
- **Compression** (`deploys compress-check`): the same files, asked for brotli or gzip. A problem: a text file over 1 KB sent uncompressed. A note: gzip where brotli would be smaller.
- **Head tags** (`deploys meta-check`): the title, viewport, lang, description, canonical link and the Open Graph tags of the home page. A problem: no title, no viewport, a canonical link to another host (often staging or the platform's own address), or a preview image that does not load.
- **TLS versions** (`deploys tls-check`): curl asks each production address as a browser would, then with TLS 1.3 only and with TLS 1.0 or 1.1 only. A problem: the old versions are still accepted (browsers dropped them in 2020); set the lowest version to 1.2 in the host or CDN settings. Notes: no TLS 1.3, HTTP/1.1 only.
- **Missing pages** (`deploys notfound-check`): a made-up path that cannot exist. A problem: it answers 200, a "soft 404" that search engines index and monitors miss (common for single-page apps that answer every path with index.html), or a server error. Notes: a redirect instead of a 404, and a 404 page with no link back.
- **security.txt** (`deploys security-txt`): `/.well-known/security.txt` (RFC 9116), where a researcher who finds a hole looks for an address. A problem: no Contact field, no Expires field, or an Expires date in the past. Notes: no file at all, Expires within 30 days or more than a year ahead.
- **Images** (`deploys image-check`): the first 20 images of the home page, each fetched once. A problem: no alt attribute (screen readers read out the file name; `alt=""` is fine for a decorative image), an image that does not load, or one over 500 KB. Notes: no width and height (the page jumps while it loads), a JPEG or PNG over 100 KB (WebP or AVIF is usually far smaller).
- **Sitemap** (`deploys sitemap-check`): the sitemap named in robots.txt, else `/sitemap.xml`; its addresses are counted and the first ten asked. A problem: a sitemap named in robots.txt that does not load as XML, addresses on another host (often staging), or addresses that answer 404 or 500. Notes: no sitemap at all, addresses that redirect (list the final ones), no lastmod, or a newest lastmod over 180 days old.
- **Accessibility** (`deploys access-check`): the home page's HTML as served. A problem: a link or button with no text a screen reader could say (no words, no `aria-label`, no image with alt text inside), a form field with no label (a placeholder is not one), or a viewport that blocks zooming. Notes: no `<h1>` or more than one, heading levels that skip, iframes without a title. It is a first look, not an audit.

## 3. Fix what it finds

The fixes are in the host's settings or in your build, never made by Deploy Center. Security headers go in the host's config: `headers` in `vercel.json`, `[[headers]]` in `netlify.toml`, or a `_headers` file on Netlify and Cloudflare Pages:

```
/*
  Strict-Transport-Security: max-age=31536000; includeSubDomains
  Content-Security-Policy: default-src 'self'; frame-ancestors 'none'
  X-Content-Type-Options: nosniff
  X-Frame-Options: DENY
  Referrer-Policy: strict-origin-when-cross-origin
  Permissions-Policy: camera=(), microphone=(), geolocation=()
```

Test a Content-Security-Policy on a preview first: a strict one can block your own scripts. For redirects, set one primary domain in the host's domain settings and let the other redirect to it. For a hidden site, remove the noindex or the `Disallow: /` from the production build. Certificates are covered in [check when your TLS certificates expire](https://deploycenter.app/guides/tls-certificate-expiry-check/).

## 4. In the Mac app and for agents

The Mac app has a "Site checks" card in Settings → Websites & Domains; "Check all" runs the same checks. An AI agent with the [MCP server](https://deploycenter.app/docs/integrations/mcp/) asks with `deploys_site_check`, or each check on its own: `deploys_dns_check`, `deploys_seo_check`, `deploys_headers_check`, `deploys_redirect_check`, `deploys_mixed_content`, `deploys_cookie_check`, `deploys_cache_check`, `deploys_compress_check`, `deploys_meta_check`, `deploys_tls_check`, `deploys_notfound_check`, `deploys_security_txt`, `deploys_image_check`, `deploys_sitemap_check`, `deploys_access_check`.

## Questions

### Does deploys site-check change anything?

No. It reads DNS answers and fetches pages with curl. No record, header or setting is changed, and nothing starts a build, a deploy or a rollback without a click or a command with `--yes`.

### What leaves my Mac?

DNS questions to your own resolver and ordinary requests to your own sites, as a browser would make. No account or key is sent anywhere.

### Why is a domain unknown?

It answers through a proxy such as Cloudflare, or with an address the check does not know. Look at the host's domain settings to be sure.

### Why is my preview not checked for noindex?

Previews should be hidden from search engines. Only the production address counts: the custom domain, else the project's URL.
