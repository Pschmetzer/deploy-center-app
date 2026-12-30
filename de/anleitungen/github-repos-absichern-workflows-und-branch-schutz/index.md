<!-- https://deploycenter.app/de/anleitungen/github-repos-absichern-workflows-und-branch-schutz/ · 2026-12-30 · made by scripts/build-docs.py -->

# GitHub-Repos absichern: riskante Workflows und ungeschützte Branches

Zwei Befehle, die nur lesen. `deploys actions-audit` liest die GitHub-Actions-Workflows jedes Repos deiner Projekte und meldet `permissions: write-all`, `pull_request_target`, das Pull-Request-Code ausführt, und Event-Text direkt in einem `run:`-Skript. `deploys branch-protection` sagt, ob der Standard-Branch geschützt ist, von dem die Produktion deployt. Keiner ändert etwas auf GitHub.

## 1. Aufrufen

```
deploys actions-audit
deploys branch-protection
deploys actions-audit --repo acme/shop
deploys branch-protection --json
deploys repo-hygiene
deploys scan-alerts
deploys repo-check               # alle sieben Repo-Checks in einem Lauf
```

Ohne `--repo` prüfen sie das GitHub-Repo jedes Projekts. Bei einem Problem oder einem ungeschützten Branch enden sie mit Exit 1, passen also in ein Skript; `--exit-zero` behält 0.

## 2. Riskante Workflows

`deploys actions-audit` liest je Repo bis zu 30 Dateien in `.github/workflows` mit `gh` und durchsucht sie Zeile für Zeile (erfundene Repos; die Ausgabe ist englisch):

```
GitHub Actions workflows, most problems first: 2 problems, 3 warnings
  acme/shop  4 workflows, 2 problems, 2 warnings
    label.yml
      PROBLEM  pull_request_target checks out the pull request code: it runs with the repo secrets
      PROBLEM  untrusted ${{github.event.pull_request.title}} in a run: script (pass it through env:)
      warning  no permissions: block: the token gets the repo default (often write)
    deploy.yml
      warning  some-org/setup-tool@v2 is not pinned to a commit
  acme/docs  1 workflows, 0 problems, 1 warnings
```

- **write-all**: Der Token des Workflows darf alles im Repo schreiben. Fordere stattdessen die Rechte an, die ein Job braucht.
- **pull_request_target mit Checkout des Pull Requests**, der „Pwn-Request“: Code aus dem Pull Request eines Fremden läuft mit den Secrets des Repos.
- **Event-Text in einem `run:`-Skript**: Den Titel eines Issues oder Pull Requests, einen Branch-Namen oder eine Commit-Nachricht schreibt, wer ihn angelegt hat, und in einem Skript kann er Shell-Befehle ausführen. Reich ihn über `env:` durch und setz die Variable in Anführungszeichen.
- Warnungen: eine Datei ohne `permissions:` (der Token bekommt die Vorgabe des Repos, oft Schreibrecht) und Actions von Dritten, die nicht auf einen Commit-SHA gepinnt sind. `actions/*` und `github/*` bleiben draußen.

Die Funde einer Datei werden behalten, solange sich ihr Inhalt nicht ändert; ein zweiter Lauf ist also schnell.

## 3. Ungeschützte Branches

`deploys branch-protection` liest den klassischen Branch-Schutz und die Rulesets, die für den Standard-Branch gelten:

```
Default branches of the repos, unprotected first:
  acme/docs  main  UNPROTECTED  (docs-site)
    https://github.com/acme/docs/settings/branches
  acme/api  main  protected  (api)
    note  no status check required
  acme/shop  main  protected: pull request and checks required  (shop-web)
```

**Ungeschützt** heißt: Wer pushen darf, kann den Branch, von dem die Produktion deployt, per Force-Push überschreiben oder löschen. Ein geschützter Branch ohne nötigen Pull Request oder Status-Check ist ein Hinweis. Wo nur ein Admin die klassischen Einstellungen lesen darf, lautet die Antwort „unknown“ statt einer Vermutung. Im kostenlosen Plan lassen sich Branches privater Repos nicht schützen.

Beheb es auf GitHub mit einer Branch-Regel oder einem Ruleset: Verlang einen Pull Request und die Checks, die bestehen müssen, und sperr Force-Pushes und Löschen. Ein nötiger Check passt gut zu [nur bei grünem CI deployen](https://deploycenter.app/de/anleitungen/nur-bei-gruenem-ci-deployen/).

`deploys repo-hygiene` ergänzt die Dateien, die jedes Repo haben sollte: ein README, CODEOWNERS (wer was prüft), eine Dependabot- oder Renovate-Konfiguration (Abhängigkeiten, die sich selbst aktualisieren) und eine .gitignore, bei öffentlichen Repos außerdem eine LICENSE (ohne sie darf niemand den Code nutzen) und eine SECURITY.md (wohin man eine Lücke meldet). Archivierte Repos bleiben draußen; die Repos, denen am meisten fehlt, kommen zuerst.

`deploys scan-alerts` listet die offenen Secret-Scanning- und Code-Scanning-Warnungen jedes Repos. Bei einem geleakten Secret behält es nur den Typ, das Datum, ob GitHub es noch für gültig hält, und den Link: Das Secret selbst erreicht nie dein Terminal oder ein Log. Ein geleaktes Secret bleibt ein Problem, bis es beim Aussteller getauscht ist, nicht nur aus dem Code entfernt, denn der alte Wert bleibt in der Git-Historie. Code-Warnungen kommen mit Regel, Schweregrad und Datei; kritische und hohe lassen den Befehl mit Exit 1 enden.

`deploys repo-check` führt all das nebeneinander aus, zusammen mit `deploys vulns`, `runtimes` und `bot-prs`, je Check eine Zeile; `--markdown` gibt eine Liste, die du in ein Issue einfügen kannst.

## 4. In der Mac-App und für Agenten

In der Mac-App hat Einstellungen → Repos & Sicherheitslücken je eine Karte, „GitHub-Actions-Workflows“, „Branch-Schutz“, „Repo-Hygiene“ und „Scanning-Warnungen“, mit einer Prüfen-Schaltfläche und einem Link zum Repo. Die Befehlspalette hat „Repos prüfen und das Ergebnis kopieren (Markdown)“. Ein KI-Agent mit dem [MCP-Server](https://deploycenter.app/de/docs/integrations/mcp/) fragt mit `deploys_repo_check`, `deploys_actions_audit`, `deploys_branch_protection`, `deploys_repo_hygiene` und `deploys_scan_alerts`.

## Fragen

### Ändern die Befehle meine Workflows oder Einstellungen?

Nein. Beide lesen nur mit `gh` und zeigen an. Eine Korrektur machst und prüfst du selbst.

### Was brauchen sie?

Die GitHub-Kommandozeile `gh`, angemeldet, mit Zugriff auf die Repos.

### Findet actions-audit alles?

Nein. Es sucht Zeile für Zeile nach ein paar bekannten Mustern; eine vollständige Sicherheitsprüfung ist es nicht. Ein sauberes Ergebnis heißt: keines dieser Muster, nicht: ein sicherer Workflow.

### Warum ist ein Branch „unknown“?

GitHub zeigt den klassischen Branch-Schutz nur Admins des Repos. Rulesets lassen sich ohne Admin-Rechte lesen und zählen deshalb immer.
