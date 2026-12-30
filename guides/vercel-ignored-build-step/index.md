<!-- https://deploycenter.app/guides/vercel-ignored-build-step/ · 2026-12-30 · made by scripts/build-docs.py -->

# Vercel Ignored Build Step: script examples and pitfalls

The Ignored Build Step is a command Vercel runs before each Git build: **exit code 0 skips** the build, **exit code 1 builds**. Set it under Project → Settings → Build and Deployment → Ignored Build Step, or as `ignoreCommand` in `vercel.json`.

## Where to put it

In the dashboard pick **Custom** and paste the command. Or keep it in the repository:

```
{
  "ignoreCommand": "bash scripts/vercel-ignore.sh"
}
```

The command runs in the project's root directory after the repository is cloned. A script file is easier to read and test than a long one-liner.

## Examples

### Only build production

```
bash -c '[ "$VERCEL_ENV" = production ] && exit 1 || exit 0'
```

### Only build when this folder changed

```
git diff --quiet HEAD^ HEAD -- .
```

`git diff --quiet` exits 0 when nothing changed (skip) and 1 when something did (build), which is exactly what Vercel expects. Add shared folders after the dot, for example `-- . ../../packages/ui`.

### Skip bot branches

```
bash -c 'case "$VERCEL_GIT_COMMIT_REF" in dependabot/*|renovate/*) exit 0;; *) exit 1;; esac'
```

### Skip when the commit message says so

```
bash -c 'echo "$VERCEL_GIT_COMMIT_MESSAGE" | grep -qiF "[skip deploy]" && exit 0 || exit 1'
```

Only the newest commit of a push is checked.

### Turborepo

```
[ -n "$VERCEL_GIT_PREVIOUS_SHA" ] && npx -y turbo@2 query affected --packages web --base "$VERCEL_GIT_PREVIOUS_SHA" --exit-code || exit 1
```

Replace `web` with the `name` in your app's `package.json`. `turbo query affected` (Turborepo 2.8 or later) with `--exit-code` exits 0 when neither the app nor a package it depends on changed (skip), 1 when one did (build) and 2 on an error. `|| exit 1` turns the error into a build, and so does an empty `VERCEL_GIT_PREVIOUS_SHA` on the first deployment.

Check the name: a package that does not exist counts as not affected, so every build would be skipped. It replaces `turbo-ignore`, which Turborepo has deprecated.

### A script that compares with the last deployment

`HEAD^` only looks at the newest commit. If you push five commits, a change in the third is missed. This script compares with the commit of the last successful deployment instead, and builds whenever it cannot tell:

```
#!/usr/bin/env bash
# scripts/vercel-ignore.sh  ·  exit 0 = skip the build, exit 1 = build
set -u
paths=(. ../../packages)            # what this project depends on

prev="${VERCEL_GIT_PREVIOUS_SHA:-}"
[ -n "$prev" ] || exit 1            # first deployment: build

# Vercel clones shallow; fetch the old commit if it is missing
git cat-file -e "$prev^{commit}" 2>/dev/null || git fetch --depth=1 origin "$prev" 2>/dev/null || exit 1

git diff --quiet "$prev" HEAD -- "${paths[@]}"   # 0 = no change = skip
```

## Pitfalls

- **The exit codes are the wrong way round** compared with most CI tools. 0 means “ignore this build”. Test with `bash scripts/vercel-ignore.sh; echo $?`.
- **Errors build.** A typo, a missing tool or a failing `git` command exits non-zero, so Vercel builds. That is safe, but it makes a broken script look like it does nothing.
- **`HEAD^` misses commits** when one push has several. Compare with `VERCEL_GIT_PREVIOUS_SHA` as in the script above.
- **Shallow clone.** Old commits may not be in the clone. Fetch them, or fall back to building.
- **Empty variables.** `VERCEL_GIT_PREVIOUS_SHA` is empty on the first deployment of a branch.
- **It still costs a deployment.** Vercel creates the deployment, clones, runs the check and cancels. The list fills with cancelled entries.
- **Production too.** A rule written for previews also applies to the production branch unless you check `VERCEL_ENV`.

**When a script is the wrong tool.** If what you want is “deploy production when I decide”, a rule per project is a lot of upkeep. [Turning auto-deploy off](https://deploycenter.app/guides/disable-vercel-auto-deploy/) and deploying what changed with [Deploy Center](https://deploycenter.app/) is one click for every project.

## Questions

### Does exit code 0 build or skip on Vercel?

Skip. Exit code 0 cancels the build, any other exit code (usually 1) lets it run.

### Which environment variables can the ignore command use?

The system variables such as `VERCEL_ENV`, `VERCEL_GIT_COMMIT_REF`, `VERCEL_GIT_COMMIT_SHA`, `VERCEL_GIT_COMMIT_MESSAGE` and `VERCEL_GIT_PREVIOUS_SHA`, plus your project's environment variables.

### Why does my build still run?

Most often the script exits non-zero because of an error, or `HEAD^` only looked at the newest commit. Run the script locally and print the exit code.

### Is a skipped build free?

No. The build command does not run, but Vercel still counts the cancelled deployment against your deployment quota and your concurrent build slots. So that none is created at all, set `git.deploymentEnabled` to false in `vercel.json` or turn auto-deploy off.
