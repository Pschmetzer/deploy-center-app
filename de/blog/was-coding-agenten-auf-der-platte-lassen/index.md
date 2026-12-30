<!-- https://deploycenter.app/de/blog/was-coding-agenten-auf-der-platte-lassen/ · 2026-12-30 · made by scripts/build-docs.py -->

# Was Coding-Agenten auf der Platte lassen

Jede parallele Agenten-Sitzung bekommt einen Git-Worktree, installiert ihre Pakete und baut, und der Ordner bleibt, wenn die Sitzung endet. Dazu Dockers Build-Cache und die Paket-Caches, und ein Mac ist in einer Woche voll. Das meiste kommt mit der nächsten Installation zurück; manches hält Daten. Deploy Center räumt die erste Art mit einem Befehl und lässt die zweite einem Klick oder `--yes`.

## Eine Sitzung, ein Worktree, ein node_modules

Ein Agent, der parallel zu anderen arbeitet, bekommt einen eigenen Git-Worktree, damit zwei Sitzungen nie dieselben Dateien bearbeiten. Jeder Worktree installiert dann seine Pakete und baut: `node_modules`, `.next`, `.turbo`, `dist`, `target`. Der Worktree eines Webprojekts hält nach einem Build leicht ein Gigabyte oder mehr. Zehn Sitzungen am Tag, eine Woche lang, und die Worktrees allein brauchen mehr als die Projekte je brauchten. Endet die Sitzung, bleibt der Ordner.

## Und der Rest

Um die Worktrees herum wachsen die Caches, die jedes Werkzeug hält: Dockers Build-Cache und alte Images, die Caches von npm, pnpm, Yarn und Homebrew, Xcodes DerivedData und Simulatoren, Modelle in `~/.cache`. Claude Code legt seine Verläufe in `~/.claude/projects` ab und entfernt sie nach 30 Tagen selbst. Nichts davon ist ein Leck; jedes Werkzeug behält, was seinen nächsten Lauf schneller macht. Nur rechnet es niemand zusammen.

```
deploys disk                 # wohin der Platz ging, je Kategorie
deploys clean                # Build-Ausgabe alter Worktrees: der Bericht
deploys clean --worktrees    # auch gemergte Worktrees ohne Änderungen
```

## Was wiederkommt und was nicht

Die Grenze, auf die es ankommt, ist nicht alt oder neu, sondern ob die nächste Installation oder der nächste Build es zurückbringt. Build-Ausgabe in einem Worktree, den zwei Tage niemand angefasst hat, kommt mit `npm install` zurück. Ein Worktree, dessen Branch gemergt ist und der keine offene Änderung hat, liegt schon auf GitHub. Ein Paket-Cache füllt sich bei der nächsten Installation neu. Das darf ohne viel Fragen gehen. Ein Docker-Volume hält eine Datenbank. Ein iPhone-Backup, ein Xcode-Archiv, ein trainiertes Modell oder ein ungemergter Branch ist Arbeit, die dir fehlen würde. Das geht nur, wenn du es sagst, eins nach dem anderen, mit Plan vorab.

```
deploys disk free            # der Plan; löscht nichts
deploys disk free --yes      # nur, was von selbst wiederkommt
deploys disk schedule on --min-free 100 --yes   # unter 100 GB frei, von selbst
```

`deploys disk free --yes` führt nur Schritte aus der ersten Gruppe aus: `deploys clean --docker` für alte Worktrees und Dockers Build-Cache, die Paket-Caches, alte DerivedData, nicht mehr verfügbare Simulatoren. Alles aus der zweiten Gruppe ist ein eigener Befehl `deploys disk clear …`, der ohne `--yes` seinen Plan zeigt. Unter macOS kann ein Worktree, dessen `node_modules` eine volle Kopie ist, während seine Lockfiles denen des Haupt-Checkouts gleichen, die Pakete des Haupt-Checkouts als APFS-Klon teilen.

## Was es nicht tut

Es fasst nie den Haupt-Checkout eines Repos an, keinen Worktree, der in den letzten zwei Tagen geändert wurde, und nichts, was git verfolgt. Es leert den Papierkorb nicht; was ein clear-Befehl dorthin gelegt hat, macht erst Platz, wenn du ihn leerst. Und der automatische Lauf ist aus, bis du ihn mit einer Grenze für freien Platz einschaltest, die du wählst. Die Schritte stehen in der Anleitung, [Speicherplatz auf dem Entwickler-Mac freizugeben](https://deploycenter.app/de/anleitungen/speicherplatz-auf-dem-entwickler-mac-freigeben/), und der [Vergleich mit den Speicher-Einstellungen und Befehlen von Hand](https://deploycenter.app/de/vergleich/speicherplatz-auf-dem-mac-freigeben-vergleich/) zeigt, wo was passt.

## Fragen

### Löscht deploys clean einen Worktree, den ein Agent noch benutzt?

Nein. Ein Worktree, der in den letzten zwei Tagen geändert wurde (`--days`), bleibt, und mit `--worktrees` gehen nur gemergte Worktrees ohne offene Änderungen, per `git worktree remove` ohne Force.

### Löscht es Claude-Code-Verläufe?

Nein. Claude Code entfernt sie selbst nach 30 Tagen; `cleanupPeriodDays` in `~/.claude/settings.json` setzt weniger.

### Kann es jede Nacht laufen?

Ja, sobald du es einschaltest: `deploys disk schedule on --yes` räumt unter der Grenze, die du setzt, oder `deploys clean schedule on` räumt die Worktrees täglich um 04:30.
