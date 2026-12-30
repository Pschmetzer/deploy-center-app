<!-- https://deploycenter.app/guides/claude-code-token-usage-per-project/ · 2026-12-30 · made by scripts/build-docs.py -->

# See your Claude Code token usage per project, model and day

Run `deploys claude-usage --days 7`. It adds up the tokens of the Claude Code sessions on this Mac per model, project, day and session, with an estimate at API list prices. `deploys best-account` names the saved Claude account with the most free 7-day limit.

Both commands only read. They start no build or deploy, end no session and switch no account.

## Tokens per project, model and day

```
deploys claude-usage --days 7
```

Made-up example:

```
Claude Code the last 7 days: 22.3M tokens · about $14.9 at API list prices
  in 202510 · out 233510 · cache write 1180000 · cache read 20700000

MODEL              ANSWERS  TOKENS    USD
claude-opus-5-5    120      20676000  14.28
claude-sonnet-5-5  26       1640020   0.62

PROJECT       SESSIONS  TOKENS    USD
example-shop  1         20676000  14.28
example-blog  1         1640020   0.62

DAY         TOKENS   USD
2026-12-22  6892000  4.76
2026-12-23  8532020  5.38
2026-12-24  6892000  4.76

SESSION   PROJECT       MODEL              TOKENS    USD    LAST
7c1f2a90  example-shop  claude-opus-5-5    20676000  14.28  2026-12-24T10:39:00Z
b3d9e411  example-blog  claude-sonnet-5-5  1640020   0.62   2026-12-23T13:00:00Z
```

- `--today` counts from midnight, `--days 30` a longer time.
- `--project example-shop` shows one project (the name of its folder), `--session 7c1f` one session.
- `--json` gives the same numbers for a script.

A project is the name of the folder the session ran in.

## Which account has the most left

```
deploys best-account
```

```
best  work: 77 % free, resets Thu 31 Dec 10:00
      default (in use): 18 % free, resets Tue 29 Dec 14:00
Start new sessions with the account work (most room left). Switch Deploy Center: deploys prs claude use work
```

It compares the accounts you saved in Deploy Center (`deploys prs claude add work` adds one). It uses the figures of the last limit probe and asks nobody. If an account was never measured, run `deploys prs claude plan --probe` first.

## The limits

**Only this Mac.** The numbers come from the transcripts in `~/.claude/projects`. Sessions on other computers and in the cloud are not in them, and neither are transcripts that were deleted.

- The dollar figure is an estimate at API list prices. A Claude subscription does not bill per token, so read it as a measure of weight, not as your bill.
- Only the numbers are read from the transcripts, never the text of a message.
- A model without a known price shows `-`. Add its price to `claude-prices.json` in `~/.config/deploys`.

## Questions

### Does this send my transcripts anywhere?

No. The files are read on your Mac and the sums are printed there.

### Is the dollar amount what Anthropic charges me?

Only if you pay per token. With a subscription it shows how much the work would have cost at API list prices.

### Does best-account switch my account?

No. It only names one. You switch with `deploys prs claude use`.
