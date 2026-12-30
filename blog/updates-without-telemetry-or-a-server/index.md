<!-- https://deploycenter.app/blog/updates-without-telemetry-or-a-server/ · 2026-12-30 · made by scripts/build-docs.py -->

# No telemetry: how the update check works

Once a day Deploy Center reads one static file, `deploycenter.app/appcast.xml`, and compares the version in it with its own. The request goes to GitHub Pages, not to a server of ours, with no account and no system profile. A new version comes from GitHub Releases and is installed only when its signature matches the key inside the app.

## What the check asks

The file is an ordinary feed: version number, date, the smallest macOS it runs on, the address of the zip and its signature. It is the same file for everyone, so the app decides on your Mac whether something is new.

[Sparkle](https://sparkle-project.org), the update framework, can send a system profile along (Mac model, macOS version). We leave that off.

## What GitHub still sees

"No tracking" would be too big a claim without this part. The website is on GitHub Pages and the downloads are on GitHub Releases, so GitHub sees what every web server sees: an IP address, a time and the file that was asked for. We do not get those logs. GitHub does show how often each release file was downloaded, to us and to everyone.

## Why nobody can slip you another file

1. The release Mac signs the zip with an EdDSA key that exists only in its keychain.
2. The app holds the public half and checks the signature before it unpacks anything.
3. Sparkle compares the code signature of the new app with the running one.
4. Nothing is installed while a deploy is running.

Someone who could change the website could announce an update. They could not sign it.

## What it costs us

We do not learn from the update check how many people use the app, which hosts they connect or where they get stuck. We learn about a crash when somebody writes to us. For a tool that holds deploy keys, that is the right way round: you should not have to trust a promise about data that never needed to leave your Mac.

The license key is separate from the update check: the Mac app from our download sends our license server the key and a few details about the Mac, so we do see which Macs are activated. The [privacy policy](https://deploycenter.app/privacy.html) lists them.

## Check it yourself

- **Switch it off:** Settings → General → **Check for updates automatically**. **Check for Updates …** in the app menu still works by hand.
- **Read the feed:** open [appcast.xml](https://deploycenter.app/appcast.xml) in the browser.
- **Watch the connections:** a network monitor shows your hosts, GitHub and your own sites. [The full list](https://deploycenter.app/docs/security-model/) names each one and why.
- **Verify a download:** [checksum, signature and notarization](https://deploycenter.app/guides/verify-a-deploy-center-download/) in three commands.
