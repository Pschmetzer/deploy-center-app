<!-- https://deploycenter.app/de/anleitungen/node-versionen-sicherheitswarnungen-und-abhaengigkeiten/ · 2026-12-30 · made by scripts/build-docs.py -->

# Node-Versionen, Sicherheitswarnungen und Abhängigkeiten, über alle Repos

Drei reine Lese-Befehle sehen sich die Abhängigkeiten aller Repos deiner Projekte auf einmal an. `deploys runtimes` zeigt die Node.js- oder Python-Version, die jedes Repo festlegt, und wann ihr Support endet. `deploys vulns` listet die offenen Dependabot-Sicherheitswarnungen, die schlimmsten zuerst. `deploys deps-drift` zeigt die npm-Pakete, die deine Repos in verschiedenen Hauptversionen nutzen. Keiner davon ändert etwas.

## 1. Aufrufen

```
deploys runtimes                 # Node- und Python-Versionen und ihr Support-Ende
deploys vulns --min high         # offene Dependabot-Warnungen, high und critical
deploys deps-drift               # npm-Pakete in verschiedenen Hauptversionen
deploys deps-drift --package react
```

Die Antworten sehen so aus (erfundene Repos und Warnungen; die Ausgabe ist englisch):

```
Runtimes, ended first:
  vercel:shop-web  Node 18 (.nvmrc: 18)  SUPPORT ENDED 2025-04-30, 227 days ago
  render:shop-api  Node 22 (package.json: >=22)  until 2027-04-30
  netlify:docs-web  no version pinned in acme/docs
```

```
Open security alerts, worst first:
  acme/shop  1 high, 2 medium, oldest 34 days
    projects: vercel:shop-web, render:shop-api
    high  undici → 6.21.1  Unbounded memory use on large responses
    medium  cookie → 0.7.0  Out-of-bounds characters in cookie name
Merge the Dependabot pull requests or update the packages; nothing was changed here.
```

```
Packages on more than one major version, the widest spread first:
  react  newest 19
    19  acme/shop  (^19.0.0)
    18  acme/docs, acme/admin  (^18.2.0, 18.3.1)
```

## 2. Woher die Antworten kommen

- **Laufzeiten**: die erste von `.nvmrc`, `.node-version`, `engines.node` in `package.json`, `.tool-versions`, `.python-version` und `runtime.txt` auf dem Standard-Branch, verglichen mit den Support-Enden von Node.js und Python. Einen Tag behalten; `--refresh` fragt neu. Innerhalb von `--warn` Tagen (90) ist eine Warnung.
- **Sicherheitswarnungen**: die offenen Dependabot-Warnungen des Repos: wie viele je Schwere, die Pakete, die Version mit dem Fix, wo es eine gibt, und seit wann die älteste offen ist. Ein Repo mit ausgeschalteten Dependabot-Warnungen wird als nicht lesbar genannt.
- **Drift**: `package.json` auf jedem Standard-Branch, ein Versionsbereich auf seine Hauptversion gekürzt (`^18.2.0` ist 18; 0.x behält die Nebenversion). Gezeigt wird jedes Paket, das zwei oder mehr Repos in mehr als einer Hauptversion nutzen.

## 3. Was zu tun ist

Eine Laufzeit ohne Support bekommt keine Sicherheitsfixes mehr: Stell das Repo auf eine unterstützte Version um und setz dieselbe Version in den Einstellungen des Anbieters, wo es eine gibt. Zu offenen Warnungen wartet meist ein Dependabot-Pull-Request; merge ihn oder aktualisiere das Paket. `deploys bot-prs` listet die offenen Dependabot- und Renovate-Pull-Requests jedes Repos mit ihrem Alter und ob ihre Checks grün, rot oder noch offen sind: Die grünen sind die schnellen Gewinne (`--stale 14` markiert die, die länger als 14 Tage offen sind; vorgegeben sind 30). Drift ist an sich nicht falsch, aber eine Bibliothek in drei Hauptversionen über die Repos heißt drei Upgrade-Wege: Bring die älteste zuerst nach vorn. Jede Änderung geht mit einem Deploy live, den du selbst startest; [vor dem Deploy prüfen](https://deploycenter.app/de/anleitungen/vor-dem-deploy-pruefen/) zeigt, was rausginge.

## 4. In der Mac-App und für Agenten

Die Mac-App hat die Karten „Laufzeiten“ und „Sicherheitswarnungen“ unter Einstellungen → Repos & Sicherheitslücken und „Bot-Pull-Requests“ unter Einstellungen → Pull Requests, und die Befehlspalette hat „Abhängigkeits-Drift kopieren (Markdown)“. Ein KI-Agent mit dem [MCP-Server](https://deploycenter.app/de/docs/integrations/mcp/) fragt mit `deploys_runtimes`, `deploys_vulns`, `deploys_deps_drift` und `deploys_bot_prs`.

## Fragen

### Aktualisieren oder verwerfen diese Befehle etwas?

Nein. Sie lesen Dateien und Warnungen auf GitHub und zeigen an. Nichts wird aktualisiert, keine Warnung verworfen, und nichts startet einen Build, einen Deploy oder einen Rollback ohne Klick oder einen Befehl mit `--yes`.

### Was brauchen sie?

Die GitHub-Kommandozeile `gh`, angemeldet, mit Zugriff auf die Repos. Sicherheitswarnungen brauchen eingeschaltete Dependabot-Warnungen im Repo.

### Ein Repo legt keine Version fest. Ist das ein Problem?

Dann wählt der Anbieter eine, und die kann sich unter dir ändern. Leg sie mit `.nvmrc` oder `engines.node` fest.

### Welche Paketmanager liest deps-drift?

npms `package.json`, die auch pnpm und Yarn nutzen. Versionen mit `workspace:`, `file:`, git und `latest` bleiben draußen.
