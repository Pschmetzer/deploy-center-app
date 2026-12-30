<!-- https://deploycenter.app/de/anleitungen/projekte-die-von-gitlab-deployen/ · 2026-12-30 · made by scripts/build-docs.py -->

# Projekte, die von GitLab deployen: was wartet, und ihre Merge Requests

Für ein Projekt, dessen Repo auf GitLab liegt, auf gitlab.com oder deiner eigenen Instanz, liest Deploy Center GitLab genauso wie GitHub: die Commits zwischen dem Live-Commit und dem Branch, die Merge Requests darunter, die offenen und das CI des Branch-Kopfs. Es braucht entweder die GitLab-CLI `glab`, angemeldet, oder ein persönliches Zugriffstoken mit dem Scope `read_api` im Schlüsselbund. Es liest nur.

## 1. Mit glab

```
brew install glab
glab auth login                            # oder: glab auth login --hostname git.example.com
```

glab hält seine eigene Anmeldung, also kann die Mac-App sie auch nutzen.

## 2. Oder mit einem Token

```
pbpaste | deploys gitlab set-token          # ein read_api-Token in den Schlüsselbund
export GITLAB_HOST=git.example.com         # für ein selbst betriebenes GitLab (nur Terminal)
deploys doctor                             # gitlabCli and gitlabLoggedIn
```

Das Token wird zuerst ausprobiert und nur gespeichert, wenn GitLab es annimmt. Es geht nur an `GITLAB_HOST` (gitlab.com, wenn nicht gesetzt), nie an einen anderen Host, den eine Repo-URL nennt, und es geht über stdin an curl, taucht also nie in der Prozessliste auf. Die App übernimmt nur `PATH` aus deiner Shell, nimm in der App also glab.

## 3. Was anders ist als bei GitHub

- Kein Cache: Ein Neuladen fragt GitLab wieder. GitLab begrenzt Anfragen pro Minute, und ein Neuladen von ein paar Dutzend Projekten bleibt weit darunter.
- Alle Commits eines Vergleichs werden gelistet, nicht höchstens 250.
- Offene Merge Requests in den Details tragen keinen CI-Zustand.
- `.gitlab-ci.yml` zählt als riskante Datei, neben GitHub-Workflows.

## 4. Vercel-Projekte auf GitLab

```
deploys vercel map shop-web gitlab.com/example-group/shop-web main
```

Beim Abschalten von Auto-Deploy wird eine GitLab-Verknüpfung gemerkt, und ein Deploy schickt Vercel dann die GitLab-Quelle. Für ein früher getrenntes Projekt sagt `deploys vercel map`, wovon es deployt. Alles Weitere steht in der [GitLab-Doku](https://deploycenter.app/de/docs/gitlab/).

## Fragen

### Welche Repos zählen als GitLab?

gitlab.com, der Host in `GITLAB_HOST`, in `DEPLOYS_GITLAB_HOSTS` gelistete Hosts und jeder Host mit gitlab im Namen. Bitbucket, Gitea und andere Anbieter bleiben bei „Branch-Kopf unbekannt“.

### Braucht es Schreibrechte?

Nein. Der Scope `read_api` reicht; Deploy Center liest nur Branches, Vergleiche, Merge Requests und Commit-Status.

### Kann ich zwei GitLab-Instanzen nutzen?

Ja. Ein zweites selbst betriebenes GitLab braucht ein eigenes Token, im Schlüsselbund unter dem Namen dieses Hosts gespeichert; es geht nur an diesen Host.
