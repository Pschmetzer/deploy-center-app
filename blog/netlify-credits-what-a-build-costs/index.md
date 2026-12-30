<!-- https://deploycenter.app/blog/netlify-credits-what-a-build-costs/ · 2026-12-30 · made by scripts/build-docs.py -->

# Netlify credits instead of minutes: what a build costs now

On Netlify's credit-based plans a successful production deploy costs 15 credits, however long it builds. Deploy previews and branch deploys cost 0. So skipping previews saves nothing on builds there, and merging ten times a day into production does cost something: 150 credits.

## Who this applies to

Accounts created on or after 4 September 2025, and older ones that switched. Teams on a plan from before keep counting build minutes; for them the old advice stays right.

## What is counted

| Event | Credits |
| --- | --- |
| successful production deploy | 15 |
| failed deploy | 0 |
| rollback to an earlier deploy | 0 |
| deploy preview or branch deploy | 0 |
| bandwidth | 20 per GB |
| web requests | 2 per 10,000 |

These numbers are from Netlify's page on 25 December 2026. Visits to a preview count as web requests too.

## The arithmetic

The Free plan has 300 credits a month. That is 20 production deploys if nobody visits the site, and fewer once people do, because traffic comes out of the same balance. When the balance is empty, Netlify pauses all projects of the team, and visitors see "Site not available".

An agent that merges to the production branch five times a day would use up 300 credits in four days.

## What changes in the advice

- **Shorter builds save nothing.** The price is per deploy, not per minute. A faster build is still nicer to wait for.
- **Skipping previews saves nothing on builds.** Keep them if they help.
- **Fewer production deploys save the most.** Collect the merges and publish once or twice a day.

## How to publish less often

Skip production builds that no build hook asked for, and keep the previews. [Stop Netlify building on every push](https://deploycenter.app/guides/netlify-stop-builds/) has the rule for `netlify.toml`. With Deploy Center, `deploys changed` shows what is waiting, and `deploys deploy-changed --yes` publishes each project once.

## Questions

### Does a canceled build cost credits?

Netlify charges for each successful production deploy. A build that an ignore command stops is not one.

### Are build minutes gone?

For production deploys on credit-based plans, yes: Netlify says build minutes are no longer calculated. Older plans still have them.

### Is a rollback free?

Yes. Netlify says rolling back to a previous production deploy uses no credits.
