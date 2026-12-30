<!-- https://deploycenter.app/guides/search-many-projects-with-operators/ · 2026-12-30 · made by scripts/build-docs.py -->

# Search many projects at once: is:failed, is:migration, pr:42 and more

The search field above the list filters as you type, over names, repos, notes, branches and commit text. Operators such as `is:failed`, `is:migration`, `host:render` or `pr:42` sit next to plain words. A search you repeat can be saved, and ⌥⌘F switches "failed only" on and off. Searching changes nothing.

## 1. The operators

- `is:failed`, `is:waiting`, `is:running`: the state of the last build.
- `is:stale`: the oldest waiting commit is older than the reminder's days (7 without one).
- `is:migration`: waiting changes touch database migrations.
- `is:pinned`, `is:auto` (the host deploys every push), `has:note`, `color:red`.
- `host:render`, `repo:shop-web`, `branch:dev`, `pr:42`.

Everything that is not an operator is searched as text. A word in double quotes is never an operator, and `"my app"` is one phrase. A mistyped operator such as `is:faild` gets a "Did you mean is:failed?" button.

## 2. Searches worth keeping

```
is:failed host:render        failed Render services
is:waiting repo:shop-web     what waits in one repo
is:migration                 waiting changes that touch database migrations
pr:42                        where pull request 42 waits, or went live
is:failed checkout           failed projects that mention "checkout"
```

The bookmark button next to the field saves the current search. A saved search is only text on this Mac; running it never deploys anything. The command palette lists each saved search as a line that fills the field.

## 3. Repo groups

Projects that share a repo sit under one header. A click folds it, and the header counts its failed projects with **Tick N failed** next to **Tick N waiting**. Right-click a header for **Show only this repo**, which fills the search with `repo:name`.

## 4. Search the logs, too

The command palette's **Search the logs of failed projects** searches every failed build log at once. Without a search text it groups failures by the same error line, so ten projects that fail the same way show up as one group.

## Questions

### Can a search start a deploy?

No. Searching, saved searches and the palette lines only filter the list. A deploy still needs its own click and confirmation.

### What does is:auto show?

Projects the host still deploys on every push, so you can find the ones where auto-deploy is on.

### Why does host:foo search as text?

An operator with a host name Deploy Center does not know is treated as plain text. Use the CLI name of the platform, such as `vercel` or `render`.
