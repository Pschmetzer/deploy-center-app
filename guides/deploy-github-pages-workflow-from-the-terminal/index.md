<!-- https://deploycenter.app/guides/deploy-github-pages-workflow-from-the-terminal/ · 2026-12-30 · made by scripts/build-docs.py -->

# Deploy a GitHub Pages site from the terminal

Deploy Center starts a GitHub Pages deploy by dispatching the site's workflow on its branch. The workflow needs `on: workflow_dispatch`. Rollback, logs and turning the push trigger off are refused. This provider was not checked against a live account.

## 1. Turn it on and store the token

The repository's Pages source must be "GitHub Actions", and its workflow needs `on: workflow_dispatch`. Use a fine-grained token with Actions read and write, Pages read and Metadata read, or a classic token with `repo`.

```
deploys providers enable ghpages
pbpaste | deploys ghpages set-key
```

The token is tried with `GET /rate_limit` and saved in the keychain (`deploy-center-ghpages`) only if GitHub takes it. It reaches curl on stdin, never as an argument. The variables `GITHUB_PAGES_TOKEN`, `GH_TOKEN` and `GITHUB_TOKEN` are read in that order.

## 2. Name your sites

Use `owner/repo[:workflow.yml[@branch]]`. The workflow defaults to `pages.yml`, the branch to `main`.

```
export DEPLOYS_GHPAGES_SITES="example/docs:deploy.yml@main example/blog"
# or, saved in ~/.config/deploys/ghpages.json:
deploys ghpages add example/docs deploy.yml main
deploys ghpages list
```

`deploys ghpages remove example/docs` takes a site out again.

## 3. Turn push-deploys off yourself

This cannot be done from here: GitHub's API cannot edit a workflow's triggers. Remove the `push` trigger from the workflow file. `deploys ghpages autodeploy-off` is refused without a call, and a site shows `auto: false` because its triggers are not read.

## 4. Deploy by hand

This dispatches the workflow on the site's branch.

```
deploys ghpages deploy example/docs --yes
```

The new run is looked up a few times (`DEPLOYS_GHPAGES_POLLS`, default 6, 3 seconds apart). The deploy id is the run id. If the run is not listed yet, the answer has no id and says so.

## 5. Follow or cancel the run

Follow it, or cancel a run that is queued or in progress:

```
deploys ghpages status example/docs <run id>
deploys ghpages cancel example/docs <run id>
deploys ghpages latest example/docs
deploys ghpages doctor
```

`queued`, `waiting`, `requested` and `pending` count as queued, `in_progress` as building, `success` or `neutral` as ready, `cancelled` and `skipped` as canceled, everything else as failed.

## Error patterns

| Symptom | Cause | What to do |
| --- | --- | --- |
| `autodeploy-off` is refused | GitHub's API cannot edit a workflow's triggers | Remove the `push` trigger from the workflow file |
| `--sha`, `--preview` or `--no-cache` is refused | A dispatch runs on a branch | Deploy without the flag; set the branch with `deploys ghpages add` |
| Rollback or logs is refused | GitHub gives logs as a zip or not at all | Re-run an older run in GitHub |
| The answer has no deploy id | The run was not listed yet after the lookups | Run `deploys ghpages latest example/docs`, or raise `DEPLOYS_GHPAGES_POLLS` |
| A site is listed with a warning | Its Pages settings cannot be read | A warning, not an error |

## Undo

A dispatch is an ordinary workflow run. To go back to an older version, re-run an older successful run in GitHub (Actions). To remove Deploy Center's access, run `deploys ghpages remove` for each site, delete the keychain item `deploy-center-ghpages` and revoke the token in GitHub.

## Questions

### Does it work for Pages sites built without a workflow?

No. The Pages source must be "GitHub Actions" and the workflow needs `on: workflow_dispatch`.

### Was this tested against a real account?

No. The provider doc says it was not checked against a live account.

### Can it roll a Pages site back?

No, rollback is refused. Re-run an older successful run in GitHub.
