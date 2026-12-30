<!-- https://deploycenter.app/guides/on-call-rota-and-handover-for-deploys/ · 2026-12-30 · made by scripts/build-docs.py -->

# An on-call rota and a handover for your deploys, without a pager tool

`deploys oncall rota alex,sam,kim` gives each person one week, from this Monday; `swap` changes one day without touching the rota. Who is on call then shows wherever it helps: in `deploys failing`, the digest and the handover. `deploys claim` and `deploys ack` say "I am on it" for a failure, so nobody starts on it twice, and `deploys handover` sums up for the next person. Nothing here deploys or rolls back.

## 1. Set the rota

```
deploys oncall rota alex,sam,kim          # one week each, from this Monday (8 weeks)
deploys oncall set kim --from 2027-01-04  # or by hand, from a day
deploys oncall swap 2026-12-24 sam        # one day with someone else; the rota stays
deploys oncall                            # who is on call today
deploys oncall list
deploys oncall at 2026-12-31
```

Names are plain text of up to 60 characters, no commas: a person, a team, a channel. A swap shows as "that day only" with whom it replaces, and `swap 2026-12-24 --undo` takes it back.

## 2. When something fails

```
deploys failing                         # what fails now, its owner, who is on call
deploys claim shop-web "looking at the build" --for 2h
deploys ack shop-web "lockfile, fix in review"
deploys failing --unacked                # what fails and nobody has taken (exit 1)
deploys handover                        # for the next person: failing, notes, the window, who is next
```

`failing` reads only the journal, so it answers in milliseconds, also from a cron job or a shell prompt. A claim runs out by itself (5 minutes to 24 hours) or with `claim --done`; an ack ends with the project's next start or failure.

## 3. The handover

`deploys handover` asks no host and no GitHub: what fails now, the notes of the last day (`deploys note <project> "text"`), counts, the deploy window and its next change, who is on call and who is next from which day, and the open claims. `--hours 48` looks further back, `--json` for a bot. Paste it into the team channel at the change of shift.

## 4. For agents and the status page

An AI agent with the [MCP server](https://deploycenter.app/docs/integrations/mcp/) asks with `deploys_oncall`, `deploys_failing` and `deploys_handover`; the `incident` prompt names who is on call first. For people outside the team, see [a status page for your deploys](https://deploycenter.app/guides/deploy-status-page/).

## Questions

### Does it page anyone?

No. It only knows who is on call and says so where you look: `failing`, the digest, the handover. For a ping, point the daily summary or `DEPLOYS_NOTIFY_CMD` at your chat.

### Where is the rota kept?

In the config folder on your Mac. `deploys lint` checks its dates and names.

### Can a claim or an ack start anything?

No. Both write one line in the journal. Nothing starts a build, a deploy or a rollback without a click or a command with `--yes`.
