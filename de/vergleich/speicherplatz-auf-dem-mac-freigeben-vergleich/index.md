<!-- https://deploycenter.app/de/vergleich/speicherplatz-auf-dem-mac-freigeben-vergleich/ · 2026-12-30 · made by scripts/build-docs.py -->

# Speicher auf dem Entwickler-Mac: Speicher-Einstellungen, Befehle oder deploys disk

Der Bereich Speicher in den Systemeinstellungen zeigt die großen Kategorien und leert den Papierkorb, doch das meiste, was einen Entwickler-Mac füllt (Docker, Paket-Caches, alte Worktrees, Simulatoren), liegt in Ordnern, die er nicht aufschlüsselt. Befehle von Hand (`docker system prune`, `npm cache clean`, DerivedData löschen) erreichen alles, ein Werkzeug nach dem anderen, ohne Aufzeichnung. `deploys disk` misst jede Kategorie in einem Lauf, räumt nur, was von selbst wiederkommt, und lässt alles, was Daten hält, einem Klick oder `--yes`.

## Nebeneinander

|  | Speicher-Einstellungen von macOS | Befehle von Hand | `deploys disk` |
| --- | --- | --- | --- |
| Zeigt, wohin der Platz geht | Grobe Kategorien (Programme, Dokumente, Entwickler, Systemdaten …) | Was du fragst: `du`, `docker system df`, ein Ordner nach dem anderen | Jede Kategorie in einem Lauf: alte Worktrees, Docker, jeder Paket-Cache, Xcode, Simulatoren, Claude-Code-Verläufe, `~/.cache`, Snapshots; 6 Stunden gespeichert |
| Docker und Paket-Caches | Nicht aufgeschlüsselt | Ja, ein Befehl je Werkzeug | Ja: Docker-Build-Cache älter als 3 Tage und verwaiste Images, npm-, pnpm-, Yarn- und Homebrew-Cache |
| Build-Ordner alter Worktrees | Nein | Von Hand, Ordner für Ordner | Ja (`deploys clean`): nur in Worktrees, in denen niemand arbeitet |
| Was Daten hält | Dateien, die du selbst wählst | Was der Befehl entfernt, auch Volumes, wenn du es verlangst | Docker-Volumes, Backups, Archive und Modelle nur per Klick oder `--yes`, mit Plan vorab |
| Läuft von selbst | Wahlweise: Papierkorb nach 30 Tagen leeren | Nein, außer du schreibst ein Skript | Aus, bis du es einschaltest; dann unter einer Grenze für freien Platz, die du setzt, höchstens alle 6 Stunden, mit Mitteilung und Journaleintrag |
| Was es kostet | In macOS eingebaut | Kostenlos | Nur auf Einladung; die CLI und das Fenster „Speicher freigeben“ der App |

## Was du nimmst

- **Fotos, Downloads und Mail füllen die Platte:** Der Bereich Speicher reicht. Seine Empfehlungen und die Dateilisten je Kategorie sind dafür gemacht.
- **Du kennst den einen Cache, der gewachsen ist:** Sein eigener Befehl ist am schnellsten, etwa `docker builder prune` oder `npm cache clean --force`.
- **Agenten, Worktrees und Container füllen sie jede Woche neu:** `deploys disk`. Ein Blick zeigt alles, `deploys disk free --yes` führt die sicheren Schritte zusammen aus, und `deploys disk schedule on --yes` tut es unter einer Grenze, die du setzt. Die Schritte stehen in der Anleitung, [Speicherplatz auf dem Entwickler-Mac freizugeben](https://deploycenter.app/de/anleitungen/speicherplatz-auf-dem-entwickler-mac-freigeben/).

```
deploys disk                         # wohin der Platz geht, je Kategorie
deploys disk free                    # der Plan; löscht nichts
deploys disk free --yes              # nur, was von selbst wiederkommt
deploys disk schedule on --min-free 100 --yes   # unter 100 GB frei, von selbst
```

**Sie arbeiten zusammen.** Der Bereich Speicher leert weiter den Papierkorb, den `deploys disk free` nie anfasst, und was `deploys disk clear` in den Papierkorb legt, macht erst Platz, wenn er geleert ist.

## Fragen

### Löscht deploys disk meine Docker-Volumes?

Nicht in `disk free` und nicht im automatischen Lauf. `deploys disk clear docker-volumes` entfernt unbenutzte Volumes samt Daten, und nur per Klick oder `--yes`.

### Löscht es Claude-Code-Verläufe?

Nein. Claude Code löscht sie selbst nach 30 Tagen; `cleanupPeriodDays` in `~/.claude/settings.json` setzt weniger.

### Läuft etwas ohne mich?

Erst nach `deploys disk schedule on --yes`, und dann nur die Schritte von `disk free`, unter der Grenze für freien Platz, die du setzt.
