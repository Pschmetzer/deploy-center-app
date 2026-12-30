<!-- https://deploycenter.app/guides/projects-that-deploy-from-gitlab/ · 2026-12-30 · made by scripts/build-docs.py -->

# Projects that deploy from GitLab: what waits, and its merge requests

For a project whose repo is on GitLab, on gitlab.com or your own instance, Deploy Center reads GitLab the same way it reads GitHub: the commits between the live commit and the branch, the merge requests among them, the open ones and the CI of the branch head. It needs either the GitLab CLI `glab`, logged in, or a personal access token with the `read_api` scope in the keychain. It only reads.

## 1. With glab

```
brew install glab
glab auth login                            # or: glab auth login --hostname git.example.com
```

glab keeps its own login, so the Mac app can use it too.

## 2. Or with a token

```
pbpaste | deploys gitlab set-token          # a read_api token into the keychain
export GITLAB_HOST=git.example.com         # for a self-managed GitLab (terminal only)
deploys doctor                             # gitlabCli and gitlabLoggedIn
```

The token is tried first and saved only when GitLab takes it. It is sent only to `GITLAB_HOST` (gitlab.com when unset), never to another host a repo URL names, and it goes to curl on stdin, so it never shows in the process list. The app takes only `PATH` from your shell, so in the app use glab.

## 3. What differs from GitHub

- No cache: a reload asks GitLab again. GitLab limits requests per minute, and a reload of a few dozen projects stays well below that.
- All commits of a comparison are listed, not at most 250.
- Open merge requests in the details carry no CI state.
- `.gitlab-ci.yml` counts as a risky file, next to GitHub workflows.

## 4. Vercel projects on GitLab

```
deploys vercel map shop-web gitlab.com/example-group/shop-web main
```

Turning auto-deploy off remembers a GitLab link, and a deploy then sends Vercel the GitLab source. For a project disconnected before, `deploys vercel map` says where it deploys from. Everything else is in the [GitLab docs](https://deploycenter.app/docs/gitlab/).

## Questions

### Which repos count as GitLab?

gitlab.com, the host in `GITLAB_HOST`, hosts listed in `DEPLOYS_GITLAB_HOSTS`, and any host with gitlab in its name. Bitbucket, Gitea and other hosts stay "branch head unknown".

### Does it need write access?

No. The `read_api` scope is enough; Deploy Center only reads branches, comparisons, merge requests and commit statuses.

### Can I use two GitLab instances?

Yes. A second self-managed GitLab needs a token of its own, saved in the keychain under that host's name; it goes to that host only.
