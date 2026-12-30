<!-- https://deploycenter.app/de/vergleich/deploy-schalter-der-anbieter-vergleich/ · 2026-12-30 · made by scripts/build-docs.py -->

# Deploy-Hooks, Build-Hooks, Direct Upload, Freigaben oder Deploy Center

Ein Deploy-Hook oder Build-Hook ist eine geheime URL, die einen Build startet und nichts prüft. Cloudflare Direct Upload verlegt den Build auf deinen Rechner oder deine CI. Die Prüfer einer GitHub-Umgebung halten einen Job an, bis jemand zustimmt. Deploy Center zeigt, was in allen Projekten wartet, und deployt auf deinen Klick.

## Nebeneinander

|  | Vercel Deploy Hook / Netlify Build Hook | Cloudflare Pages Direct Upload | GitHub-Umgebung mit Prüfern | Deploy Center |
| --- | --- | --- | --- | --- |
| Was startet einen Deploy | Wer die URL per POST aufruft | Dein Befehl: `wrangler pages deploy` | Ein Workflow, dann eine Freigabe | Dein Klick oder ein Befehl mit `--yes` |
| Wer baut | Der Anbieter | Du oder deine CI | Dein Workflow | Der Anbieter |
| Zeigt, was wartet | Nein | Nein | Den wartenden Lauf | Commits und Pull Requests je Projekt |
| Mehrere Anbieter zugleich | Eine URL je Projekt | Nur Cloudflare | Nur was dein Workflow aufruft | Ja |
| Zu schützendes Geheimnis | Die Hook-URL | Ein API-Token | Repository-Secrets | API-Schlüssel im Schlüsselbund |

## Was wofür

- **Ein Projekt und ein Skript:** Ein Hook ist der kleinste Weg. Behandle die URL wie ein Passwort.
- **Du baust schon in der CI:** Mit Direct Upload baut der Anbieter gar nicht.
- **Ein Team, das eine namentliche Freigabe braucht:** die Prüfer einer Umgebung. Für private Repositorys hängt das vom GitHub-Tarif ab, sieh in der GitHub-Doku nach.
- **Viele Projekte bei mehreren Anbietern:** Deploy Center; für Anbieter ohne eigene API-Unterstützung ruft es auch Hooks auf.

**Schalte Push-Builds ab, wo du von Hand deployst.** Ein Hook oder eine Freigabe hindert den Anbieter nicht von selbst daran, bei jedem Push zu bauen.

## Fragen

### Schaltet ein Deploy-Hook Auto-Deploy ab?

Nein. Ein Hook ist nur ein weiterer Weg, einen Build zu starten. Schalte Push-Builds beim Anbieter zusätzlich ab.

### Kann Deploy Center einen Deploy-Hook nutzen?

Ja. Ein Deploy-Hook ist einer der unterstützten Wege, für Anbieter ohne eigene API-Unterstützung.

### Wirkt eine GitHub-Freigabe ohne GitHub Actions?

Nein. Die Prüfer halten einen Job eines Workflows an. Ein Build, den der Anbieter bei einem Push startet, wartet nicht darauf.
