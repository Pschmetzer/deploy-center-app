<!-- https://deploycenter.app/guides/move-deploy-center-to-a-new-mac/ · 2026-12-30 · made by scripts/build-docs.py -->

# Move Deploy Center to a new Mac: settings, journal and keys

`deploys settings export` writes this Mac's settings (rules, deploy window, budget, groups, prices, ignored projects, the remembered Vercel repos, tasks, the guard and more) to one JSON file, without keys, tokens, webhook URLs or the journal. On the new Mac, `deploys settings import` writes it only with `--yes`. The journal moves with `journal backup` and `restore`; keys you set up again from the keychain or a login.

## 1. On the old Mac

```
deploys settings export --out ~/Desktop/deploys-settings.json   # settings, no keys, no journal
deploys journal backup --dir /Volumes/Backup/deploys             # a checked copy of the journal
```

The export holds no keys, so the file is safe to copy. `deploys settings list` names the files that travel. [Deploy hooks](https://deploycenter.app/docs/glossary/#deploy-hook), webhook URLs, your own login pages, balance accounts, Claude accounts, team repos and the journal do not travel.

## 2. On the new Mac

```
deploys settings diff ~/Desktop/deploys-settings.json          # field by field, what would change
deploys settings import ~/Desktop/deploys-settings.json --yes   # write it (the old files stay as .bak)
deploys journal restore /Volumes/Backup/deploys/<file>          # what would change; --yes puts it in place
```

A file in which anything looks like a key or token is left out or refused. A journal copy has its chain checked; the journal in place is backed up before it is replaced.

## 3. Sign in again

```
deploys where              # config folder, version, who is logged in where
deploys doctor --text      # what is missing, with the fix for each
pbpaste | deploys vercel set-key   # a key into the keychain, read from stdin
```

Keys stay in each Mac's keychain, so log in to the host CLIs again (`vercel login`, `gh auth login`) or save each key with its `set-key` command. In the Mac app, Settings → Platforms & Accounts does the same. Keys never go on a command line.

## 4. What else to redo

- Background jobs are per Mac: turn the ones you used on again, such as `deploys guard schedule on` or `deploys tasks schedule on`.
- The iPhone app: connect it again from Settings → iPhone.
- In a team, the shared `deploy-center.json` in the repo already carries the team's rules; see [team mode](https://deploycenter.app/docs/team/).

## Questions

### Does the export contain my keys?

No. Keys live in the keychain and are never written to the file; a file that holds something that looks like one is left out.

### Is the journal in the export?

No. Move it with `deploys journal backup` and `deploys journal restore`, which checks its chain.

### Can I undo an import?

Yes. Each file it replaces stays next to it as a `.bak` copy. `deploys settings backup` also keeps dated copies.
