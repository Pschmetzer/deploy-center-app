<!-- https://deploycenter.app/guides/turn-off-auto-deploy-for-all-vercel-projects-with-a-script/ · 2026-12-30 · made by scripts/build-docs.py -->

# Turn off auto-deploy for all Vercel projects with a script

Read all projects from the Vercel API, write each project's repository to a file, then send `DELETE /v9/projects/<id>/link` for each one. The file is what makes it reversible: after the link is gone, Vercel no longer knows the repository. The script below only lists until you pass `--yes`.

## 1. The script

It needs `bash`, `curl` and `jq`, and a token in `VERCEL_TOKEN`. For a team, set `VERCEL_TEAM_ID` too. The token goes to `curl` through a config file descriptor, so it does not show up in the process list.

```
#!/usr/bin/env bash
# vercel-off.sh: list connected projects; with --yes disconnect them from Git.
set -euo pipefail
: "${VERCEL_TOKEN:?set VERCEL_TOKEN}"
team="${VERCEL_TEAM_ID:+teamId=$VERCEL_TEAM_ID}"
api() { curl -sS -f --config <(printf 'header = "Authorization: Bearer %s"\n' "$VERCEL_TOKEN") "$@"; }
save=vercel-links.tsv; next=""; : > "$save.new"
while :; do
  page="$(api "https://api.vercel.com/v10/projects?limit=100&$team${next:+&until=$next}")"
  jq -r '.projects[] | select(.link.type == "github")
    | [.id, .name, "\(.link.org)/\(.link.repo)", (.link.productionBranch // "")] | @tsv' <<< "$page" >> "$save.new"
  next="$(jq -r '.pagination.next // empty' <<< "$page")"; [ -n "$next" ] || break
done
cat "$save.new"
if [ "${1:-}" != --yes ]; then rm "$save.new"; echo "Nothing changed. Run again with --yes."; exit 0; fi
[ ! -e "$save" ] || { echo "$save exists: move it away first, it is your undo"; rm "$save.new"; exit 1; }
mv "$save.new" "$save"
while IFS=$'\t' read -r id name repo branch; do
  api -o /dev/null -X DELETE "https://api.vercel.com/v9/projects/$id/link?$team" < /dev/null && echo "off  $name ($repo)"
done < "$save"
```

## 2. Run it

`bash vercel-off.sh` prints the list and changes nothing. `bash vercel-off.sh --yes` writes `vercel-links.tsv` and disconnects each project. It starts no build, and what is live stays live. Projects connected to GitLab or Bitbucket are left alone.

## 3. Undo it

This connects every project from the file again. From then on each push builds.

```
#!/usr/bin/env bash
# vercel-on.sh: connect the projects in vercel-links.tsv again.
set -euo pipefail
: "${VERCEL_TOKEN:?set VERCEL_TOKEN}"
team="${VERCEL_TEAM_ID:+teamId=$VERCEL_TEAM_ID}"
while IFS=$'\t' read -r id name repo branch; do
  jq -n --arg r "$repo" '{type: "github", repo: $r}' |
    curl -sS -f -o /dev/null --config <(printf 'header = "Authorization: Bearer %s"\n' "$VERCEL_TOKEN") \
      -H 'Content-Type: application/json' -d @- "https://api.vercel.com/v9/projects/$id/link?$team" && echo "on   $name ($repo, was $branch)"
done < vercel-links.tsv
```

Check the production branch of each project afterwards; the file holds the one it had.

## The same with Deploy Center

`deploys vercel autodeploy-off --all` does these steps: it reads the projects, remembers each repository and disconnects it. It also refuses to disconnect a project whose repository it could not write down, and `deploys vercel autodeploy-on --all` takes it back.

**Trade-offs.** A disconnected project gets no previews from Git. If you want those, keep the link and set `git.deploymentEnabled` per branch instead.

## Questions

### Does this stop builds that are running?

No. It only stops new ones from pushes.

### How do I deploy afterwards?

With `vercel deploy --prod` in the project's folder, or with `deploys deploy-changed --yes` for all projects that have something waiting.

### Why not set deploymentEnabled everywhere?

You can, and it keeps the link. It is one commit in every repository, though, while the script needs no commit.
