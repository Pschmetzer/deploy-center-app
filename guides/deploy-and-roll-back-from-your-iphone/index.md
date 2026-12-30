<!-- https://deploycenter.app/guides/deploy-and-roll-back-from-your-iphone/ · 2026-12-30 · made by scripts/build-docs.py -->

# Deploy and roll back from your iPhone, with Face ID

The Deploy Center iPhone app shows what waits, builds and failed on Vercel and Render, and deploys or rolls back one project after Face ID. The Mac app hands it its keys over iCloud Keychain or a QR code; the phone then talks to the hosts and GitHub directly, with no account and no server in between. Widgets and Siri only show; nothing starts without Face ID.

## 1. Connect it to the Mac

On the Mac: Settings → iPhone → **Connect the iPhone app (iCloud Keychain)**. The keys reach your devices with the same Apple Account, end-to-end encrypted, and the phone says "Connected to the Mac (iCloud Keychain)". Or show a QR code there and scan it with **Connect to the Mac …** on the phone; it holds the keys unencrypted, so show it to no one. Without a Mac, **Try the demo** shows made-up projects.

## 2. See what waits and what failed

The list shows what has commits merged but not live, what builds and what failed. A failed project opens on its build log from shortly before the first error, keys masked: **Jump to the error**, **Share the error** and **Open the troubleshooting guide**. A card shows the open outages, with a link to each host's status page.

## 3. Deploy or roll back

- **Deploy …** on a waiting project deploys its newest commit; **Deploy all … waiting …** names every one and asks once.
- **Live again …** on a built deploy in the history rolls back to it; **Roll back …** goes to the deploy before.
- On Render: pause, resume and restart a service.

Each asks for Face ID or the device code first.

## 4. Follow it on the lock screen

A deploy or rollback started on the phone shows on the lock screen and in the Dynamic Island while the app runs. **Cancel the build …** there opens the app, which asks for Face ID before it stops the build. Background notifications say when something new waits or a build failed, per project, with **Mute for today**.

## 5. Widgets, controls and Siri

Home screen widgets show what waits, failed deploys and open outages; on iOS 18 there are controls for Control Center, the lock screen and the Action button. Siri answers "What waits in Deploy Center" from the last saved state. Widgets hold no keys, and their deploy button only opens the app's question. There is no deploy by voice.

## 6. Lock it and hide names

**Lock the app** asks for Face ID when the app comes back, after the time set in **Lock after**. **Hide project names** puts stand-ins in place of the names everywhere, widgets and notifications included, for showing the phone to others. The whole manual is in the [iPhone docs](https://deploycenter.app/docs/iphone/).

With **Lock the app** on, notifications, Siri and the Live Activity name no project ("A deploy"). **Face ID or Touch ID only (no passcode) to deploy** keeps someone who watched your code from deploying. Keys stay in this phone's keychain, in no backup. A copied build log is masked, stays on this phone and is gone after ten minutes. A static check in the repository keeps these rules on every change.

## Questions

### Does it need an account or a server?

No. The keys stay in the iPhone's keychain, and the app talks to Vercel, Render and GitHub directly. It collects no data.

### Which hosts does it cover?

Vercel and Render. Other hosts are in the Mac app and the CLI.

### Can a widget or Siri start a deploy?

No. A widget's deploy button only opens the app's question; the deploy starts after a tap there and Face ID. Siri only answers.

### Can someone who saw my passcode deploy?

Face ID falls back to the device code by default. Turn on "Face ID or Touch ID only (no passcode) to deploy and unlock" in the app's Settings, and a deploy, rollback or cancel needs your face or finger; allowing the code again asks for Face ID.
