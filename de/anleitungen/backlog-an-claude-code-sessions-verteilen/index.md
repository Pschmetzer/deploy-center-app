<!-- https://deploycenter.app/de/anleitungen/backlog-an-claude-code-sessions-verteilen/ · 2026-12-30 · made by scripts/build-docs.py -->

# Dein Backlog gebündelt an Claude-Code-Sessions verteilen

`deploys dispatch` liest die Ideen- und Backlog-Listen deiner Repos, macht aus den offenen Aufgaben eine Warteschlange und gibt sie an Claude-Code-Sessions, je 1 bis 3 Aufgaben eines Repos. Ansehen kostet nichts und startet nichts. Sessions starten nur mit `tick --yes`, `start --yes` oder nachdem du den Zeitplan eingeschaltet hast. Nichts wird gemergt oder deployt.

## 1. Die Warteschlange ansehen

Deploy Center sucht in jedem Repo von `deploys repos` nach `IDEEN*.md`, `IDEAS*.md`, `BACKLOG*.md`, `TODO*.md` und `ROADMAP*.md`, oben und in `docs/`, so wie sie auf dem Standard-Branch von origin stehen. Eine Aufgabe ist eine Listenzeile, die nicht erledigt ist.

```
deploys dispatch                      # die Warteschlange: jede offene Aufgabe und wo sie liefe
deploys dispatch list --repo acme/shop
```

Für ein Repo mit drei offenen und einer abgehakten Aufgabe steht da (die Ausgabe ist englisch):

```
3 queued (1 on this Mac, 2 in the cloud), 0 left out
acme/shop
  cloud  0426598819  Fix the footer links on small screens
  cloud  3056732948  Add a sitemap for the blog pages
  mac    3954911578  Widget for the iOS app shows stale data
```

## 2. Eine Aufgabenliste planen, ohne etwas zu starten

Du hast eine Liste, die noch in keinem Backlog steht? `plan` sortiert sie in 1 bis 3 Bündel verwandter Aufgaben, schlägt je ein Modell vor und schreibt einen fertigen Auftrag für die Session. Es schreibt nur Text: Nichts wird gestartet, gesendet oder als Zustand gespeichert.

```
deploys dispatch plan aufgaben.md --repo acme/shop --out briefs
deploys dispatch plan --task "Footer reparieren" --task "Sitemap ergänzen"
```

## 3. Starten, einmal oder nach Zeitplan

`--dry-run` zeigt, was jetzt rausginge. `tick --yes` startet so viele Bündel, wie Platz ist. `schedule on` tut das alle 10 Minuten; das Einschalten ist deine Zustimmung.

```
deploys dispatch tick --yes --dry-run    # was starten würde
deploys dispatch tick --yes              # starten
deploys dispatch schedule on             # alle 10 Minuten (schedule off beendet es)
deploys dispatch status                  # was läuft und wie viel Platz ist
```

Eigene Aufgaben außerhalb eines Backlogs gehen sofort raus, vor dem Backlog:

```
deploys dispatch start --repo acme/shop --yes "Footer reparieren" "Sitemap ergänzen"
```

## 4. Wo eine Session läuft

Standardmäßig in der Cloud, auf deine gespeicherten Claude-Konten nach deren Restkontingent verteilt, oder über eine Routine von `deploys tasks`. Führ einmal `deploys dispatch approve` im Terminal aus, damit Claude im Startordner arbeiten darf.

Auf dem Mac läuft nur, was ihn braucht: eine Aufgabe, die Xcode, einen Simulator, Swift, eine Mac-App oder eine lokale Datenbank nennt, ein Repo ohne GitHub-Remote oder eine App-Datei in einem Repo, das den Mac braucht. Lokale Sessions laufen ohne Oberfläche in einem neuen Worktree, nur solange der Lastschutz grün ist, höchstens 2 zugleich. Eine Cloud-Session klont von GitHub und sieht nur, was gepusht ist.

Grenzen änderst du mit `deploys dispatch set`: 3 Aufgaben je Session (`perSession`, höchstens 10), 25 Cloud-Sessions zugleich (`cloudMax`), 2 auf dem Mac (`localMax`), 6 Stunden, bis eine unfertige Aufgabe wieder rausgehen darf (`ttlHours`), Modell Sonnet.

## Was nicht gestartet wird

- Zeilen, die die Liste als erledigt oder abgelehnt führt: `[x]`, ✅, durchgestrichen, `[rejected]`, ein Abschnitt „Done“ oder „Erledigt“, Archiv-Dateien.
- Aufgaben, deren Marker `[dc-task:…]` in einem Commit auf dem Standard-Branch steht oder die ein offener Pull Request hat.
- Schon vergebene Aufgaben. Ist die Session gescheitert, wartet die Aufgabe eine Stunde.
- Alles eines Repos, solange GitHub die Pull Requests nicht liefert, damit nichts doppelt gebaut wird.
- Lokale Aufgaben, solange der Lastschutz nicht grün ist.

Was in einer Liste oben steht, geht zuerst raus, und die Repos wechseln sich ab. Setz also Wichtiges nach oben.

## Warum Bündel statt einer Session je Aufgabe

Jede Session muss erst das Repo klonen und verstehen. Drei Aufgaben in einer Session zahlen das einmal, enden in einem Pull Request, den du einmal prüfst, und belegen einen Platz statt drei. Ein Bündel gehört immer zu einem Repo. Erlaubt dein Konto nur wenige Sessions zugleich, erhöh `perSession`.

## Fragen

### Kann es selbst deployen oder mergen?

Nein. Eine Session öffnet einen Pull Request. deploys dispatch merged und deployt nie und sagt jeder Session, es auch nicht zu tun.

### Kostet das Ansehen der Warteschlange etwas?

Nein. list, plan, status und --dry-run starten keine Claude-Session.

### Woher weiß es, dass eine Aufgabe fertig ist?

Die Session schreibt den Marker [dc-task:…] der Aufgabe in Commits und Pull Request und hakt sie in der Backlog-Datei ab. Deploy Center prüft Standard-Branch und offene Pull Requests, bevor etwas rausgeht.

### Wo liegen die Einstellungen?

In dispatch.json im Konfigurationsordner, nur für deinen Benutzer lesbar. Was rausging, steht daneben in dispatch-state.json.
