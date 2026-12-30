<!-- https://deploycenter.app/guides/lovable-v0-or-cursor-on-vercel-fewer-builds/ · 2026-12-30 · made by scripts/build-docs.py -->

# Lovable, v0 or Cursor on Vercel: stop a build per change

The tool is not what costs money; the push is. When an app builder or agent commits to a repository that is connected to Vercel, each push starts a build. Turn auto-deploy off for that project, let the tool commit as often as it likes, and deploy once when the result should go live.

## 1. See how many builds that makes

Run this in the terminal:

```
deploys simulate
```

It counts the pushes to each project's deploy branch in the last 30 days and estimates what a build per push costs a month, next to one deploy a day. It only reads.

## 2. Turn the build per push off

In Deploy Center choose **Turn off auto-deploy** for the project, or run:

```
deploys vercel autodeploy-off my-app
```

The repository stays connected to the tool. Only Vercel stops listening to it. The live version stays as it is.

## 3. Publish when it is ready

1. Let the tool work. Its commits collect in the repository.
2. `deploys changed` shows the project with the number of commits waiting.
3. Deploy with one click, or with `deploys deploy my-app`.

Twenty changes are one build.

## Keep previews for the branch you look at

Do you check each step in a preview? Then leave the repository connected and stop only the production branch, in `vercel.json`:

```
{
  "$schema": "https://openapi.vercel.sh/vercel.json",
  "git": { "deploymentEnabled": { "main": false } }
}
```

This helps when the tool works on its own branch. When it commits straight to `main`, there is no preview to keep, and step 2 is the simpler way.

**Trade-offs.** After a change nothing is live until you deploy. If you expect the public address to follow every edit, you will look at an old version. The preview inside the tool itself is not affected.

## Undo it

`deploys vercel autodeploy-on my-app` connects the repository again. From then on each push builds.

## Questions

### Does the tool notice?

No. It keeps pushing to the repository. Only the host reacts differently.

### Does this work for other agents?

Yes. It does not depend on the tool: Claude Code, Codex, Cursor and app builders all end in a push.

### Can the agent deploy by itself?

Only if you give it a way to. In Deploy Center a deploy needs a click or a command with `--yes`, and you can [approve commits before they go live](https://deploycenter.app/guides/deploy-automatically-only-approved-commits/).
