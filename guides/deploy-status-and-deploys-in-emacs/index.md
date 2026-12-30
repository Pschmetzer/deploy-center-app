<!-- https://deploycenter.app/guides/deploy-status-and-deploys-in-emacs/ · 2026-12-30 · made by scripts/build-docs.py -->

# Deploy status and deploys by hand in Emacs: what waits, why it is not live, and a mode-line count

The Deploy Center package for Emacs shows what failed, what builds and what waits on Vercel, Render and the other hosts, in a list you open with `M-x deploy-center`. From a row you see why a project is not live, read its build log or deploy it; the deploy asks with `yes-or-no-p` first. A minor mode puts `✗1 ⚙1 ⏳3` in the mode line and never makes Emacs wait. It calls the `deploys` CLI and holds no keys.

## 1. Install it

```
;; from a clone of the repo
(add-to-list 'load-path "~/src/deploy-center/integrations/emacs")
(require 'deploy-center)
(deploy-center-mode-line-mode 1)
```

It is one file, `deploy-center.el`, for Emacs 27.1 or newer, with no other packages; `use-package` with `:load-path` works too. It needs the `deploys` CLI, which it finds inside the Mac app, in `$DEPLOYS` or on `exec-path`.

## 2. Open the list

```
   Project    Host    State
✗  shop-api   render  failed
⚙  docs-web   vercel  building
⏳ shop-web   vercel  4 commit(s) waiting
✓  site       vercel  live
```

Failed comes first, then building, then waiting with its commit count, then live. w or RET asks `deploys why`, l opens the newest build log, d deploys after asking, g reads again and q closes. A name that exists on two hosts is shown as `platform:name`.

## 3. Is it live, why, deploy

```
M-x deploy-center-is-live RET RET      ; is HEAD of this repo live yet?
M-x deploy-center-why RET shop-web     ; what holds it back, and the command that clears it
M-x deploy-center-deploy RET shop-web  ; asks; type yes, or nothing starts
```

The mode line shows what the last read found and reads again in the background every five minutes (`deploy-center-refresh`); nothing is shown while everything is live. `deploy-center-deploy` asks "Deploy shop-web (vercel) to production now?" and only a typed `yes` runs `deploys vercel deploy shop-web`. A freeze, observer mode or a missing approval stops it with the CLI's own reason.

## Questions

### Does the package deploy on its own?

No. It only reads, except deploy-center-deploy or d in the list, and both ask with yes-or-no-p before anything starts.

### Does it block Emacs?

No. The CLI runs as an asynchronous process; the mode line returns the last result at once and reads again at most every deploy-center-refresh seconds.

### Where are my keys?

Where the CLI keeps them: the macOS keychain or the environment. The package never sees them.
