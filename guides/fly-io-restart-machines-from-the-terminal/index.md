<!-- https://deploycenter.app/guides/fly-io-restart-machines-from-the-terminal/ · 2026-12-30 · made by scripts/build-docs.py -->

# Restart Fly.io machines from the terminal

A push builds on Fly.io only through your CI or the dashboard's GitHub connection, and Deploy Center cannot switch either off. Deploy Center restarts the running machines of an app on the image they already have. It never builds or uploads code.

## 1. Create a token

You need a Fly.io token that can read the apps of one organization and restart their machines: an org token, or a deploy token for one app.

```
fly tokens create org
```

Name the organization with `FLY_ORG` (default `personal`), or put `{"org":"my-org"}` in `~/.config/deploys/fly.json`. Apps are listed per organization.

## 2. Turn the provider on and save the token

Fly.io is off until you turn it on, so no command talks to it by accident.

```
deploys providers enable fly
pbpaste | deploys fly set-key
```

`set-key` tries the token against the API first and saves it in the keychain (`deploy-center-fly`) only if Fly.io takes it. `FLY_API_TOKEN` in the environment wins over the keychain. The token goes to curl on stdin, never as an argument.

## 3. Look at your apps

List the apps and see the state of their machines.

```
deploys fly list
deploys fly latest my-app
deploys fly doctor
```

An app's last change is the newest `updated_at` of its machines.

## 4. Restart the machines

```
deploys fly deploy my-app --yes
```

This restarts every machine of the app that is **started**, one after another and without waiting between them. Stopped machines stay stopped, because autostop is normal on Fly. With a single machine the app is down for the restart.

## 5. Follow it

The deploy id is the first machine. Follow its state:

```
deploys fly status my-app <machine id>
```

`created`, `starting` and `replacing` count as building, `started` and `stopped` as ready, `failed` as failed. To ship new code, run `fly deploy` or your CI.

## Error patterns

| Symptom | Cause | What to do |
| --- | --- | --- |
| `deploys fly autodeploy-off` sends nothing | Deploy Center cannot turn off Fly.io's push deploys | Change the workflow, or turn auto-deploy off in the app's deployment settings in the dashboard. |
| `--sha`, `--preview` or `--no-cache` is refused | Deploy Center restarts machines; it does not build or upload | Run `fly deploy` or your CI. For releases and logs use `fly releases` and `fly logs -a <app>`. Cancel, rollback and logs are not available here. |
| A command says the host is off | Opt-in hosts are off until turned on | `deploys providers enable fly`; `deploys providers` lists which are on. |
| The host is on, but no key is found | No token is stored | `pbpaste \| deploys fly set-key` |
| The app is down for a moment after the restart | The app has a single machine | Expected with one machine. The restart is not staggered. |
| A stopped machine did not start | Only started machines are restarted | Expected; autostop is normal on Fly. |
| `deploys fly doctor` shows `expiresAt` and `rateLimit` as `null` | Fly.io sends neither in a form read here | Nothing. This provider was written from the API reference and tested with fixtures, not checked against a live account. |

## Undo

Nothing was changed on Fly.io except machine restarts. Delete the token with `fly tokens` or remove the keychain item `deploy-center-fly`, and turn the provider off with `deploys providers disable fly`.

## Questions

### Does this ship new code to Fly.io?

No. It restarts the started machines on the image they already have. Run `fly deploy` or your CI to ship code.

### Has this been tested on a real Fly.io account?

Not checked against a live account. It was written from the API reference and tested with fixtures.

### Where is the token stored?

In the keychain item `deploy-center-fly`, unless `FLY_API_TOKEN` is set in the environment, which wins.
