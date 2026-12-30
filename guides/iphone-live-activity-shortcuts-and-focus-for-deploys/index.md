<!-- https://deploycenter.app/guides/iphone-live-activity-shortcuts-and-focus-for-deploys/ · 2026-12-30 · made by scripts/build-docs.py -->

# Deploys on the iPhone lock screen, in Siri and in Shortcuts

A deploy you start in the Deploy Center iPhone app shows as a Live Activity on the lock screen and in the Dynamic Island. Siri answers "What waits in Deploy Center", Shortcuts can read the numbers, and a Focus filter lets only failures through. Nothing deploys by voice or from a shortcut: every start asks for Face ID.

## Follow a deploy on the lock screen

Start a deploy or a rollback in the app and lock the phone. The Live Activity shows how far it is. iOS gives an app in the background only a short time, so the display can stop early; the end always comes as a notification too. **Cancel the build …** on it opens the app, which asks for Face ID.

No Live Activity? Switch them on for Deploy Center in the iOS settings.

## Ask Siri

- "What waits in Deploy Center"
- "Failed deploys in Deploy Center"
- "Live today in Deploy Center"

The answers come from the last saved state and say how old it is.

## Three shortcuts to build

1. **The list at eight.** Personal automation "Time of day" 8:00, then the action "Check now and say what waits". It reads your projects first, for ten seconds at most.
2. **Failures when you get home.** Personal automation "Arrive", then "Failed deploys". Put "If the number is greater than 0" in front, so the phone stays quiet when nothing failed.
3. **One project on the Action button.** The action "Prepare a deploy" with a project chosen. It only opens the question; the deploy starts after Face ID.

## Only failures while you work

In the iOS settings, open **Focus**, choose one (Work, Sleep …) and add the **Focus filter** "Deploy Center notifications" with "Only failures". While that Focus is on, the background check reports failed builds and nothing else.

**Trade-offs.** iOS decides how often an app may check in the background, so a notification can be late. With "Strict protection of the keys" switched on there is no background check at all.

## Questions

### Can I deploy with Siri?

No. Siri and Shortcuts read, or open the question in the app. Every deploy and rollback asks for Face ID or the device code there.

### Do the shortcuts work while the phone is locked?

No, they need the phone unlocked.

### Do the widgets hold my API keys?

No. They show the last saved state. The keys stay in the iPhone's keychain.
