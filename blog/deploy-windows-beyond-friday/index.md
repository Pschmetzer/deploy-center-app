<!-- https://deploycenter.app/blog/deploy-windows-beyond-friday/ · 2026-12-30 · made by scripts/build-docs.py -->

# Deploy windows beyond Friday: nights, holidays, one-off dates

A Friday freeze is one rule among several. The same file closes nights, weekends and single dates such as holidays. Scripts can ask it, a daily deploy can run only inside an allowed time, and a reason you type keeps exceptions on record.

## One file, several kinds of rule

```
{
  "deny": [
    { "days": ["fri"], "from": "15:00" },
    { "days": ["sat", "sun"] },
    { "from": "22:00", "to": "06:00", "reason": "nobody is awake to fix it" },
    { "dates": ["2026-12-24", "2026-12-31"] }
  ]
}
```

This is `window.json` in `~/.config/deploys/`. `days` are `mon` to `sun`, `dates` are `YYYY-MM-DD`, times are local. If `from` is later than `to`, the rule runs over midnight. A rule without `days` applies every day.

## Ask it from a script

```
deploys window
deploys freeze status
```

`deploys window` exits 0 when the window is open, 1 when it is closed and 2 when the file cannot be read. `freeze status` says whether deploys are closed now and which times are set. Inside a closed window, production deploys are refused unless you pass `--force` with a reason; previews, rollbacks and verify still run.

## The opposite: only inside a time

```
deploys deploy-changed --between 03:00-05:00 --yes
```

With `--between` the command starts nothing outside the given local times and ends with exit 0, so a job that runs every hour deploys only at night. Combine it with `--when-green` so the night deploy takes only what passed CI.

## Close the side doors

The window guards deploys started with Deploy Center. A host that still builds on push ignores it, so turn auto-deploy off as well. See [A Friday freeze should be a setting](https://deploycenter.app/blog/friday-freeze-is-a-setting/) for the reasoning.

## Questions

### Do dates repeat every year?

No. A date is a full `YYYY-MM-DD`, so add next year's dates when they come.

### What if window.json is broken?

The command exits 2 and says so. A file that cannot be read is never overwritten.

### Does the app use the same file?

Yes. The window is part of the safe-deploy checks that work in the terminal and in the app.
