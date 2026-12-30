<!-- https://deploycenter.app/guides/netlify-stop-builds/ · 2026-12-30 · made by scripts/build-docs.py -->

# How to stop Netlify building on every push

Netlify has two ways: turn on **Stop builds**, which stops every build including build hooks, or add an `ignore` command to `netlify.toml` that skips every build not started by a build hook. Stop builds is simplest if you deploy from your machine; the ignore command keeps Netlify building, but only when you call the hook.

| What | Stop builds | `ignore` + build hook |
| --- | --- | --- |
| Git pushes | No build | Cancelled by the ignore command |
| Build hook | No build | Builds |
| How you deploy | `netlify deploy --prod` from your machine or CI | One POST to the hook URL; Netlify builds |
| Where it is set | Project configuration (or API) | `netlify.toml` in the repository |

(picture: With auto-deploy every push builds. Without it pushes wait, and one deploy takes them all.)

## 1. Stop builds

1. Open the site, then **Project configuration → Developer settings → Continuous deployment → Build settings**.
2. Choose **Configure**, set **Build status** to **Stopped builds**, and save.
3. Build locally or in CI and upload the result:

```
netlify build
netlify deploy --prod
```

The same switch is the `stop_builds` field in the site's build settings in the Netlify API:

```
curl -s -X PATCH "https://api.netlify.com/api/v1/sites/$SITE_ID" \
  -H "Authorization: Bearer $NETLIFY_AUTH_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"build_settings":{"stop_builds":true}}'
```

**Trade-offs.** Netlify will not build anything, not even from a build hook, so deploy previews stop too. You build on your own machine or in CI.

## 2. An ignore command that only lets build hooks through

Netlify runs the `ignore` command before each build: **exit 0 cancels**, **exit 1 builds**. For builds started by a build hook, Netlify sets `INCOMING_HOOK_TITLE` (and `INCOMING_HOOK_URL`, `INCOMING_HOOK_BODY`); for pushes it is empty. So this skips everything except hook builds:

```
# netlify.toml
[build]
  ignore = 'test -z "$INCOMING_HOOK_TITLE"'
```

`test -z` exits 0 when the variable is empty (a push: skip) and 1 when it is set (a hook: build). Single quotes make it a literal TOML string, so the double quotes reach the shell unchanged.

1. Create a hook: **Project configuration → Developer settings → Continuous deployment → Build hooks → Add build hook**. Pick the branch to build.
2. Commit the `netlify.toml` above. That push is the last one that builds by itself.
3. Deploy when you want:

```
curl -s -X POST -d '{}' "https://api.netlify.com/build_hooks/$HOOK_ID"
```

**Trade-offs.** Each push still shows up as a cancelled deploy. A deploy started with **Trigger deploy** in the Netlify UI has no hook title, so this rule cancels it too; use the hook. Deploy previews for pull requests are skipped as well. The hook URL is a secret: anyone with it can start a build.

## Only some branches

To keep deploy previews and only stop production builds from pushes, check the context Netlify sets in `CONTEXT`:

```
[build]
  ignore = '[ "$CONTEXT" = production ] && [ -z "$INCOMING_HOOK_TITLE" ]'
```

Use this rule on Netlify's credit-based plans: deploy previews and branch deploys cost 0 credits there and only a production deploy costs 15, so skipping previews saves nothing on builds (visits to a preview count as web requests). On older plans billed by build minutes every preview build costs minutes, and skipping previews saves them.

## Netlify in Deploy Center

[Deploy Center](https://deploycenter.app/) supports Netlify as an opt-in host, built on the build hook approach above. Turn it on with `deploys providers enable netlify`, store a personal access token with `deploys netlify set-key`, then run `deploys netlify autodeploy-off <site>`: it creates a build hook named `deploy-center` and prints the `ignore` line for `netlify.toml`. Deploy Center accepts the rule `ignore = "[ -z \"$INCOMING_HOOK_TITLE\" ]"`, which skips every build a build hook did not start, and the production-only rule above. Setup, limits and what it cannot do: [the Netlify provider docs](https://deploycenter.app/docs/netlify/).

An example: 3 projects × 30 pushes a day are 90 builds a day, about 1,980 in a month of 22 working days. One deploy a day per project makes 66. If your plan bills builds, multiply by your own price per build: [the calculator with these numbers](https://deploycenter.app/vercel-build-cost-calculator/?p=3&u=30&d=1&w=22).

**Rather run a script?** The [shutdown script generator](https://deploycenter.app/shutdown-script-generator/) writes one for your host that turns auto-deploy off, and one that turns it back on.

## Questions

### What is the difference between Stop builds and the ignore command?

Stop builds stops every build, build hooks included; you deploy by uploading a build with the CLI. The ignore command cancels the builds it rejects, so you can still let build hook builds through.

### Which exit code skips a Netlify build?

Exit code 0 cancels the build. Exit code 1 lets it run.

### How do I know a build came from a build hook?

Netlify sets `INCOMING_HOOK_TITLE`, `INCOMING_HOOK_URL` and `INCOMING_HOOK_BODY` for builds triggered by a build hook. For a push they are empty.

### Does Deploy Center support Netlify?

Yes, as an opt-in host: `deploys providers enable netlify`. It uses a build hook and an ignore rule in `netlify.toml`, so a push builds nothing and a deploy from Deploy Center goes through.
