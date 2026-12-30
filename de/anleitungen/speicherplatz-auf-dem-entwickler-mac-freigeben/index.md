<!-- https://deploycenter.app/de/anleitungen/speicherplatz-auf-dem-entwickler-mac-freigeben/ · 2026-12-30 · made by scripts/build-docs.py -->

# Speicherplatz auf dem Entwickler-Mac freigeben, und wissen, was wiederkommt

`deploys disk` misst, wohin der Platz geht: Docker, Paket-Caches, Xcode, Simulatoren, alte Worktrees, Claude-Code-Verläufe, der Papierkorb und mehr, jedes mit Zeitlimit und niedriger Priorität. `deploys disk free --yes` räumt dann nur, was beim nächsten Installieren oder Bauen von selbst wiederkommt. Was nicht wiederkommen kann, etwa Docker-Volumes oder der Papierkorb, geht nur einzeln, per Klick oder `--yes`. Ohne `--yes` wird nichts gelöscht.

## 1. Sehen, wohin er geht

```
deploys disk                    # where the space goes, per category (kept 6 hours)
deploys disk --refresh
deploys disk free               # what would go; nothing is deleted
deploys disk free --yes         # only what comes back by itself
```

Eine Kategorie, deren Zeit abläuft, zeigt ihre letzte vollständige Zählung, so markiert. Liegt der belegte Platz weit über dem Gemessenen, wird der Rest als nicht zugeordnet genannt (andere Benutzer, Systemdaten, lokale Schnappschüsse).

## 2. Was wiederkommt und was nicht

| Was | Wie es wiederkommt |
| --- | --- |
| npm-, pnpm-, Yarn- und Homebrew-Caches, Xcode DerivedData, Docker-Build-Cache | beim nächsten Installieren oder Bauen neu geladen oder gebaut |
| Nicht mehr verfügbare Simulatoren, Xcode-Testgeräte | von Xcode neu angelegt |
| Installer, App-Reste, Xcode-Archive | aus dem Papierkorb, bis du ihn leerst |
| Docker-Volumes | **gar nicht**: nur einzeln, per Klick oder `--yes` |
| Der Papierkorb | gar nicht |

Die volle Liste mit jeder Kategorie steht in der [CLI-Referenz](https://deploycenter.app/de/docs/cli/) unter „Disk“. Claude-Code-Verläufe, die Ordner der Claude-App, geladene Modelle und alles, was git verfolgt, fasst `disk free` nie an.

## 3. Eine Kategorie nach der anderen

```
deploys disk clear sim-runtimes          # older simulator runtimes; the newest stays
deploys disk clear docker-volumes        # unused volumes, WITH their data
deploys disk clear installers            # old .dmg, .pkg, .xip in Downloads: to the Trash
deploys disk clear xcode-archives        # Xcode archives older than 90 days: to the Trash
```

Jede zeigt ohne `--yes` ihren Plan und ändert nichts; `--json` listet die Einträge mit ihrer Größe. Simulator-Runtimes und Xcode-Archive werden abgelehnt, solange Xcode läuft. Was in den Papierkorb geht, macht erst Platz, wenn er geleert wird.

## 4. Platz von selbst frei halten

```
deploys perf install --yes                # the agent that looks every 10 minutes
deploys disk schedule on --min-free 100 --yes
```

Unter dem freien Platz, den du festlegst (Standard 100 GB), führt der Agent `disk free --yes` im Hintergrund aus, höchstens alle sechs Stunden, mit einer Mitteilung über die freigegebenen GB. In der Mac-App: Deploy → Speicher freigeben. Wird der Mac eher langsam als voll, siehe [eine Lastbremse für Agenten, die den Mac aufhängen](https://deploycenter.app/de/anleitungen/mac-haengt-wenn-agenten-zusammen-bauen/).

## 5. Alte Git-Worktrees

Parallele Sessions hinterlassen Worktrees, jede mit eigenem `node_modules` und eigener Build-Ausgabe. `deploys clean` gibt diesen Platz in den Git-Repos unter einem Ordner frei, den du nennst, oder unter den `roots` in `clean.json`.

```
deploys clean --root ~/Code                 # was ginge und wie viel Platz; löscht nichts
deploys clean --root ~/Code --yes           # Build-Ausgabe in Worktrees, 2 Tage unberührt
deploys clean --worktrees --docker --yes    # auch gemergte Worktrees und Dockers alter Build-Cache
deploys clean schedule on --min-free 60     # täglich um 04:30, wenn weniger als 60 GB frei sind
```

Build-Ausgabe (`node_modules`, `.next`, `dist`, `target` und Ähnliches) geht nur, wenn Git den Ordner ignoriert und keine Datei darin verfolgt; `npm install` bringt sie zurück. Mit `--worktrees` geht ein ganzer Worktree, wenn er keine offene Änderung hat und alles darauf schon in `origin/main` ist; sein Branch bleibt. Der Haupt-Checkout wird nie angefasst, ebenso wenig ein Worktree, der in den letzten zwei Tagen benutzt wurde (`--days`).

Damit neue Worktrees gar nicht erst groß werden, gibt `deploys worktree-deps` einem frischen Worktree das `node_modules` des Haupt-Checkouts als APFS-Klon, wenn jede Lockfile Byte für Byte gleich ist: sofort und ohne zusätzlichen Platz, bis sich eine Datei ändert. Als SessionStart-Hook von Claude Code läuft es für jede neue Session; es bleibt still, außer es hat geklont, und lässt den Hook nie scheitern.

```
deploys worktree-deps ../shop-web-fix-cart   # node_modules aus dem Haupt-Checkout klonen (macOS)
deploys worktree-deps --hook                 # dasselbe aus einem SessionStart-Hook
```

## Fragen

### Kann es meine Arbeit löschen?

`disk free` räumt nur Caches und Build-Ausgaben, die wiederkommen. Alte Worktrees zu entfernen ist ein eigener Schritt, und sie behalten ihre Änderungen in einem Backup-Ref und ihre ignorierten Dateien wie `.env` in einem Backup-Ordner; Scratch-Ordner mit nicht gepushter git-Arbeit werden nie entfernt.

### Warum ändert sich die Größe nach dedupe nicht?

`du` zählt Dateien, die APFS als Klone teilt, jeweils einmal, also kann eine Kategorie so groß aussehen wie vorher, während der freie Platz wächst.

### Läuft es von selbst?

Erst nach `deploys disk schedule on --yes`, und dann nur, was wiederkommt. Docker-Volumes, iPhone-Backups und der Papierkorb gehören nie zum automatischen Lauf.
