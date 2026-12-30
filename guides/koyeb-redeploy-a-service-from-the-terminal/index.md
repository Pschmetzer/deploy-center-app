<!-- https://deploycenter.app/guides/koyeb-redeploy-a-service-from-the-terminal/ · 2026-12-30 · made by scripts/build-docs.py -->

# Redeploy a Koyeb service from the terminal

Deploy Center redeploys a Koyeb service with its current definition. It never builds another commit and never uploads code. This provider was written from the API reference and tested with fixtures, not checked against a live account.

## 1. Turn it on and store the token

You need a Koyeb API token (Organization settings, API) that can read services and deployments and redeploy a service.

```
deploys providers enable koyeb
pbpaste | deploys koyeb set-key
```

The token is tried against the API first and saved in the keychain (`deploy-center-koyeb`) only if Koyeb takes it. `KOYEB_TOKEN` in the environment wins over the keychain. The token goes to curl on stdin, never as an argument.

## 2. List your services

Each service is shown with the state of its newest deployment. The list reads 100 services at a time, up to 2000.

```
deploys koyeb list
deploys koyeb latest <service id>
deploys koyeb url <service id>
```

## 3. Push-deploys stay as they are

Turning them off is not available from here. The Git integration is changed in the Koyeb console; `deploys koyeb autodeploy-off` says so and sends nothing.

## 4. Redeploy by hand

The service is read first, then redeployed with its current definition.

```
deploys koyeb deploy <service> --yes
```

## 5. Follow the new deployment

The deploy id is the new deployment.

```
deploys koyeb status <service id> <deployment id>
```

`PENDING`, `STARTING` and similar count as building, `HEALTHY` as ready, `ERROR` as failed.

## Error patterns

| Symptom | Cause | What to do |
| --- | --- | --- |
| `--sha`, `--preview` or `--no-cache` is refused | A redeploy uses the service's current definition | Run without the flag |
| Cancel, rollback or logs is refused before anything is sent | The provider does not offer them | For logs use `koyeb services logs` |
| `autodeploy-off` only prints a message | The Git integration lives in the Koyeb console | Change it there |
| A field is missing or wrong on first use | Written from the API reference, tested with fixtures only | Run `deploys koyeb doctor` and report it; a small fix may be needed |
| Doctor shows `expiresAt` and `rateLimit` as `null` | The provider does not read them | Nothing to do |
| The token is not saved | Koyeb did not take it | Create a new token and run `set-key` again |

## Undo

Nothing was changed on Koyeb except a redeploy. Revoke the token in the console or remove the keychain item `deploy-center-koyeb`, then run `deploys providers disable koyeb`.

## Questions

### Can Deploy Center build a different commit on Koyeb?

No. It redeploys the service with its current definition and never builds another commit or uploads code.

### Has this been tested on a real Koyeb account?

No. It was written from the API reference and tested with fixtures, so a field name may need a small fix on first use.

### Where does the token go?

Into the keychain item `deploy-center-koyeb`, or `KOYEB_TOKEN` in the environment. It is passed on stdin, never as an argument.
