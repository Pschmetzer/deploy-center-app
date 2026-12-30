<!-- https://deploycenter.app/de/anleitungen/agenten-deploys-einmal-am-tag-per-digest-freigeben/ · 2026-12-30 · made by scripts/build-docs.py -->

# Agenten-Deploys einmal am Tag per Digest in Slack oder einem GitHub-Issue freigeben

`integrations/digest` schickt einen Digest am Tag: was je Projekt wartet, wie viele Commits von Agenten und wie viele von Menschen kamen, die Pull Requests und was zuerst zu prüfen ist (ein roter CI-Lauf, eine geänderte `package.json`). Er öffnet ein GitHub-Issue und kann mit einem Freigabe-Knopf an Slack posten. Ein Mensch gibt mit dem Label `deploy-approved` oder dem Knopf frei; ein Workflow in deinem eigenen Repo prüft diese Person gegen `DEPLOYS_APPROVERS` und deployt erst dann. Ein Server von uns ist nicht beteiligt.

## 1. Zwei Workflows in einem ops-Repo

```
# in deinem ops-Repo, auf dem Standard-Branch
.github/workflows/approve-deploy.yml   # aus integrations/digest/examples/
.github/workflows/daily-digest.yml     # aus integrations/digest/examples/
# secrets: VERCEL_TOKEN, RENDER_API_KEY, DEPLOYS_NOTIFY_URL
# variables: DEPLOYS_REPOS_JSON, DEPLOYS_VERCEL_TEAM, DEPLOYS_APPROVERS=dev-one,dev-two
```

Kopier beide Beispiel-Workflows in ein Repo von dir, etwa ein privates `ops`-Repo, auf seinen Standard-Branch; GitHub zeigt „Run workflow“ nur für Workflows dort. Pinne ihre `uses:`-Zeilen auf ein Release-Tag oder einen Commit. Ohne `DEPLOYS_APPROVERS` wird nichts deployt, und ein Login, dessen Token ein Agent nutzt, gehört nicht auf diese Liste. Sind die Projekt-Repos privat, gib dem Digest-Schritt ein Token, das sie lesen kann.

## 2. Wer als Agent zählt

```
DEPLOYS_DIGEST_REPO=example-org/ops integrations/digest/digest.sh --issue --post --dry-run
DEPLOYS_AGENT_LABELS="ai-generated agent" integrations/digest/digest.sh   # eigene Labels
```

Ein Commit zählt als der eines Agenten, wenn GitHub seinen Autor als Bot markiert, der Autor oder ein `Co-Authored-By:`-Trailer zu `DEPLOYS_AGENT_AUTHORS` passt, sein Pull Request ein Label aus `DEPLOYS_AGENT_LABELS` hat oder von so einem Login geöffnet wurde, oder der Branch mit `claude/`, `cursor/`, `codex/`, `copilot/` oder `devin/` beginnt. Alles andere ist menschlich. `--dry-run` gibt das Issue und die Nachricht aus, statt sie zu senden.

## 3. Freigeben, und was dann passiert

Setz am Issue des Tages das Label `deploy-approved`, oder drück den Knopf und trag die Projekte ein (oder `all`). Der Workflow lehnt Bots und Personen ab, die nicht auf der Liste stehen, lässt jedes nicht freigegebene Projekt aus und startet die GitHub Action mit `deploy: true`; jedes freigegebene Projekt wird mit dem Stand seines Branches in diesem Moment deployt. Der Lauf kommentiert das Ergebnis und schließt das Issue, wenn jeder Deploy gestartet ist. Der Digest schließt die Issues früherer Tage, damit keine alte Liste freigegeben werden kann. Freigegeben wird je Projekt, nicht je Commit: Was nach dem Digest gepusht wurde, geht mit. Für eine zweite Prüfung gib dem Job `environment: production` mit Pflicht-Reviewern.

## Fragen

### Kann ein Agent seinen eigenen Deploy freigeben?

Der Workflow lehnt Bots ab, und nur Logins in `DEPLOYS_APPROVERS` zählen. Halte jedes Login, dessen Token ein Agent nutzt, von dieser Liste fern.

### Deployt der Digest etwas?

Nein. Er liest und postet. Ein Deploy startet erst, wenn eine Person von der Liste das Label setzt oder den Workflow startet.

### Welche Chat-Apps bekommen den Knopf?

Slack bekommt einen Knopf „Approve deploy“, Telegram und ntfy ebenfalls, Discord einen Link. GitHub kann die Projekte nicht aus einem Link ausfüllen, also öffnet der Knopf die Workflow-Seite; der Weg über das Issue braucht kein Tippen.
