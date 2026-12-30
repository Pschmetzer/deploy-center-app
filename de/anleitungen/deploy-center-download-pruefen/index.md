<!-- https://deploycenter.app/de/anleitungen/deploy-center-download-pruefen/ · 2026-12-30 · made by scripts/build-docs.py -->

# Einen Deploy-Center-Download prüfen, bevor du ihn öffnest

Jedes Release enthält die App als ein Zip, mit einer Developer ID signiert, von Apple notarisiert und gestapelt, mit seiner SHA-256 in den Release-Notes. Vergleich die Prüfsumme, prüf die Signatur mit `codesign` und lass Gatekeeper sie mit `spctl` bewerten. Die CLI ist nicht signiert; ihr Tarball wird gegen `checksums.txt` geprüft, wie es das Installationsskript tut.

## 1. Die Prüfsumme passt

```
shasum -a 256 ~/Downloads/DeployCenter-<version>-universal.zip
gh release view v<version> --repo Pschmetzer/deploy-center --json body -q .body | grep SHA-256
```

Vergleich das Ergebnis mit der Zeile `SHA-256 of the zip:` in den Release-Notes. Das Homebrew-Cask trägt denselben Wert, und `brew` prüft ihn für dich.

## 2. Die Signatur gehört dem Projekt

```
codesign --verify --deep --strict --verbose=2 "Deploy Center.app"
codesign -dv "Deploy Center.app" 2>&1 | grep -E 'Identifier|TeamIdentifier|flags'
```

Erst entpacken. Erwarte `valid on disk`, `Identifier=app.deploycenter.mac`, einen zehnstelligen `TeamIdentifier` und `flags=0x10000(runtime)`. `Signature=adhoc` oder `TeamIdentifier=not set` heißt ein lokaler Build, kein Release. Der Updater der App installiert ein Update nur, wenn es vom selben Team signiert ist.

## 3. Gatekeeper nimmt sie an

```
spctl --assess -vv "Deploy Center.app"
xcrun stapler validate "Deploy Center.app"
```

Erwarte `accepted`, `source=Notarized Developer ID`, ein `origin=` mit derselben Team-ID wie oben und `The validate action worked!`. `rejected` oder `Unnotarized Developer ID` heißt: nicht öffnen; meld Version und SHA-256 des Zips in einem Issue.

## 4. Die CLI allein

```
v=<version>
base="https://github.com/Pschmetzer/deploy-center-app/releases/download/v$v"
curl -fsSLO "$base/deploys-cli-$v.tar.gz"
curl -fsSLO "$base/checksums.txt"
shasum -a 256 -c checksums.txt --ignore-missing
```

`deploys-cli-<version>.tar.gz: OK` heißt, es ist die Datei des Releases. Die Dateien sind reiner Text, du kannst sie also lesen, bevor du sie ausführst. Die ganze Seite ist [Ein Release prüfen](https://deploycenter.app/de/docs/verify/).

## Fragen

### Brauche ich das bei einer Installation mit Homebrew?

Homebrew prüft die SHA-256 für dich. Die Prüfungen von Signatur und Gatekeeper sagen dir weiter, dass die App notarisiert ist und dem Projekt gehört.

### Warum ist die CLI nicht signiert?

Sie ist ein Bash-Skript mit seinen Providern, reiner Text, den du lesen kannst. Die checksums.txt des Releases und die Prüfung des Installationsskripts stehen für eine Signatur.

### Was, wenn eine Prüfung fehlschlägt?

Öffne die App nicht. Meld es in einem Issue mit der Version und der SHA-256 des Zips.
