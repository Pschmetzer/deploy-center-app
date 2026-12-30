<!-- https://deploycenter.app/guides/northflank-start-a-build-from-the-terminal/ · 2026-12-30 · made by scripts/build-docs.py -->

# Start a Northflank build from the terminal

Deploy Center starts a build of a Northflank service's branch, or of a given commit with `--sha`. It never uploads code. A service that only runs an image has no build. This provider was tested with fixtures, not against a live account.

## 1. Turn it on and store the token

You need a Northflank API token (team settings, API) with the rights to read projects, services and builds and to start a build.

```
deploys providers enable northflank
pbpaste | deploys northflank set-key
```

The token is tried against the API first and saved in the keychain (`deploy-center-northflank`) only if Northflank takes it. `NORTHFLANK_TOKEN` in the environment wins over the keychain. The token goes to curl on stdin, never as an argument.

## 2. List your services

The list shows the services of all your projects with the state of their newest build. A service is addressed as `<project>/<service>`, both slugs. Lists are read 100 items per page, up to 20 pages.

```
deploys northflank list
deploys northflank latest <project>/<service>
deploys northflank url <project>/<service>
```

A service that only runs an image has no build: it is listed, not deployable.

## 3. Build rules stay in the console

Turning push-deploys off is not available from here. Change the build rules of a service in the Northflank console; `deploys northflank autodeploy-off` says so and sends nothing.

## 4. Start a build

The service is read first (its branch, its type), then a build is started.

```
deploys northflank deploy <project>/<service> --yes
deploys northflank deploy <project>/<service> --sha <commit> --yes
```

## 5. Follow the build

The new build's id is the deploy id.

```
deploys northflank status <project>/<service> <build id>
```

`PENDING` is queued, `IN_PROGRESS` building, `SUCCESS` ready, `FAILURE` failed, `CANCELLED` canceled.

## Error patterns

| Symptom | Cause | What to do |
| --- | --- | --- |
| `--preview` or `--no-cache` is refused | The provider does not offer them | Run without the flag |
| Cancel, rollback or logs is refused before anything is sent | The provider does not offer them | Use the Northflank console |
| A service cannot be deployed | It only runs an image, so it has no build | Nothing to start; it stays listed |
| `autodeploy-off` only prints a message | Build rules live in the Northflank console | Change them there |
| A field is missing or wrong on first use | Written from the API reference, tested with fixtures only | Run `deploys northflank doctor` and report it |
| Doctor shows `expiresAt` and `rateLimit` as `null` | The provider does not read them | Nothing to do |

## Undo

Nothing was changed on Northflank except a build you started. Revoke the token in the console or remove the keychain item `deploy-center-northflank`, then run `deploys providers disable northflank`.

## Questions

### Can I build a specific commit?

Yes: `deploys northflank deploy <project>/<service> --sha <commit> --yes`.

### Why is my service listed but not deployable?

It only runs an image. A service needs a build to be started from here.

### Has this been tested on a real account?

No. It was written from the API reference and tested with fixtures.
