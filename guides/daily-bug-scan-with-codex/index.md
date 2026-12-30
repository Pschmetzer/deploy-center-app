<!-- https://deploycenter.app/guides/daily-bug-scan-with-codex/ · 2026-12-30 · made by scripts/build-docs.py -->

# A daily bug scan of what landed on your default branches, with Codex

`deploys codex` has the Codex CLI read what landed on the default branch of each of your repos since the last scan and list the bugs it finds: severity, file, line and what goes wrong. Codex runs read-only on a temporary copy, never in your checkout, and nothing is fixed, merged or deployed. `deploys codex schedule on` runs it every morning; the Mac app has the same in Settings > Claude → Autofix & Nightly Check. `deploys codex fix <n>` hands one finding to autofix, which opens a fix pull request.

## 1. Install Codex

```
npm i -g @openai/codex         # or: brew install --cask codex
codex                          # sign in once
```

Or set `CODEX_API_KEY` in the environment. The key stays with Codex; Deploy Center never reads it.

## 2. Run a scan

```
deploys codex --dry-run        # which repos would be scanned, from which commit
deploys codex                  # scan what is new on each default branch
deploys codex --only shop-web --full
```

The repos are the same list as `deploys repos`. The first scan of a repo, or `--full`, reads the whole tree; later ones only the commits since the last scan, and a repo with nothing new is skipped without a Codex call. The answer (made-up names):

```
Bug scan 2026-12-13T06:00:12Z: 2 finding(s) in 2 scanned repo(s)

example-org/shop-api  (3f2a9c1..8d04e7b)
  #1 [high] src/cart/total.ts:42  Discount applied twice for bundles
      The bundle price already contains the discount, and applyDiscount() runs again on it.

example-org/shop-web  (a91c3d0..c27e5f8)
  #2 [low] app/search/page.tsx:17  Empty query sends a request
      An empty search box still fetches /api/search?q= on every keystroke.

A fix PR for one of them: deploys codex fix <n>
```

## 3. Every morning

```
deploys codex schedule on            # every day at 06:00
deploys codex schedule on 07:30
deploys codex schedule status
deploys codex schedule off
```

One notification says how many findings there are. In the Mac app, Settings > Claude → Autofix & Nightly Check has a "Check with Codex now" button (one repo or all), the daily switch and the findings of the newest scan. While the Mac is under heavy load, a scheduled run waits for the next one.

## 4. Fix one finding

```
deploys codex last --severity high   # the newest scan, findings numbered
deploys codex fix 1 --preview        # the masked text that would go out, nothing sent
deploys codex fix 1                  # finding 1 to autofix: a fix pull request
```

This is the one step that leads to a change: the finding goes to autofix the way a failed build does, masked first, and Claude checks it and opens a fix pull request. Nothing is merged. See [auto-fix failed builds with Claude](https://deploycenter.app/guides/auto-fix-failed-vercel-builds-with-claude/). An AI agent with the [MCP server](https://deploycenter.app/docs/integrations/mcp/) reads the newest scan with `deploys_codex_last`.

## Questions

### Can Codex change my code?

No. It runs with its sandbox read-only on a detached worktree in a temporary folder, with hooks off. It cannot change a file, run a fix or push.

### Does a finding hold back a deploy?

No. A scan never holds back a merge or a deploy. A finding is text for you, or a session, to look at.

### Where are the results?

In the config folder, one file per scan under `codex/`. `deploys codex last --json` gives the newest one.
