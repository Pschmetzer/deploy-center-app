<!-- https://deploycenter.app/guides/what-deploy-center-reads-stores-and-sends/ · 2026-12-30 · made by scripts/build-docs.py -->

# What Deploy Center reads, stores and sends, and where your keys live

Deploy Center is a Mac app and a bash script that run as you, with your own host logins. It has no account and no telemetry; our only server checks license keys. Keys live in the macOS keychain and go to `curl` on stdin, never onto a command line. What leaves the Mac goes to your hosts, GitHub or GitLab and, only for features you use, to Anthropic, OpenAI and a few public services named below.

## 1. What it reads

Project lists, deploys, build logs and the auto-deploy setting from your hosts; commits, pull requests and checks from GitHub or GitLab; your site's icon, and a plain request after a deploy when you use `deploys verify`. It does not read your source code unless you use a feature that does: a security check, a bug scan with Claude or `deploys codex`, or conflict resolution. Names, commit messages and logs are treated as data, never as code.

## 2. What it stores

- Keys: the macOS keychain, items named `deploy-center-…`. Read from stdin when you set them, never printed.
- Settings, remembered repos and locks: `~/.config/deploys`, mode 0700, with no keys in it.
- What was started, rolled back or cancelled: the hash-chained journal, which never leaves the Mac.
- Keys for the iPhone: only when you turn that on, in your iCloud Keychain or a QR code.

## 3. What it sends, and where

The Mac app from our download sends our license server, run on Cloudflare, the license key, a device ID (a hash), the computer name, the model and the app version; the [privacy policy](https://deploycenter.app/privacy.html) says when and what is stored.

To your hosts, the calls you would make in their dashboards. To GitHub and GitLab, the calls for commits, pull requests and checks. Once a day an update check to `deploycenter.app`, with no system profile, which you can turn off. To Anthropic, a masked log excerpt or commit titles, only after you set up Claude with your own key or routine; code too, if you turn on conflict resolution or start a bug scan with Claude. Masking is a help, not a guarantee.

`deploys codex` has the Codex CLI read your repo code, which sends it to OpenAI. `deploys domains-expiry` asks `rdap.org` about your domain names; with the iPhone link on, the Mac app also runs it once a day. `deploys new-deps` asks `registry.npmjs.org` about new package names, and the security check asks `api.osv.dev` about your dependencies. The app and `deploys provider-status` read the public status pages of hosts, GitHub and GitLab.

## 4. What it does not do on its own

- Start a build, rollback or cancel: only a click, a command you type, or an automation you switched on (a schedule, autoship, speed mode with deploy on, or Autofix, which deploys its merged fix while the build is still red).
- Merge a pull request, unless you turned on the merge of green ones.
- Deploy from an AI agent: the MCP server is read-only unless started with `DEPLOYS_MCP_ALLOW_DEPLOY=1`.
- Switch auto-deploy back on.

## 5. Keep it tight

```
deploys where      # where each key comes from (never the key)
deploys creds      # whether each key works, and how old it is
deploys readonly on   # observer mode: this Mac only looks
```

Make keys just for Deploy Center and revoke them when you uninstall. Verify a download before you open it. Observer mode stops slips; it is not access control. The full threat model is in [SECURITY.md](https://deploycenter.app/docs/), and the [security model](https://deploycenter.app/docs/security-model/) page lists every destination.

## Questions

### Does Deploy Center have a server or an account?

A server, only for license keys; no account. The app talks to your hosts, GitHub and GitLab directly with your own logins. The only server of ours checks license keys; projects, logins and code are not sent to it. There is no telemetry.

### Can my keys end up in a log?

They are never passed as an argument or printed, and error texts in the journal are masked. Build logs are masked before anything goes to Claude, but masking is a help, not a guarantee.

### How do I report a security problem?

Through a private security advisory on GitHub, not a public issue.
