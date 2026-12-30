<!-- https://deploycenter.app/de/anleitungen/deploy-warteschlange/ · 2026-12-30 · made by scripts/build-docs.py -->

# Deine Deploy-Warteschlange: gemergt, aber nicht live

Bei abgeschaltetem Auto-Deploy ist deine Deploy-Warteschlange alles, was gemergt, aber nicht live ist. `deploys changed` listet sie je Projekt, `deploys plan` ergänzt eine Schätzung pro Build, und `deploys deploy-changed --yes` startet sie. Ohne `--yes` oder einen Klick startet nichts.

## 1. Zwei Warteschlangen, nicht eine

Das Wort meint zwei verschiedene Dinge:

- **Die Build-Warteschlange des Anbieters**: Builds, die auf einen freien Build-Platz bei Vercel, Netlify, Render oder Cloudflare warten. Wie viele gleichzeitig laufen, hängt von deinem Tarif ab. Siehe [Build-Minuten und Build-Queue](https://deploycenter.app/de/anleitungen/build-minuten-sparen/#queue) und für das monatliche Build-Limit bei Cloudflare Pages [diese Anleitung](https://deploycenter.app/de/anleitungen/cloudflare-pages-builds-stoppen/).
- **Deine Warteschlange an Änderungen**: auf GitHub gemergte Commits und Pull Requests, die noch kein Deploy ausgeliefert hat. Diese kannst du steuern, und diese zeigt Deploy Center.

## 2. Sieh, was wartet

```
deploys changed                 # Commits und PRs je Projekt, die gemergt und nicht live sind
deploys explain web             # warum ein Projekt als geändert zählt oder nicht
deploys diff web                # die Commits und Dateien zwischen live und Branch, dazu der Vergleichslink auf GitHub
deploys notes web               # dasselbe als Release Notes (Markdown)
deploys waiting --out waiting.md   # alles, was gemergt und nicht live ist, als ein Markdown-Bericht, das riskanteste zuerst
```

`deploys waiting` schreibt einen Bericht zum Einfügen in einen Chat oder ein Ticket: je Projekt die Commits, das Risiko und die Pull Requests. Ohne `--out` gibt es ihn aus.

`deploys plan` gibt dieselbe Liste mit einer Schätzung pro Build und der Summe aus. Es startet nichts:

```
deploys plan --when-green --since 1d
```

## 3. Starte sie bewusst

```
deploys deploy-changed              # zeigt die Liste, startet nichts
deploys deploy-changed --yes        # startet einen Deploy je Projekt mit Änderungen
deploys deploy-changed --when-green --yes   # nur Commits, deren CI bestanden hat
```

Mehrere Projekte starten nicht alle gleichzeitig. Die Einstellung **Builds gleichzeitig** steht standardmäßig auf 2: Zehn Projekte starten zwei Builds, dann die nächsten zwei. Die Einstellung findest du in den Einstellungen, siehe [die Einstellungsreferenz](https://deploycenter.app/de/docs/settings/).

## 4. Beobachten und abbrechen

```
deploys status                  # was gerade baut und was zuletzt fehlschlug
deploys watch web --timeout 30m # den neuesten Deploy verfolgen, bis live oder fehlgeschlagen
deploys cancel web              # einen laufenden Build stoppen, bei jedem Anbieter
```

In der App lässt das Stoppen eines noch wartenden Deploys den nächsten starten und zählt ihn in der Zusammenfassung des Laufs als abgebrochen.

**Grenze.** `cancel` stoppt einen Build, den Deploy Center laufen sieht. Einen Build, den ein anderes Werkzeug oder ein Git-Push gestartet hat, zeigt `deploys triggers`; den stoppst du bei deinem Anbieter.

## Fragen

### Startet `deploy-changed` von selbst einen Deploy?

Nein. Ohne `--yes` zeigt es nur die Liste. Nichts startet einen Build, einen Deploy oder einen Rollback ohne Klick oder einen Befehl mit `--yes`.

### Warum fehlt ein Projekt in der Liste?

Führe `deploys explain <project>` aus. Es sagt, warum ein Projekt als geändert zählt oder nicht, zum Beispiel weil es mit `deploys ignore` ausgenommen wurde.

### Kann ich ein Projekt aus der Warteschlange heraushalten?

Ja. `deploys ignore my-project` lässt es bei `changed` und `deploy-changed` weg.

### Ist das dasselbe wie die Build-Queue meines Anbieters?

Nein. In der Queue des Anbieters liegen Builds, die schon gestartet wurden. Die Liste von Deploy Center enthält Änderungen, die noch nicht gestartet sind, du entscheidest also, wann sie in die Queue des Anbieters kommen.
