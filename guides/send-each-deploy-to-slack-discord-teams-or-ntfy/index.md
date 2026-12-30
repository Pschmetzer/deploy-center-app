<!-- https://deploycenter.app/guides/send-each-deploy-to-slack-discord-teams-or-ntfy/ · 2026-12-30 · made by scripts/build-docs.py -->

# Send each deploy to Slack, Discord, Teams or ntfy

`integrations/notify/notify.sh` posts one summary to a webhook: what went live today, what waits and what failed. `watch.sh` posts each deploy that ended since its last run, read from the journal the Mac app and `deploys` write. The format follows the URL's host: Slack, Discord, Microsoft Teams, ntfy, Telegram, Google Chat, e-mail and more. A routes file sends projects and events to different places, with quiet hours. Posting deploys and rolls back nothing.

## 1. Test the webhook and post the summary

```
printf '%s\n' 'https://hooks.slack.com/services/…' > ~/.config/deploys/notify-url
chmod 600 ~/.config/deploys/notify-url        # a file others can read is refused
export DEPLOYS_NOTIFY_URL_FILE=~/.config/deploys/notify-url
integrations/notify/notify.sh --test          # one test message per target: ok or failed
integrations/notify/notify.sh --dry-run       # the daily summary, printed instead of posted
integrations/notify/notify.sh                 # post it
```

The URL is a secret: keep it in a file only you can read, not in a crontab or a plist. It goes to curl on stdin, so it never shows in the process list, and it must be `https://`. The format is guessed from the host; `DEPLOYS_NOTIFY_FORMAT` sets it, and `DEPLOYS_NOTIFY_URLS` takes several targets at once. When `deploys` cannot be read, nothing is posted and the script ends with `1`, so a broken setup never looks like "nothing waits".

## 2. Post each deploy as it ends

```
integrations/notify/watch.sh --dry-run        # what it would post; remembers nothing
# crontab: every 5 minutes, each deploy that ended since the last run
*/5 * * * * DEPLOYS_NOTIFY_URL_FILE=$HOME/.config/deploys/notify-url $HOME/deploy-center/integrations/notify/watch.sh
```

The first run only remembers where the journal ends, so turning it on never sends the past, and a line older than a day is never sent. Slack gets blocks with a button, Discord an embed, Teams an Adaptive Card. A live or failed message names the commands to look at first (`deploys history`, then `deploys rollback … --yes`) and says that the message itself rolls nothing back. Three or more deploys in one run come as one list.

## 3. Routes and quiet hours

```
{"routes": [
   {"to": "OPS_CHAT_URL", "projects": ["shop-api", "shop-*"], "events": ["failed", "failed-twice", "rolledback"]},
   {"to": "DEPLOYS_NOTIFY_URL"}],
 "quiet": {"from": "22:00", "to": "07:00", "except": ["failed"]}}
```

Save it as `~/.config/deploys/notify-routes.json`. A route names an environment variable that holds the URL, never the URL, so the file holds no secret. Every route that matches gets the message. Besides `live`, `failed` and `rolledback` there are `failed-twice` and `slower` (a build much slower than usual), for the person on call. In the quiet hours a message whose event is not in `except` waits and comes after them. A message no target took is tried again at each run, for up to a day.

## Questions

### Can a message start a deploy or a rollback?

No. The scripts only post. A failed message names the rollback command; a person runs it.

### Which services does it post to?

Slack and compatible hooks, Discord, Microsoft Teams, Google Chat, Telegram, ntfy, Gotify, Pushover, Bark, Webex, Feishu, DingTalk, Matrix through matrix-hookshot, Signal through signal-cli-rest-api, PagerDuty and e-mail over SMTP, and any other with your own jq template.

### Does it need the Mac app?

No. Both are shell scripts in the repository, run by cron or launchd. `watch.sh` reads the journal that the Mac app and the `deploys` CLI write on the same machine.
