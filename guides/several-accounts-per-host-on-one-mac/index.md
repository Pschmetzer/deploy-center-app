<!-- https://deploycenter.app/guides/several-accounts-per-host-on-one-mac/ · 2026-12-30 · made by scripts/build-docs.py -->

# Use several accounts per host on one Mac

In Deploy Center, open **Settings → Platforms & Accounts → Accounts**, choose **Add an account …**, give it a name such as "Client North" and paste its API key. **Switch** makes it the active account of that host. One account per host is active at a time; every key stays in the macOS keychain.

This is for an agency or a freelancer whose clients own their hosting accounts, and for anyone with a private and a work account.

## One login with several teams, or several accounts?

| You have | Do this |
| --- | --- |
| one Vercel login that sees several teams | choose the team: `deploys vercel team <id>` |
| two logins, or a client's own account | add an account per key, as below |

## 1. Make a key in each account

Sign in to the account at the host and create an API key there. Name it after this Mac, so you can revoke it on its own later. [Which permissions it needs](https://deploycenter.app/docs/keys/) differs per host.

## 2. Add the accounts

1. Open **Settings → Platforms & Accounts → Accounts**. Every host that is switched on is listed.
2. Choose **Add an account …**, type a name and paste the key.
3. Do the same for the second account.

## 3. Switch

**Switch** next to an account hands its key to the script, which tries it at the host first and saves it only when the host takes it. The list then shows that account's projects and says how many it read.

For Vercel, the token of a switched account takes the place of the Vercel CLI's own login.

**Trade-offs.** You see one account per host at a time, not both together. The daily deploy and other background jobs use the active account too, so switch back before the evening if they belong to the other one.

## Remove an account

**Remove** deletes the key from the keychain. When it was the active one, its key stays in use until you switch to another account, and the app says so. Revoke the key at the host as well.

## Questions

### Where are the keys?

In the macOS keychain, one entry per account. They are never written into a settings file, a log or an export.

### Can I rename an account?

Yes, with the pencil next to it. The key stays; you do not enter it again.

### Does switching start a build?

No. It reads the projects of the other account. Builds start only when you deploy.
