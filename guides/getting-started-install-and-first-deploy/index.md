<!-- https://deploycenter.app/guides/getting-started-install-and-first-deploy/ · 2026-12-30 · made by scripts/build-docs.py -->

# Getting started: from download to your first deploy

Download Deploy Center, drag it to **Applications**, sign in to Vercel or Render, turn auto-deploy off for one project in the first-start tour, then deploy that project with **Go live …**. Opening the app only reads; nothing changes until you press a button and confirm.

## 1. Install the app

The app needs macOS 15 or newer, on Apple silicon or Intel. Either [download the zip](https://github.com/Pschmetzer/deploy-center-app/releases/latest), unzip it and drag **Deploy Center** to *Applications*, or use Homebrew:

```
brew tap pschmetzer/tap && { brew trust pschmetzer/tap 2>/dev/null; brew install --cask deploy-center; }
```

It also needs `jq` (`brew install jq`); the app asks for it if it is missing.

## 2. Sign in

Connect one platform. You can add the other later.

- **Vercel:** install the Vercel CLI (it needs Node.js) and sign in: `npm i -g vercel`, then `vercel login`.
- **Render:** create an API key at dashboard.render.com under **Account Settings → API Keys** and paste it into **Connect Render** in the app. It is stored in your macOS keychain.
- **GitHub (optional):** with `brew install gh` and `gh auth login` the app shows what is merged and not live yet.

## 3. Look first

Open the app. The first-start tour begins with **Only look**: it reads your projects and shows how many still build on every push. Its second step estimates what auto-deploy costs you. Neither changes anything.

No account yet? **Help → Try with sample projects …** shows made-up projects and deploys nothing.

In the terminal, `deploys setup` goes through the same ground as a checklist of seven steps: tools, a platform, auto-deploy off, the guard, a deploy by hand, a window and a daily deploy. It only reads and names the command for each open step.

## 4. Turn auto-deploy off for one project

In the tour's step **One project first**, tick one project that can afford to wait, press **Turn off auto-deploy for the ticked …** and confirm. Closed the tour? **Settings → Help → Show the first-start guide again**.

On Vercel this removes the project's Git connection (the app remembers the repository); on Render it sets auto-deploy to Off. A push then no longer builds that project.

**Trade-offs.** A merged change is not live until you deploy it. On Vercel there are no more preview deployments from pushes for this project, and deploy hooks go with the Git connection.

## 5. Your first deploy

1. Merge or push a small change to the project's repository. No build starts.
2. Reload the app. With the GitHub CLI signed in, the project shows that something is waiting.
3. Right-click the project's row and choose **Go live …**.
4. Read the confirmation and confirm. This starts a production build at your host, which may cost build minutes.

The row follows the build until it is live or failed. If the new version is wrong: right-click the row, **More for this project → Roll back production …**, and confirm.

## Turn auto-deploy back on

Right-click the project's row and choose **Turn auto-deploy on again**. More ways are in [Auto-deploy off and on](https://deploycenter.app/docs/auto-deploy/).

## Questions

### Does installing or opening the app start a build?

No. Opening the app only reads. A build starts only when you deploy and confirm.

### Do I need both Vercel and Render?

No. One platform is enough, and other hosts can be added later.

### Is it free?

Yes. Deploy Center is free and open source under the MIT license. Your host still charges for builds as before.
