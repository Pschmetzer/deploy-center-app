<!-- https://deploycenter.app/de/anleitungen/claude-code-sessions-im-blick/ · 2026-12-30 · made by scripts/build-docs.py -->

# Viele Claude-Code-Sessions gleichzeitig im Blick behalten

Zwanzig oder dreißig Claude-Code-Sessions gleichzeitig sind in Ordnung; schwer ist zu wissen, welche dich braucht. Drei Befehle von Deploy Center sagen es dir, und keiner schließt eine Session von selbst.

- `deploys sessions` liest GitHub für deine Cloud-Sessions: gemergt, offen, wartend auf einen Pull Request, hängend oder gepusht ohne einen
- `deploys control list` zeigt die Sessions auf diesem Mac, die hängen, nach einem Zug auf dich warten oder eine Berechtigungsfrage stellen
- `deploys local-sessions` findet Zwillinge und ruhende

## 1. Cloud-Sessions

```
deploys sessions add example-org/shop   # die claude/-Branches eines Repos beobachten
deploys sessions                       # gemergt, offen, wartend, hängend, gepusht: die letzten 6 Stunden
deploys sessions --summary             # heute: gestartet, mit Pull Request, gemergt, live
```

Eine Session gilt als wartend, wenn ihr Pull Request seit ein paar Minuten offen ist, und als hängend, wenn sich ihr Branch eine Weile nicht geändert hat; beide Zeiten sind Einstellungen (`deploys sessions set wait|idle`). Die beobachteten Repos und Einstellungen stehen in `sessions.json`.

## 2. Sessions auf diesem Mac

```
deploys control list                   # Sessions auf diesem Mac: hängend, wartend auf dich, fragend (?)
deploys control watch --every 5        # dieselbe Liste alle paar Sekunden neu
deploys control alert --waiting-min 30 # eine Mitteilung, wenn ein beendeter Zug auf dich wartet
```

Eine Session, die auf deine Antwort auf eine Berechtigungsfrage wartet, ist mit `?` markiert; Deploy Center beantwortet sie nie für dich. `deploys control send` hinterlegt eine Nachricht für den nächsten Schritt einer Session.

## 3. Zwillinge und ruhende

```
deploys local-sessions                 # jede Session: Ruhezeit, CPU, RAM, Zwillinge, gemeinsam gestartete Aufgaben
deploys local-sessions stop 4242       # was das Beenden dieser Session täte
deploys desktop-sessions today         # die heute beendeten Desktop-Sessions mit ihren Pull Requests
```

Zwei Sessions mit demselben Titel sind wahrscheinlich dieselbe Aufgabe, zweimal gestartet; viele Aufgaben, im selben Moment auf einem Repo gestartet, hätten eine Session nacheinander abarbeiten können. Beenden braucht `--yes`, und das Transkript bleibt.

## 4. In der App und für Agenten

Die Mac-App zeigt die heute beendeten Desktop-Sessions in der Leiste „Heute erledigt“ oben im Hauptfenster. Ein KI-Agent mit dem [MCP-Server](https://deploycenter.app/de/docs/integrations/mcp/) liest sie mit `deploys_sessions`, `deploys_control_list` und `deploys_local_sessions`. Mehr in der [Doku zum Session-Zähler](https://deploycenter.app/de/docs/local-sessions/).

## Fragen

### Begrenzt Deploy Center, wie viele Sessions ich laufen lasse?

Nein. Es zählt und nennt, was dich braucht; wie viele Sessions laufen, entscheidest du.

### Beantwortet es Berechtigungsfragen für mich?

Nie. Es markiert sie und kann eine Mitteilung schicken, wenn eine Frage eine Weile offen ist (`--asking-min`).

### Was braucht die Cloud-Ansicht?

Die GitHub-CLI, angemeldet, und die mit `deploys sessions add` hinzugefügten Repos. Sie liest nur Branches und Pull Requests.
