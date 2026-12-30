<!-- https://deploycenter.app/de/anleitungen/zurechtfinden-in-der-deploys-cli/ · 2026-12-30 · made by scripts/build-docs.py -->

# Zurechtfinden in der deploys-Kommandozeile

`deploys setup` ist eine Checkliste für den Start: was eingerichtet ist und der eine Befehl für den nächsten Schritt. `deploys tips` zeigt einen Hinweis nach dem anderen zu einem Befehl, den dieser Mac noch nie benutzt hat. `deploys more` listet die Zusatzbefehle, und jeder Befehl antwortet auf `--help`. `deploys whatsnew` sagt, was ein Update gebracht hat, und `deploys shortcuts` listet die Tastenkürzel der Mac-App. Alle lesen nur.

## 1. Die Checkliste für den Start

```
deploys setup
deploys setup --offline          # ohne die Plattformen zu fragen
```

```
Setting up Deploy Center:
  ✓ 1. Tools: jq and the GitHub CLI are there and logged in
  ✓ 2. A platform: connected: Vercel, Render
  ✗ 3. Auto-deploy off: 4 project(s) still build on every push
       → deploys vercel autodeploy-off --all   (each platform: deploys <platform> autodeploy-off --all)
  ✗ 4. The guard: off: a teammate or a dashboard click can turn auto-deploy on again unnoticed
       → deploys guard schedule on
  ✓ 5. A deploy by hand: the journal has deploys that went live
  ○ 6. A deploy window: up to you: close deploys at times nobody watches (Friday afternoon, the night)
       → deploys freeze add fri 15:00
  ...
Next: deploys vercel autodeploy-off --all   (each platform: deploys <platform> autodeploy-off --all)
```

Sieben Schritte, in der Reihenfolge, in der ein neuer Nutzer sie geht. ○ markiert die zwei, die bei dir liegen: ein Deploy-Fenster und ein täglicher Deploy. In der Mac-App ist dieselbe Liste unter Einstellungen > Hilfe > Einrichtung; siehe den [ersten Start](https://deploycenter.app/de/docs/first-start/). Die Ausgabe ist englisch.

## 2. Einen Befehl nach dem anderen lernen

```
deploys tips                     # ein Hinweis zu etwas, das dieser Mac nie benutzt hat
deploys tips --all               # alle solchen Hinweise
deploys more                     # die Zusatzbefehle, je eine Zeile
deploys more besttime            # einer davon: was er tut und sein Aufruf
deploys besttime --help          # jeder Befehl antwortet auf --help
```

Ein Tipp wird einmal gezeigt, bevor einer wiederkommt, und nur für das, was laut Einstellungsdateien und Journal noch nicht benutzt wurde.

## 3. Was neu ist, und die Kürzel

```
deploys whatsnew                 # was sich in der installierten Version geändert hat
deploys whatsnew --since 1.40.0  # alles, was ein Update gebracht hat
deploys shortcuts deploy         # die Tastenkürzel der Mac-App mit diesem Wort
deploys shortcuts --lang de --markdown
```

`whatsnew` liest das Changelog neben dem Skript oder das dieser Version auf GitHub. `shortcuts` liest dieselbe Liste, die die App auf ⌘/ zeigt, beide stimmen also immer überein. `deploys self-update --check` sagt, ob eine neuere Version da ist, nennt den Befehl zum Aktualisieren und was sich seit deiner geändert hat; es installiert nichts.

## 4. Tab-Vervollständigung

```
eval "$(deploys completion zsh)"     # in ~/.zshrc; auch bash, und: deploys completion fish | source
```

Projektnamen werden aus der zuletzt gelesenen Liste vervollständigt. Die vollständige Befehlsliste ist die [CLI-Referenz](https://deploycenter.app/de/docs/cli/); die Installation: [die CLI installieren](https://deploycenter.app/de/docs/install-cli/).

## Fragen

### Ändert setup etwas?

Nein. Es liest und nennt den Befehl für den nächsten Schritt. Diesen Befehl rufst du selbst auf.

### Warum zeigt tips nur einen Hinweis?

Damit es ohne Textwand in einen Tagesablauf passt. `--all` zeigt alle Hinweise auf einmal.

### Braucht --help das Internet?

Nein. Die Hilfe, `more`, `tips` und `shortcuts` laufen offline; `whatsnew` geht nur online, wenn kein Changelog neben dem Skript liegt.
