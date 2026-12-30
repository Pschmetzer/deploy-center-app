<!-- https://deploycenter.app/guides/project-owners-and-digest-per-owner/ · 2026-12-30 · made by scripts/build-docs.py -->

# Give each project an owner, and a deploy digest per owner

`deploys owners set <project> <owner>` notes who looks after a project: a person, a team or a rota, as free text. `deploys digest --by-owner` then groups the week's deploys and failures by owner, so each owner sees their own. `deploys failing` names the owner next to each failing project. Nothing is deployed; the list is a file on your Mac, `owners.json`.

## 1. Set the owners

```
deploys owners set shop-web team-web
deploys owners set 'shop-*' team-web          # every project that starts with shop-
deploys owners set render:shop-api "Kim (backend)"
deploys owners                                  # every project seen, with its owner
deploys owners remove shop-web
```

A project is a name, `platform:name`, or a prefix with `*`. The most exact entry wins: `platform:name`, then the name, then the longest prefix. An owner is one line of text, 80 characters at most; put one with spaces in quotes.

## 2. The digest per owner

```
deploys digest --by-owner                      # the last 7 days
deploys digest --by-owner --days 30 --json
```

The answer (made-up names):

```
Digest of the last 7 day(s) by owner (owners.json):
  team-web: 23 deploys, 2 failed (shop-web, shop-admin, docs-web)
  Kim (backend): 9 deploys, 0 failed (shop-api)
  no owner: 4 deploys, 1 failed (old-landing)
Give a project an owner: deploys owners set <project> <owner>
```

The busiest owner comes first and "no owner" last, with the line that tells you how to set one. `--json` gives `{days, byOwner}` for a script or a team chat.

## 3. Who to ask when it fails

`deploys failing` shows `owner: …` next to each failing project, together with an open claim and who has the on-call duty: see [an on-call rota and handover for deploys](https://deploycenter.app/guides/on-call-rota-and-handover-for-deploys/). An AI agent with the [MCP server](https://deploycenter.app/docs/integrations/mcp/) reads the list with `deploys_owners`.

## 4. Projects nobody owns

A project that stays under "no owner" for weeks is a good question for the team. Together with [projects nobody deploys](https://deploycenter.app/guides/find-projects-nobody-deploys/) it shows what may be retired.

## Questions

### Does Deploy Center send anything to the owner?

No. The owner is a label in your own file. The digest and `failing` show it; who gets told is up to you, for example with the [weekly deploy digest](https://deploycenter.app/guides/weekly-deploy-digest/).

### Is this the owner on GitHub or at my host?

No. It is only the person or team you write down. It has nothing to do with who owns the repository or the account at your host.

### Can I check the file?

Yes. `deploys lint` checks `owners.json` along with the other settings files.
