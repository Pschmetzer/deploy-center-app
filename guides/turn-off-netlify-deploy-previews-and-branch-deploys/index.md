<!-- https://deploycenter.app/guides/turn-off-netlify-deploy-previews-and-branch-deploys/ · 2026-12-30 · made by scripts/build-docs.py -->

# How to turn off Netlify Deploy Previews and branch deploys

Go to **Project configuration → Developer settings → Continuous deployment → Branches and deploy contexts** and select **Configure**. Set **Branch deploys** to **None** and disable **Deploy Previews**, then save. They are two settings, but without branch deploys, pull requests into a branch other than production [get no preview either](https://docs.netlify.com/deploy/deploy-types/deploy-previews/).

Production builds are not affected. To stop those as well, see [Netlify stop builds](https://deploycenter.app/guides/netlify-stop-builds/).

## 1. Branch deploys

1. Open **Branches and deploy contexts** and select **Configure**.
2. For **Branch deploys**, select **None**.
3. Select **Save**.

## 2. Deploy Previews

1. Open **Branches and deploy contexts** and select **Configure**.
2. Disable **Deploy Previews**.
3. Select **Save**.

The [Netlify documentation](https://docs.netlify.com/deploy/deploy-types/deploy-previews/) describes this for all new pull requests.

## 3. Skip one deploy

Add `[skip ci]` or `[skip netlify]` to a commit message to skip that branch or production deploy. The next commit without it deploys again, with the skipped changes included.

**Trade-offs.** Reviewers lose the preview link on pull requests. Collect feedback another way, or keep Deploy Previews and only turn off branch deploys.

## Turn them back on

In the same place, set **Branch deploys** to **All** or to single branches, and enable **Deploy Previews** again.

## Questions

### Does this stop production builds?

No. Only branch deploys and Deploy Previews.

### Are branch deploys on by default?

No. Netlify makes none until an owner or developer sets them up. Deploy Previews are built for pull requests by default.

### Can I keep one branch, for example staging?

Yes. Instead of **None**, keep only that branch under branch deploys.
