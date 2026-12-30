<!-- https://deploycenter.app/guides/turn-off-railway-autodeploy/ · 2026-12-30 · made by scripts/build-docs.py -->

# How to turn off Railway autodeploy and deploy by hand

In the service settings, click **Disable** under the GitHub autodeploy, or run `deploys railway autodeploy-off <service>`. New commits then stop deploying. To deploy by hand, open the Command Palette (`CMD + K`) and choose **Deploy Latest Commit**, or run `deploys railway deploy <service> --yes`.

## 1. Disable autodeploy

1. Open the service in Railway and go to its settings.
2. At the connected GitHub branch, click **Disable**.

## Or from the terminal: autodeploy-off

With a Railway token, [Deploy Center](https://deploycenter.app/) turns it off itself: `deploys railway autodeploy-off <service>` deletes the deployment trigger of the service after noting it; `deploys railway autodeploy-on <service>` makes it again. `--all` instead of a service takes all of them. Deploys from the terminal name the commit themselves and need no trigger. This starts no build.

### Create a token

You need an **account** or **workspace** token from railway.com/account/tokens. A project token cannot list projects and is not used.

One service in one environment is one item. The environment is `production` if the project has one, otherwise its first. The item's id is `<service id>:<environment id>`; its name is the service name, or `project/service` where two projects use the same name.

### Turn the provider on and save the token

```
deploys providers enable railway
pbpaste | deploys railway set-key
```

The token is tried first (a `projects` query) and saved in the keychain (`deploy-center-railway`) only if Railway takes it. `RAILWAY_API_TOKEN` in the environment wins. The token goes to curl on stdin, never as an argument.

## 2. Deploy by hand

Open the Command Palette with `CMD + K` and select **Deploy Latest Commit**. It deploys the newest commit of the connected branch.

From the terminal: `deploys railway deploy <service> --yes`. For a service from a repository this builds the newest commit of its branch (`--sha` with the full commit id builds that one). Without a repository, or when `gh` cannot read the branch, it is Railway's redeploy of the same source, and the command says so.

## 3. Cancel, roll back, read the log

- `deploys railway cancel my-service <deployment id>` cancels a deployment that is queued or building.
- `deploys railway rollback my-service` goes back to the newest deployment after the live one that Railway still allows (`canRollback`).
- `deploys railway logs my-service 100 [deployment id]` prints the end of the build log.
- `deploys railway status my-service <deployment id>` follows a deployment.

## 4. Or keep autodeploy and narrow it

[Watch paths](https://docs.railway.com/builds/build-configuration) are gitignore-style patterns. A push that changes no matching file creates no deployment:

```
/packages/backend/**
```

Patterns are read from the repository root, also when the service has a root directory.

**Trade-offs.** With autodeploy off, a merged fix is not live until someone deploys it.

## Error patterns

| Symptom | Cause | What to do |
| --- | --- | --- |
| `--preview` or `--no-cache` is refused | Railway offers neither from here | Push to the connected branch, or redeploy as above. |
| A redeploy answers without a deployment id | The new deployment is not listed yet after the polls | `deploys railway latest <service>` later; raise `DEPLOYS_RAILWAY_POLLS` if it repeats. |
| The key is rejected or no projects show | A project token was used; only account or workspace tokens list projects | Create an account or workspace token and run `pbpaste \| deploys railway set-key`. |
| A timeout is reported and nothing is retried | Every call is one POST that is never repeated | Check with `deploys railway latest <service>` before you try again. |
| A message from Railway with HTTP 200 | A GraphQL error (`errors` in the answer) | The first message is reported; read it for the cause. |
| `lastSha` is empty | It is shown only while the newest deployment is live | Wait for the deployment to go live. |
| `deploys railway doctor` shows `expiresAt` and `rateLimit` as `null` | Both are reported as `null` | Nothing. Not checked against a live account; the GraphQL field names follow Railway's public schema and are tested with fixtures. |

## Turn it back on

Click **Enable** in the same place. Switched off from the terminal: `deploys railway autodeploy-on <service>`. It makes again only the triggers Deploy Center removed itself; one you disabled in Railway you enable there.

Redeploys and rollbacks are ordinary Railway deployments; roll forward by redeploying. Revoke the token at railway.com/account/tokens and delete the keychain item `deploy-center-railway`.

## Questions

### Does this disconnect the repository?

No. The service stays linked to the GitHub repository.

### Why is Enable greyed out or off without my doing?

Railway says autodeploy can be off because GitHub permissions were missing or because a project member disabled it.

### Is there a middle way?

Yes. Wait for CI holds the deployment until the GitHub workflows of the commit finished, and watch paths skip unrelated changes.

### Can Deploy Center turn off Railway's push deploys?

Yes. `deploys railway autodeploy-off` deletes the deployment trigger of the service and notes it, and `deploys railway autodeploy-on` makes it again.

### Does redeploy take a new commit?

Yes, for a service from a repository: the newest commit of its branch is built. Without a repository it is Railway's redeploy of the same source.

### Has this been tested on a real Railway account?

Not checked against a live account. The GraphQL field names follow Railway's public schema and are tested with fixtures.
