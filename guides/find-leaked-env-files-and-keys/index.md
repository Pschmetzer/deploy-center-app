<!-- https://deploycenter.app/guides/find-leaked-env-files-and-keys/ · 2026-12-30 · made by scripts/build-docs.py -->

# Is my .env file or a key public? How to check

Run `deploys leak-check example.com`: it asks your live site for `/.env` and `/.git/HEAD` and reads its scripts for source maps and keys. `deploys transcript-secrets` looks for keys that were printed into Claude Code sessions. If a real key shows up, replace it at its service right away.

Both commands only read. They change nothing on your site, rotate no key and start no deploy. Run the first one only against sites you own.

## Check the live site

```
deploys leak-check example.com
```

Made-up example:

```
environment file is public: /.env
Stripe test key in the live script: /assets/app.js
source map is public: /assets/app.js.map
```

It sends GET requests for `/.env`, `/.git/HEAD`, the home page, up to 20 of the page's own scripts and their source maps. In the scripts it looks for Stripe secret and test keys and `localhost` addresses. The command ends with exit code 1 when it found something, and 2 when the site did not answer.

## Check what your sessions printed

```
deploys transcript-secrets --days 14
```

```
2026-12-23  example-blog  b3d9e411-blog: 1 Stripe live key, 1 GitHub token
Rotate these at their service: what a session saw is stored in its transcript. Test values from fixtures can be ignored.
```

It reads the Claude Code transcripts on this Mac and knows the shapes of common keys, among them Anthropic, OpenAI, Stripe, GitHub, GitLab, Slack, AWS, Google, npm, Render and Vercel, plus private keys and database passwords in addresses. It names the kind, the count and the session, never the value.

## If something is found

1. **Replace the key first.** Create a new one at its service and revoke the old one. A key that was public must be treated as known, even if you remove the file a minute later.
2. Put the new key where your host keeps environment variables, not into the code.
3. Remove what is public: keep `.env` and `.git` out of the folder that is published, and turn source maps off in the production build if they should not be readable. Then deploy.
4. Look at the service's own logs for use you do not recognise.
5. Run `deploys leak-check example.com` again.

**A clean result is not a guarantee.** The site check looks at a few known places, and the key shapes cannot match every kind of secret. It does not read your repository or its history.

## Questions

### Is deleting the public file enough?

No. Someone may already have it. Replace every key that was in it.

### A Stripe key that starts with pk_ is in my script. Is that a leak?

A `pk_live_` key is made to be public. A `pk_test_` key in the live site usually means the build used the test settings. A `sk_` or `rk_` key must never be in a script.

### Does the check send my keys anywhere?

No. The site check only asks your own site, and the session check reads files on your Mac.
