<!-- https://deploycenter.app/guides/read-a-failed-build-log-quickly/ · 2026-12-30 · made by scripts/build-docs.py -->

# Read a failed build log quickly: errors only, and what is new since the last good build

Open the build log with ⌘L on the highlighted row. **Errors only** keeps the lines around errors, **New since last good** shows the warnings and errors the last live build did not have, which is usually what broke, and **Copy for Claude** copies a prompt with the error. In the terminal, `deploys logs <project> --grep error` does the same filtering. Reading a log changes nothing.

## 1. Open the log

Select a row and press ⌘L, or choose **Build log** from the row's menu. You see the last 200 lines with ANSI codes removed and errors in red; **Load more** shows up to 2000. Keys in the log are masked. ⌘+ and ⌘− change the text size.

## 2. Errors only, and jumping

**Errors only** keeps the lines around errors. **Jump to the first error** scrolls to it, and the arrows next to it go to the previous and next error. For a failed build, a card above the log names known causes and the command that fixes them. For a message it does not know, **Remember as pattern …** saves the text, what it means and an optional command, so the next log with that text shows the hint.

## 3. New since last good

**New since last good** takes the newest earlier build of the project that went live, reads its log and shows only the warning and error lines that build did not have. Times, durations and hashes do not count, so the same message with another number is not new. The button shows only when this Mac's journal has that earlier deploy.

```
deploys logs shop-web 2000 --id dpl_7Hq2xK  # the log of an earlier deploy, to compare
```

## 4. Copy for Claude

**Copy** → **Copy for Claude** copies a prompt with the project, the commit, the error and the log around it, ready to paste into Claude Code. **Build again …** asks before anything is built.

## 5. In the terminal

```
deploys logs shop-web                      # the end of the newest build log, keys masked
deploys logs shop-web 2000 --grep error     # only the lines with error (exit 1: none)
deploys logs shop-web --follow             # while it builds: what is new, until the build ends
```

`--grep` ignores case and searches what is there now, so it does not go with `--follow`. For a service's running log instead of its build log, add `--runtime` where the host offers it.

## Questions

### Why is there no "New since last good" button?

It needs an earlier live deploy of the project, with its deploy id, in this Mac's journal. A project that has never gone live from here, or whose journal was cleared, has nothing to compare with.

### Does copying the log send it anywhere?

No. Copy puts it on the clipboard, with keys masked; nothing leaves the Mac until you paste it.

### Can I read the log of an older deploy?

Yes: `deploys logs <project> --id <deploy>` reads the log of that deploy instead of the newest.
