<!-- https://deploycenter.app/guides/security-txt-check-expiry-and-contact/ · 2026-12-30 · made by scripts/build-docs.py -->

# security.txt: check expiry and contact on every site

A `security.txt` (RFC 9116) at `/.well-known/security.txt` tells someone who finds a security hole where to report it. It needs a `Contact` and an `Expires` field, and an expired file counts as none. `deploys security-txt` fetches it from every production site and flags a missing Contact, a missing or past Expires, and one that runs out within 30 days. It only reads.

## 1. Run it

```
deploys security-txt
deploys security-txt shop-web
deploys security-txt --json
```

The answer looks like this (made-up projects):

```
security.txt on the production sites, most problems first:
  vercel:shop-web  1 contacts, expires 2026-10-01
    PROBLEM  expired 73 days ago
  netlify:docs-web  none
    note     no security.txt: a researcher who finds a hole has no address to report it
  render:api  2 contacts, expires 2027-06-30
Write one at https://securitytxt.org and serve it as /.well-known/security.txt. Nothing was changed here.
```

With a problem the command exits 1, so it fits a script; `--exit-zero` keeps 0. A site without a file is a note, not a problem.

## 2. What it checks

- **Problems**: a file without a `Contact` field, without an `Expires` field, or past its Expires date.
- **Notes**: no file at all, Expires within 30 days, or Expires more than a year ahead (RFC 9116 asks for less, so the file is looked at again).

It follows redirects. An answer that is not 200, or an HTML page (a soft 404 that answers every path), counts as no file.

## 3. Write or renew the file

Put a plain text file at `/.well-known/security.txt`. On Vercel, Netlify and Cloudflare Pages that is `public/.well-known/security.txt` in most frameworks (the folder the host serves as is). A short one (made-up addresses):

```
Contact: mailto:security@shop.example
Expires: 2027-11-30T23:00:00Z
Preferred-Languages: en, de
Canonical: https://shop.example/.well-known/security.txt
Policy: https://shop.example/security-policy
```

Set Expires less than a year ahead and put a reminder in your calendar to renew it; `deploys security-txt` notes it 30 days before. Deploy the change yourself, then run the check again.

## 4. In the Mac app and for agents

The Mac app's "Site checks" card in Settings → Websites & Domains has a row for security.txt, and `deploys site-check` runs it with the other checks. An AI agent with the [MCP server](https://deploycenter.app/docs/integrations/mcp/) asks with `deploys_security_txt`.

## Questions

### Does deploys security-txt change anything?

No. It fetches one file per site and prints what it found. Nothing starts a build, a deploy or a rollback without a click or a command with `--yes`.

### Do I need a security.txt?

It is not required by law, but it is the one place a researcher looks for an address. Without it, a report goes to a support inbox, or nowhere.

### Why does Expires matter?

RFC 9116 says an expired file should not be used, so researchers treat it as no file. The date makes you look at the contact again at least once a year.
