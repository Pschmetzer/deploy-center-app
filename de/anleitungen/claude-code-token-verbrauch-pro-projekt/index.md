<!-- https://deploycenter.app/de/anleitungen/claude-code-token-verbrauch-pro-projekt/ · 2026-12-30 · made by scripts/build-docs.py -->

# Claude-Code-Verbrauch sehen: pro Projekt, Modell und Tag

Führe `deploys claude-usage --days 7` aus. Der Befehl zählt die Token der Claude-Code-Sitzungen auf diesem Mac pro Modell, Projekt, Tag und Sitzung zusammen, mit einer Schätzung zu API-Listenpreisen. `deploys best-account` nennt das gespeicherte Claude-Konto mit dem meisten freien 7-Tage-Limit.

Beide Befehle lesen nur. Sie starten keinen Build und keinen Deploy, beenden keine Sitzung und wechseln kein Konto.

## Token pro Projekt, Modell und Tag

```
deploys claude-usage --days 7
```

Erfundenes Beispiel (die Ausgabe ist englisch):

```
Claude Code the last 7 days: 22.3M tokens · about $14.9 at API list prices
  in 202510 · out 233510 · cache write 1180000 · cache read 20700000

MODEL              ANSWERS  TOKENS    USD
claude-opus-5-5    120      20676000  14.28
claude-sonnet-5-5  26       1640020   0.62

PROJECT       SESSIONS  TOKENS    USD
example-shop  1         20676000  14.28
example-blog  1         1640020   0.62

DAY         TOKENS   USD
2026-12-22  6892000  4.76
2026-12-23  8532020  5.38
2026-12-24  6892000  4.76

SESSION   PROJECT       MODEL              TOKENS    USD    LAST
7c1f2a90  example-shop  claude-opus-5-5    20676000  14.28  2026-12-24T10:39:00Z
b3d9e411  example-blog  claude-sonnet-5-5  1640020   0.62   2026-12-23T13:00:00Z
```

- `--today` zählt ab Mitternacht, `--days 30` eine längere Zeit.
- `--project example-shop` zeigt ein Projekt (der Name seines Ordners), `--session 7c1f` eine Sitzung.
- `--json` gibt dieselben Zahlen für ein Skript aus.

Ein Projekt ist der Name des Ordners, in dem die Sitzung lief.

## Welches Konto hat das meiste frei

```
deploys best-account
```

```
best  work: 77 % free, resets Thu 31 Dec 10:00
      default (in use): 18 % free, resets Tue 29 Dec 14:00
Start new sessions with the account work (most room left). Switch Deploy Center: deploys prs claude use work
```

Der Befehl vergleicht die Konten, die du in Deploy Center gespeichert hast (`deploys prs claude add work` legt eines an). Er nimmt die Zahlen der letzten Limit-Messung und fragt niemanden. Wurde ein Konto noch nie gemessen, führe zuerst `deploys prs claude plan --probe` aus.

## Die Grenzen

**Nur dieser Mac.** Die Zahlen kommen aus den Transkripten in `~/.claude/projects`. Sitzungen auf anderen Rechnern und in der Cloud fehlen darin, gelöschte Transkripte auch.

- Der Dollar-Betrag ist eine Schätzung zu API-Listenpreisen. Ein Claude-Abo rechnet nicht pro Token ab: lies ihn als Maß für das Gewicht, nicht als deine Rechnung.
- Aus den Transkripten werden nur die Zahlen gelesen, nie der Text einer Nachricht.
- Ein Modell ohne bekannten Preis zeigt `-`. Trag den Preis in `claude-prices.json` unter `~/.config/deploys` ein.

## Fragen

### Werden meine Transkripte irgendwohin geschickt?

Nein. Die Dateien werden auf deinem Mac gelesen und die Summen dort ausgegeben.

### Ist der Dollar-Betrag das, was Anthropic mir berechnet?

Nur, wenn du pro Token zahlst. Mit einem Abo zeigt er, was die Arbeit zu API-Listenpreisen gekostet hätte.

### Wechselt best-account mein Konto?

Nein. Der Befehl nennt nur eines. Du wechselst mit `deploys prs claude use`.
