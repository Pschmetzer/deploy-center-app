<!-- https://deploycenter.app/guides/verify-a-deploy-center-download/ · 2026-12-30 · made by scripts/build-docs.py -->

# Verify a Deploy Center download before you open it

Each release holds the app as one zip, signed with a Developer ID, notarized by Apple and stapled, with its SHA-256 in the release notes. Compare the checksum, check the signature with `codesign`, and let Gatekeeper assess it with `spctl`. The CLI is not signed; its tarball is checked against `checksums.txt`, as the install script does.

## 1. The checksum matches

```
shasum -a 256 ~/Downloads/DeployCenter-<version>-universal.zip
gh release view v<version> --repo Pschmetzer/deploy-center --json body -q .body | grep SHA-256
```

Compare the result with the line `SHA-256 of the zip:` in the release notes. The Homebrew cask carries the same value, and `brew` checks it for you.

## 2. The signature is the project's own

```
codesign --verify --deep --strict --verbose=2 "Deploy Center.app"
codesign -dv "Deploy Center.app" 2>&1 | grep -E 'Identifier|TeamIdentifier|flags'
```

Unzip first. Expect `valid on disk`, `Identifier=app.deploycenter.mac`, a ten-character `TeamIdentifier` and `flags=0x10000(runtime)`. `Signature=adhoc` or `TeamIdentifier=not set` means a local build, not a release. The app's updater installs an update only when it is signed by the same team.

## 3. Gatekeeper accepts it

```
spctl --assess -vv "Deploy Center.app"
xcrun stapler validate "Deploy Center.app"
```

Expect `accepted`, `source=Notarized Developer ID`, an `origin=` with the same team id as above, and `The validate action worked!`. `rejected` or `Unnotarized Developer ID` means do not open it; report the version and the zip's SHA-256 in an issue.

## 4. The CLI on its own

```
v=<version>
base="https://github.com/Pschmetzer/deploy-center-app/releases/download/v$v"
curl -fsSLO "$base/deploys-cli-$v.tar.gz"
curl -fsSLO "$base/checksums.txt"
shasum -a 256 -c checksums.txt --ignore-missing
```

`deploys-cli-<version>.tar.gz: OK` means it is the release's file. The files are plain text, so you can read them before you run them. The full page is [Verify a release](https://deploycenter.app/docs/verify/).

## Questions

### Do I need this when I install with Homebrew?

Homebrew checks the SHA-256 for you. The signature and Gatekeeper checks still tell you the app is notarized and the project's own.

### Why is the CLI not signed?

It is a bash script with its providers, plain text you can read. The release's checksums.txt and the install script's check stand in for a signature.

### What if a check fails?

Do not open the app. Report it in an issue with the version and the zip's SHA-256.
