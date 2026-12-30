<!-- https://deploycenter.app/guides/find-your-way-around-the-deploys-cli/ · 2026-12-30 · made by scripts/build-docs.py -->

# Find your way around the deploys command line

`deploys setup` is a first-run checklist: what is set up, and the one command for the next step. `deploys tips` shows one hint at a time on a command this Mac has never used. `deploys more` lists the extra commands, and every command answers `--help`. `deploys whatsnew` says what an update brought, and `deploys shortcuts` lists the Mac app's keyboard shortcuts. All of them only read.

## 1. The first-run checklist

```
deploys setup
deploys setup --offline          # without asking the platforms
```

```
Setting up Deploy Center:
  ✓ 1. Tools: jq and the GitHub CLI are there and logged in
  ✓ 2. A platform: connected: Vercel, Render
  ✗ 3. Auto-deploy off: 4 project(s) still build on every push
       → deploys vercel autodeploy-off --all   (each platform: deploys <platform> autodeploy-off --all)
  ✗ 4. The guard: off: a teammate or a dashboard click can turn auto-deploy on again unnoticed
       → deploys guard schedule on
  ✓ 5. A deploy by hand: the journal has deploys that went live
  ○ 6. A deploy window: up to you: close deploys at times nobody watches (Friday afternoon, the night)
       → deploys freeze add fri 15:00
  ...
Next: deploys vercel autodeploy-off --all   (each platform: deploys <platform> autodeploy-off --all)
```

Seven steps, in the order a new user takes them. ○ marks the two that are up to you: a deploy window and a daily deploy. In the Mac app the same list is Settings > Help > Setting up; see the [first start](https://deploycenter.app/docs/first-start/).

## 2. Learn one command at a time

```
deploys tips                     # one hint on something this Mac has never used
deploys tips --all               # every such hint
deploys more                     # the extra commands, one line each
deploys more besttime            # one of them: what it does and its usage
deploys besttime --help          # every command answers --help
```

A tip is shown once before any comes again, and only for what the settings files and the journal say you have not used yet.

## 3. What is new, and the shortcuts

```
deploys whatsnew                 # what changed in the installed version
deploys whatsnew --since 1.40.0  # everything an update brought
deploys shortcuts deploy         # the Mac app's keyboard shortcuts with that word
deploys shortcuts --lang de --markdown
```

`whatsnew` reads the changelog next to the script, or the one of this version on GitHub. `shortcuts` reads the same list the app shows on ⌘/, so the two always agree. `deploys self-update --check` says whether a newer release is out, prints the command to update and what changed since yours; it installs nothing.

## 4. Tab completion

```
eval "$(deploys completion zsh)"     # in ~/.zshrc; also bash, and: deploys completion fish | source
```

Project names complete from the last list read. The full list of commands is the [CLI reference](https://deploycenter.app/docs/cli/); installing it: [install the CLI](https://deploycenter.app/docs/install-cli/).

## Questions

### Does setup change anything?

No. It reads and names the command for the next step. You run that command yourself.

### Why does tips show only one hint?

So it fits into a daily routine without a wall of text. `--all` shows every hint at once.

### Does --help need the internet?

No. The help, `more`, `tips` and `shortcuts` work offline; `whatsnew` only goes online when no changelog lies next to the script.
