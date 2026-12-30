<!-- https://deploycenter.app/guides/dependabot-and-renovate-fewer-preview-builds/ · 2026-12-30 · made by scripts/build-docs.py -->

# How to get fewer preview builds from Dependabot and Renovate

A preview host builds once for every pull request branch and every new commit on it. Fewer update pull requests means fewer builds: group the updates and run the bot weekly or monthly.

## Dependabot

In `.github/dependabot.yml`:

```
version: 2
updates:
  - package-ecosystem: "npm"
    directory: "/"
    schedule:
      interval: "monthly"
    groups:
      minor-and-patch:
        patterns: ["*"]
        update-types: ["minor", "patch"]
```

Minor and patch updates arrive as one pull request; major ones stay single. Security updates have their own rules and are not covered by this group.

## Renovate

In `renovate.json`:

```
{
  "packageRules": [
    {
      "matchPackageNames": ["/eslint/"],
      "groupName": "eslint",
      "schedule": ["* 0-3 * * 1"]
    }
  ]
}
```

This groups the eslint packages and schedules them for Monday mornings. Renovate can also merge updates that pass your tests with `"automerge": true`; see [noise reduction](https://docs.renovatebot.com/noise-reduction/).

## And the build step

To stop the host building bot branches at all, see the guide on [skipping Vercel previews for bots](https://deploycenter.app/guides/stop-vercel-building-every-push/#bots).

**Trade-offs.** A grouped pull request is harder to bisect when it breaks. A monthly run means updates arrive later.

## Undo it

Remove the `groups` block or the package rule, and set the old schedule.

## Questions

### Does grouping delay security fixes?

The group above applies to version updates. Security updates are raised separately.

### Does automerge start a production build?

A merge is a push to your branch. If the host deploys on push, it builds. With auto-deploy off it does not.

### Can I limit how many pull requests are open?

Dependabot has `open-pull-requests-limit`; the default for version updates is five.
