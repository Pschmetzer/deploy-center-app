<!-- https://deploycenter.app/guides/firebase-hosting-roll-back-and-forward-from-the-terminal/ · 2026-12-30 · made by scripts/build-docs.py -->

# Firebase Hosting: roll back and forward from the terminal

Firebase Hosting has no build service: firebase deploy or your CI uploads files and makes a version live. Deploy Center makes a finished version live, rolling forward to the newest one or back to the one that was live before. It never uploads files or builds.

## 1. Set the project and a token

You need a Google OAuth access token that may use the Hosting API, and the project id. Tokens last an hour, so prefer a command that prints a fresh one:

```
export FIREBASE_PROJECT=my-project-id
export FIREBASE_ACCESS_TOKEN_CMD='gcloud auth print-access-token'
```

`FIREBASE_ACCESS_TOKEN` or `GOOGLE_OAUTH_ACCESS_TOKEN` hold a token directly. The project can also be `{"project":"my-project-id"}` in `~/.config/deploys/firebase.json`. The account needs the Firebase Hosting Admin role (or `firebasehosting.sites.*` and `firebasehosting.versions.*`).

## 2. Turn the provider on

```
deploys providers enable firebase
```

Optionally store a token with `gcloud auth print-access-token | deploys firebase set-key`. That is for a token that will be gone within the hour; the command above is better. The token is tried first and saved in the keychain (`deploy-center-firebase`) only if Google takes it. It goes to curl on stdin, never as an argument.

## 3. List your sites

```
deploys firebase list
deploys firebase latest my-site
deploys firebase doctor
```

Only the sites of one project are listed (up to 100). Firebase Hosting does not deploy on push, so `deploys firebase autodeploy-off` says so and sends nothing.

## 4. Roll forward

```
deploys firebase deploy my-site --yes
```

This releases the newest finished version of the site that is **newer than the live one** (after a rollback, the version you came from). With nothing newer it refuses and sends nothing. The deploy id is the release id; `deploys firebase status my-site <release id>` follows it.

## 5. Roll back

```
deploys firebase rollback my-site --yes
```

This releases the version that was live before the current one. Rolling back twice goes back and forth between two versions.

## Error patterns

| Symptom | Cause | What to do |
| --- | --- | --- |
| `deploy` refuses and sends nothing | No finished version is newer than the live one | Nothing to roll forward. Upload new files with `firebase deploy` or your CI. |
| `--sha`, `--preview` or `--no-cache` is refused | Deploy Center only releases finished versions | Preview channels are made with `firebase hosting:channel:deploy`. |
| A rollback target is gone | Firebase deletes old versions after a while (the project's version history setting) | Upload the version again with `firebase deploy` or your CI. |
| Calls fail after about an hour | Access tokens last an hour | Use `FIREBASE_ACCESS_TOKEN_CMD='gcloud auth print-access-token'` instead of a stored token. |
| The Hosting API refuses the account | The account lacks a Hosting role | Grant Firebase Hosting Admin (or `firebasehosting.sites.*` and `firebasehosting.versions.*`). |
| A site is missing from the list | Only the sites of one project are listed, up to 100 | Check `FIREBASE_PROJECT` or the project in `~/.config/deploys/firebase.json`. |
| A release shows as failed or canceled | State `ABANDONED` counts as failed; `DELETED` and `EXPIRED` as canceled | Roll to another version. `FINALIZED` is ready, `CREATED` and `CLONING` are building. |
| Cancel and logs do not exist | Not available for this provider | Nothing to do here. |
| `deploys firebase doctor` shows `expiresAt` and `rateLimit` as `null` | Both are reported as `null` | Nothing. Not checked against a live account; the endpoints follow the v1beta1 reference and are tested with fixtures. |

## Undo

A release is an entry in the live channel's history; release the other version again (`rollback`, or `deploy`) to undo it. Delete the keychain item `deploy-center-firebase` and turn the provider off with `deploys providers disable firebase`.

## Questions

### Does this upload my site?

No. It never uploads files or builds anything. It only makes a finished version live.

### What does rollback do when I run it twice?

It goes back and forth between two versions.

### Has this been tested on a real Firebase project?

Not checked against a live account. The endpoints follow the v1beta1 reference and are tested with fixtures.
