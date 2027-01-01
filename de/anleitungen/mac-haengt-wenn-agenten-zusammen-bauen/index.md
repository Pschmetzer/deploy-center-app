<!-- https://deploycenter.app/de/anleitungen/mac-haengt-wenn-agenten-zusammen-bauen/ · 2026-12-30 · made by scripts/build-docs.py -->

# Eine Lastbremse, wenn Claude-Code-Agenten deinen Mac lahmlegen

Setze eine Bremse vor schwere Befehle. `deploys perf gate -- npm run verify` startet den Befehl, wenn Speicherdruck, Swappen und Last Platz lassen, spätestens nach 2 Minuten, und ein Claude-Code-Hook macht dasselbe für jeden Befehl eines Agenten. Nichts wird beendet; Befehle warten.

Viele Claude-Code-Sitzungen auf einem Mac gehen gut, bis ein Dutzend davon im selben Moment `tsc`, `vitest` oder `next build` startet. Der Speicher läuft voll, macOS fängt an zu swappen, und der ganze Mac hängt, auch die Sitzungen, die du gerade beobachtest. Die Ursache ist nicht ein Build, sondern alle gleichzeitig.

## 1. Sieh, wie voll der Mac ist

`deploys perf status` gibt eine Stufe aus, die Gründe und die größten Prozessgruppen (Claude-Code-Sitzungen, MCP-Server, Checks und Builds, Dev-Server, Xcode, Chrome, Docker). Der Befehl liest nur.

```
deploys perf status
deploys perf status --json   # dasselbe für Skripte
```

Grün heißt: Speicherdruck normal, nichts swappt, Last unter einem Prozess pro Kern. Gelb heißt ausgelastet. Rot heißt überlastet: kritischer Speicherdruck, Swap fast voll und weiter wachsend oder sehr hohe Last.

## 2. Schwere Befehle warten lassen

Die Bremse hält einen Befehl zurück, bis Platz ist, höchstens 2 Minuten, und startet ihn dann:

```
deploys perf gate -- npm run verify
```

Ein Befehl startet, wenn der Speicherdruck normal ist (oder auf „warn“ mit wenig Swappen), die Last unter 1 pro Kern liegt (jetzt oder über fünf Minuten), weniger schwere Checks laufen als erlaubt und der letzte Start durch die Bremse mindestens 20 Sekunden zurückliegt. So ist der neue Prozess sichtbar, bevor der nächste startet. Eine Wartezeit dauert höchstens 2 Minuten, auch mit längerem `--max-wait`; dann startet der Befehl. Abgelehnt (Exit-Code 75) wird er nur, solange macOS kritischen Speicherdruck meldet, und nicht mit `--fail-open`. Versagt die Bremse selbst, läuft der Befehl.

## 3. Claude Code die Bremse nutzen lassen

Ein `PreToolUse`-Hook für das Bash-Werkzeug erkennt schwere Befehle wie `tsc`, `vitest`, `eslint`, `next build`, `npm run verify` oder `docker build` und lässt leichte sofort durch. Ein schwerer wartet auf Platz, höchstens 2 Minuten. Nur bei kritischem Speicherdruck startet er nicht, und Claude bekommt den Hinweis, zu warten oder eine Cloud-Sitzung zu nutzen.

```
deploys perf hook    # gibt den Eintrag für ~/.claude/settings.json aus; geändert wird nichts
```

Kopiere `perf-gate.sh` aus dem Ordner `hooks` des Plugins nach `~/.claude/hooks/` und trage den ausgegebenen Eintrag unter `hooks.PreToolUse` ein. `DEPLOYS_PERF_GATE=0` schaltet den Hook für eine Sitzung aus.

**Abwägungen.** Die Bremse macht den zweiten und dritten Build absichtlich langsamer. Sie beendet nie eine laufende Sitzung und macht keinen einzelnen Build schneller. Ist ein Mac den ganzen Tag rot, lass weniger Sitzungen laufen oder verlege einige in die Cloud.

## 4. Sitzungen, die den Mac nicht brauchen, in die Cloud verlegen

`deploys cloud-fit` zeigt die Claude-Code-Sitzungen auf diesem Mac, die nichts von ihm brauchen: kein Xcode, keinen Simulator, keine lokale Datenbank, und ein GitHub-Remote. Der Befehl liest nur. Eine Cloud-Sitzung sieht nur, was gepusht ist, also erst committen und pushen. Dann bittest du sie umzuziehen:

```
deploys cloud-fit          # welche Sitzungen in der Cloud laufen könnten
deploys cloud-move         # auflisten, mit dem, was noch zu committen oder pushen ist
deploys cloud-move --yes   # bitten, zu committen, zu pushen und umzuziehen
```

`cloud-move` erreicht Sitzungen der Claude-Desktop-App, in denen das Deploy-Center-Plugin mit Sitzungssteuerung läuft. Jede bekommt die Nachricht einmal; Commit, Push und Umzug macht die Sitzung selbst. Von außen wird nichts beendet oder gepusht.

## In der Mac-App

[Deploy Center](https://deploycenter.app/de/) zeigt dieselbe Stufe als grünen, gelben oder roten Punkt in der Menüleiste und neben den Build-Kosten. Ein Klick öffnet den Grund und die größten Verbraucher.

## Fragen

### Hält die Bremse meine Agenten an?

Nein. Sie hält einen schweren Befehl zurück, bis Platz ist, höchstens 2 Minuten, und startet ihn dann. Eine laufende Sitzung beendet sie nie.

### Was ist ein schwerer Befehl?

Ein Test, eine Typprüfung, ein Lint, ein Build oder ein Docker-Build wie tsc, vitest, eslint, next build, npm run verify oder docker build, als eigener Befehl ausgeführt. grep tsc ist nicht schwer.

### Was, wenn der Mac überlastet bleibt?

Nach 2 Minuten startet der Befehl trotzdem. Abgelehnt (Exit-Code 75) wird er nur, solange macOS kritischen Speicherdruck meldet, und nicht mit --fail-open.

### Braucht das einen Server oder ein Konto?

Nein. Sie liest Speicherdruck, Swap und Last des Kernels auf deinem eigenen Mac.
