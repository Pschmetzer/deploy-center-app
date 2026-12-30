<!-- https://deploycenter.app/guides/turn-off-firebase-app-hosting-automatic-rollouts/ · 2026-12-30 · made by scripts/build-docs.py -->

# How to turn off automatic rollouts in Firebase App Hosting

Open the backend, go to **Settings → Deployment** and disable automatic rollouts. Pushes to the live branch then roll out nothing; create a rollout in the console or with `firebase apphosting:rollouts:create`.

This is App Hosting. Classic Firebase Hosting does not deploy on push by itself; a workflow that runs `firebase deploy` would do that.

## 1. Disable automatic rollouts

1. Open the backend in the Firebase console under **App Hosting**.
2. Go to **Settings → Deployment**.
3. Disable automatic rollouts.

## 2. Roll out by hand

In the console, open the backend and select **Create rollout**, then pick the branch and commit. With the CLI:

```
firebase apphosting:rollouts:create BACKEND_ID --git-branch main
```

This starts a build and a rollout.

## 3. Or limit rollouts to paths

Under **Settings → Rollouts → Rollout triggers**, fill in **Required Paths**. Only commits that change these paths start a rollout. Add every path that matters.

**Trade-offs.** A merged change is not live until someone creates a rollout. With Required Paths, a forgotten folder never ships by itself.

## Turn it back on

Enable automatic rollouts in the same place, or empty **Required Paths**.

## Questions

### Can I roll out an older commit?

Yes. Create a rollout and give the commit ID, in the console or with `--git-commit`.

### Does this change the live site?

No. Changing the setting rolls out nothing.

### Does this affect Firebase Hosting sites?

No. It is a setting of the App Hosting backend.
