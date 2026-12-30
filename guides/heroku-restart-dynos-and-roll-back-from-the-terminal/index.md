<!-- https://deploycenter.app/guides/heroku-restart-dynos-and-roll-back-from-the-terminal/ · 2026-12-30 · made by scripts/build-docs.py -->

# Restart Heroku dynos and roll back from the terminal

Heroku builds from git push heroku, the GitHub integration or a CI that uses the Build API. Deploy Center restarts the dynos, goes back to an earlier release and reads the newest build log. It never builds new code and takes no commit.

## 1. Create an API key

You need an authorization (API key) for the Platform API. One that expires is best:

```
heroku authorizations:create -d deploy-center -e 31536000
```

## 2. Turn the provider on and save the key

```
deploys providers enable heroku
pbpaste | deploys heroku set-key
```

The key is tried (`GET /apps`) and saved in the keychain (`deploy-center-heroku`) only if Heroku takes it. `HEROKU_API_KEY` in the environment wins. The key goes to curl on stdin, never as an argument.

## 3. Stop push deploys in Heroku

This cannot be done from here, because the GitHub connection is not in the Platform API: `deploys heroku autodeploy-off` is refused without a call. Disconnect GitHub in the app's Deploy tab.

## 4. Restart the dynos

```
deploys heroku deploy my-app --yes
```

This restarts all dynos (`DELETE /apps/{app}/dynos`) on the release that is live. The deploy id is that release. `deploys heroku status my-app <release id>` reads the release and the dynos: a release that succeeded while its dynos are `starting` is still building, and `crashed` dynos make it failed.

## 5. Roll back and read the build log

```
deploys heroku rollback my-app
deploys heroku logs my-app 100
```

`rollback` makes the next older release that succeeded and has code live again. Heroku does this as a **new release** (a new version number), and it brings back that release's config variables too. `logs` prints the end of the newest build's log, for builds made through the Build API: `git push`, the GitHub integration, CI.

## Error patterns

| Symptom | Cause | What to do |
| --- | --- | --- |
| `deploys heroku autodeploy-off` is refused | The GitHub connection is not in the Platform API | Disconnect GitHub in the app's Deploy tab. |
| `--sha`, `--preview` or `--no-cache` is refused | A restart builds nothing | Ship code with `git push heroku`, the GitHub integration or your CI. |
| Cancel is not available | Not part of this provider | Nothing to do here. |
| `deploys heroku logs` shows nothing | A container deploy has no Build API build log | The runtime log is `heroku logs`. |
| A release shows as building although it succeeded | Its dynos are still `starting` | Wait and run `deploys heroku status` again. |
| A release shows as failed | Its dynos are `crashed` | Look at the app's runtime log with `heroku logs`. |
| The version number went up after a rollback | Heroku rolls back as a new release and restores that release's config variables | Expected. To undo, roll back again or deploy as usual. |
| `lastSha` is empty on a release | It is read from `Deploy <sha>` of the newest successful release; config changes give none | Nothing. Expected. |
| `deploys heroku doctor` shows `expiresAt` as `null` | Heroku sends no expiry; `rateLimit.remaining` comes from the `RateLimit-Remaining` header and there is no reset time | Nothing. Not checked against a live account. |

## Undo

A restart changes nothing. A rollback is a release; to undo it, roll back again or deploy as usual. Revoke the key with `heroku authorizations:revoke` and delete the keychain item `deploy-center-heroku`.

## Questions

### Does a rollback change my config variables?

Yes. Heroku rolls back as a new release, and it brings back that release's config variables too.

### Can Deploy Center cancel a Heroku build?

No. Cancel is not available for Heroku.

### Has this been tested on a real Heroku account?

Not checked against a live account.
