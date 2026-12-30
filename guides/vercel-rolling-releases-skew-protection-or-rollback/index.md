<!-- https://deploycenter.app/guides/vercel-rolling-releases-skew-protection-or-rollback/ · 2026-12-30 · made by scripts/build-docs.py -->

# Vercel rolling releases, skew protection or rollback: which one?

A rolling release gives a new deployment only part of your traffic at first. Skew protection keeps an already loaded page talking to the server version it came from. A rollback puts an earlier deployment back.

## Rolling releases: find out before everyone does

Rolling releases are for [Pro (one project) and Enterprise teams](https://vercel.com/docs/rolling-releases). You configure stages, each sending a larger share of traffic to the new release; the last one is 100%. If the numbers look bad, **Abort** on the Rolling Releases page, or use [Instant Rollback](https://vercel.com/docs/instant-rollback).

## Skew protection: no mixed versions

After a deploy, open tabs still run the old client code. [Skew protection](https://vercel.com/docs/skew-protection) keeps client and server on the same version, for Pro and Enterprise teams, up to a maximum age you set. A deleted deployment cannot be served this way.

## Rollback: go back

A rollback does not fix the cause and does not undo a database migration. It makes an earlier deployment live again. How to do it: [roll back Vercel or Render](https://deploycenter.app/guides/roll-back-vercel-render-deployment/).

| Problem | Tool |
| --- | --- |
| I am not sure the new release is good | Rolling release |
| Open tabs break after a deploy | Skew protection |
| The release is live and broken | Rollback |

**Trade-offs.** During a rolling release two versions run side by side, so both must work with the same data.

## Turn it off

Finish or abort a running release first; [disabling only affects future deployments](https://vercel.com/docs/rolling-releases). Then disable rolling releases in the project settings, and switch skew protection off in the same place you turned it on.

## Questions

### Does a rolling release replace testing?

No. It only limits how many visitors see a bad release.

### Does a rollback leave anything behind?

The project stays in a rolled back state until you promote a deployment again.

### Does Deploy Center run rolling releases?

No. It deploys and rolls back; stages are managed in Vercel.
