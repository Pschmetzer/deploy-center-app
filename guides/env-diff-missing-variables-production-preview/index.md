<!-- https://deploycenter.app/guides/env-diff-missing-variables-production-preview/ · 2026-12-30 · made by scripts/build-docs.py -->

# Compare production and preview variables

Run `deploys env-diff <project>`. It lists the variable **names** that exist in production but not in preview, and the other way round. Values are never read into the output, so the result is safe to paste into a ticket.

A preview build that fails with "undefined" or a missing key is often a variable that someone added for production only. Finding it in a dashboard means opening two lists side by side. `deploys env-diff` does the comparison and prints only names.

## 1. Compare

```
deploys env-diff example-web
deploys env-diff example-web --json
```

Example output (made-up names):

```
Environment variable names of example-web (values are never read here)
  production: 12, preview: 10, in both: 10
  Only in production (a preview build may miss them):
    - STRIPE_WEBHOOK_SECRET
    - SENTRY_AUTH_TOKEN
```

## 2. Decide per variable

Not every difference is a bug. A production-only secret for a live webhook should not exist in preview. A variable that the build needs, such as a public API URL, should. Add the second kind to the preview environment in the host's settings. Deploy Center reads names; it does not copy values between environments.

## 3. Use it in a check

The command exits with 1 when the names differ and 0 when they match, so a script can stop before a deploy:

```
deploys env-diff example-web --json >/dev/null || echo "variables differ between production and preview"
```

With `deploys env-diff warn on`, `deploys preview` and `deploys plan` (and the app, next to the project) name every project whose names differ before a deploy; never a value and never a stop.

## 4. Before a deploy: what the waiting code reads

`env-diff` compares two environments. `deploys env-check` asks a different question: does the code that is merged but not live yet read a variable that production does not have? It searches the lines added since the live commit for `process.env.X`, `import.meta.env.X`, `os.environ`, `os.getenv`, `Deno.env.get` and `ENV["X"]`, and compares those names with production's names.

```
deploys env-check example-web && deploys deploy example-web --yes
```

```
Read by the waiting code of example-web, not set in production:
  PAYMENTS_API_URL  (src/lib/payments.ts)
Shared or build-time variables of the host may not be listed here.
```

It prints names and file names only, never a line of code, skips tests, docs and example files, and leaves out variables the host or the framework sets (`NODE_ENV`, `VERCEL_*` ...). Exit 1 when a name is missing, so it gates a deploy as above. It reads GitHub's compare of the live commit and the branch; GitLab repositories are not covered.

**Trade-offs.** Only Vercel exposes a production and preview split here. For other hosts the command says there is nothing to compare. It compares names, so it cannot tell that two values differ.

## Questions

### Does it print secret values?

No. Only the names and the environments they belong to are read; values never leave the provider function and are not printed, logged or journaled.

### Which hosts does it work with?

Vercel. A host without a production and preview split, or without an API for it, says so and exits normally.

### Can I use it from Claude?

Yes. The MCP server has a read-only deploys_env_diff tool that returns the same names.

### What does the exit code mean?

0 when production and preview have the same names, 1 when they differ.
