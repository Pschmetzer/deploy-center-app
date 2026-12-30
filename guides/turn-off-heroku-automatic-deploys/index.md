<!-- https://deploycenter.app/guides/turn-off-heroku-automatic-deploys/ · 2026-12-30 · made by scripts/build-docs.py -->

# How to turn off Heroku automatic deploys, review apps included

Open the app's **Deploy** tab and turn off automatic deploys for the GitHub branch. Pushes then build nothing on this app. Deploy when you want with **Manual deploy** on the same tab.

## 1. Turn automatic deploys off

1. Open the app in the Heroku Dashboard.
2. Open the **Deploy** tab.
3. In the automatic deploys section, disable automatic deploys.

The GitHub repository stays connected.

## 2. Deploy by hand

In the manual deploy section of the same tab, choose a branch and deploy it. A manual deploy of another branch is overwritten by the next automatic deploy, if you turn that on again.

## 3. Review apps are separate

[Review apps](https://devcenter.heroku.com/articles/github-integration-review-apps) create temporary apps for pull requests. They have their own settings in the pipeline; turning off automatic deploys of one app does not remove them. To stop them, disable review apps in the pipeline; this also deletes the existing ones.

With [Deploy Center](https://deploycenter.app/) and a Heroku key, `deploys heroku deploy <app> --yes` restarts the dynos of the live release. It does not build new code, and it cannot change the GitHub setting.

**Trade-offs.** A merged fix waits until someone deploys it.

## Turn it back on

Enable automatic deploys for the branch again. **Wait for CI to pass before deploy** holds them until the commit checks succeeded.

## Questions

### Does this disconnect GitHub?

No. Disconnecting is a separate step on the same tab.

### Does a push still run Heroku CI?

Heroku CI is its own setting in the pipeline and is not changed by this.

### Do database migrations run on deploy?

Not by default. Heroku's release phase can run them.
