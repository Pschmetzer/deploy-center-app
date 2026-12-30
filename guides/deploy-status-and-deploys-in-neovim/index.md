<!-- https://deploycenter.app/guides/deploy-status-and-deploys-in-neovim/ · 2026-12-30 · made by scripts/build-docs.py -->

# Deploy status and deploys by hand in Neovim: what waits, why it is not live, and a statusline count

The Deploy Center plugin for Neovim shows what failed, what builds and what waits on Vercel, Render and the other hosts, in a list you open with `:Deploys`. From a row you see why a project is not live, read its build log or deploy it; the deploy asks first. A statusline function shows `✗1 ⚙1 ⏳3` and never makes Neovim wait. It calls the `deploys` CLI and holds no keys.

## 1. Install it

```
-- lazy.nvim, from a clone of the repo
{ dir = "~/src/deploy-center/integrations/neovim",
  config = function() require("deploy-center").setup() end }
```

Or copy `integrations/neovim` into `~/.local/share/nvim/site/pack/deploy-center/start/`. It needs Neovim 0.9 or newer and the `deploys` CLI, which it finds inside the Mac app, in `$DEPLOYS` or on `PATH`.

## 2. Open the list

```
Deploy Center  ✗1 ⚙1 ⏳1
<CR> actions · d deploy · w why · l log · r refresh · q close

✗ shop-api   render     failed
⚙ docs-web   vercel     building
⏳ shop-web   vercel     4 commit(s) waiting
✓ site       vercel     live
```

Failed comes first, then building, then waiting with its commit count, then live. w asks `deploys why`, l opens the newest build log, r reads again and Enter shows the actions of the row. A name that exists on two hosts is shown as `platform:name`.

## 3. Statusline, is it live, deploy

```
vim.o.statusline = "%f %m%=%{v:lua.require'deploy-center'.statusline()} %l:%c"
:DeploysLive            " is HEAD of this repo live yet?
:DeploysWhy shop-web    " what holds it back, and the command that clears it
:DeploysDeploy shop-web " asks first; Cancel starts nothing
```

The statusline shows what the last read found and reads again in the background every five minutes (`refresh` in `setup()`); nothing is shown while everything is live. `:DeploysDeploy` asks "Deploy shop-web (vercel) to production now?" with Cancel as the default, then runs `deploys vercel deploy shop-web`. A freeze, observer mode or a missing approval stops it with the CLI's own reason.

## Questions

### Does the plugin deploy on its own?

No. It only reads, except :DeploysDeploy or d in the list, and both ask before anything starts.

### Does it slow Neovim down?

No. The CLI runs as a background job; the statusline returns the last result at once and reads again at most every refresh seconds.

### Where are my keys?

Where the CLI keeps them: the macOS keychain or the environment. The plugin never sees them.
