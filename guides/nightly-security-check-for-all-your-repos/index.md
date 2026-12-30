<!-- https://deploycenter.app/guides/nightly-security-check-for-all-your-repos/ · 2026-12-30 · made by scripts/build-docs.py -->

# Check every repo for vulnerable packages and leaked keys each night

`deploys nightly schedule on` runs OSV-Scanner (vulnerable packages), gitleaks (leaked keys) and Semgrep (risky code) on the repo of each of your projects once a night, on your Mac. The first check is the starting point; after that only new findings are reported.

There is no server and no CI minutes involved. The check runs no code of the repo, so it is safe on a repo you did not write.

## 1. Install the three tools

```
brew install osv-scanner gitleaks semgrep
```

A tool that is missing is named, and the others still run. The app shows the same under **Settings → Claude → Autofix & Nightly Check**.

## 2. Try one repo first

```
deploys check start acme/shop     # one check now; it only reads
deploys check show <id>           # the findings; keys are redacted
```

## 3. Switch the night run on

```
deploys nightly schedule on 03:00
deploys nightly list                  # the repos a run checks
deploys nightly skip acme/old-demo    # leave one out
deploys nightly history               # what the last runs found
```

A Mac that sleeps at that time runs the check when it wakes. You get one notification at the end, and none when nothing is new.

## What leaves your Mac

| Tool | What it sends |
| --- | --- |
| gitleaks | nothing |
| OSV-Scanner | names and versions of your dependencies, to `api.osv.dev` |
| Semgrep | nothing of yours; it fetches its rules from `semgrep.dev` |

Of a leaked key only the rule, file, line and commit are kept, never the value.

## Let Claude fix what is new (optional)

`deploys nightly fix on` hands new vulnerable packages and serious Semgrep findings to a bug scan, at most two a night. It opens a pull request; it never merges or deploys. Leaked keys are never handed over: a commit does not remove a key from the history, so rotate it.

**Trade-offs.** The Mac has to be on, or wake up, for the check to run. It covers GitHub repos only. Type errors and failing tests are not part of it, because finding them means running the repo's code.

## Turn it off

```
deploys nightly fix off
deploys nightly schedule off
```

## Questions

### Why does the first run report nothing?

It notes what is there already as the starting point, so you are not flooded with old findings. To see those, run `deploys check start` on the repo.

### Will it report the same finding every night?

No. Each finding gets a fingerprint and is reported once, also when its line number moves.

### Do I need Claude for this?

No. The three tools run without it. Claude is only used when you switch the fixes on.
