<!-- https://deploycenter.app/guides/deploy-status-widgets-on-mac-and-iphone/ · 2026-12-30 · made by scripts/build-docs.py -->

# Deploy status widgets on the Mac desktop and the iPhone home screen

Deploy Center has widgets for the Mac desktop and Notification Center and for the iPhone home and lock screen: what waits, failed deploys, open outages, the next scheduled deploy, and on the Mac the day's work, the Mac's load and the pull request backlog. Widgets only show and hold no keys; a tap opens the app.

## 1. On the Mac

Right-click the desktop → Edit Widgets → Deploy Center:

- **Deploy Center**: waiting pull requests, builds, failures and the saving.
- **Today**: sessions, deploys, pull requests and the Mac's load today.
- **Failed deploys** and **Open outages** (failed and not followed by a good deploy, with how long).
- **Next scheduled deploy**: which project a schedule deploys next, and when.
- **Mac load**: load, temperature, the last 3 hours, free memory and disk, heat, the load brake and "disk full in N days".
- **Backlog**: open pull requests, merged today, the trend and speed mode.

On macOS 26 a Control Center control shows whether speed mode is on.

## 2. On the iPhone

- **Deploy Center** (what waits) and **Deploy Center, filtered** (one platform, or only failed deploys).
- **Failed deploys** and **Open outages**.
- On iOS 18, controls for Control Center, the lock screen and the Action button: what waits, failed deploys, the state of one project you choose, and refresh now.

The iPhone app and its widgets show Vercel and Render projects. Connect the app to the Mac first; see [deploying from the iPhone](https://deploycenter.app/guides/deploy-and-roll-back-from-your-iphone/).

## 3. What a widget can do

A widget reads a small snapshot of what waits and holds no keys. A tap opens the app. A waiting project in the iPhone widget has a deploy button, but it only opens the app's question; the deploy starts after a tap there and Face ID. **Hide project names** in the iPhone app puts stand-ins in the widgets too.

## 4. Language and freshness

The widgets follow the app's language (Settings → General → Language, after a restart). The snapshot is as fresh as the app's last read; a widget says when its data is old or incomplete instead of showing it as current.

## Questions

### Can a widget start a deploy?

No. On the iPhone its deploy button opens the app's question, and the deploy needs a tap there and Face ID. On the Mac a widget only opens the app.

### Why does a widget show no projects?

It shows what the app last read. Open the app once so it reads your projects; on the iPhone, connect it to the Mac first.

### Which hosts do the iPhone widgets show?

Vercel and Render. The other hosts are in the Mac app and the CLI.
