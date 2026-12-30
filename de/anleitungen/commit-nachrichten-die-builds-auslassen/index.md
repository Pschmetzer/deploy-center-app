<!-- https://deploycenter.app/de/anleitungen/commit-nachrichten-die-builds-auslassen/ · 2026-12-30 · made by scripts/build-docs.py -->

# Commit-Nachrichten, die Builds auslassen, je Anbieter

Netlify liest `[skip ci]` oder `[skip netlify]`, Render `[skip render]`, Cloudflare Pages `[CI Skip]` am Anfang, GitHub Actions `[skip ci]`. Bei Vercel liest du die Nachricht im [Ignored Build Step](https://vercel.com/docs/project-configuration/project-settings#ignored-build-step).

## Die Wörter

| Anbieter | Wort in der Commit-Nachricht | Quelle |
| --- | --- | --- |
| Netlify | `[skip ci]` oder `[skip netlify]`, an beliebiger Stelle | [Netlify](https://docs.netlify.com/deploy/manage-deploys/manage-deploys-overview/) |
| Render | `[skip render]`, `[render skip]`, oder dasselbe mit `deploy` oder `cd` | [Render](https://render.com/docs/deploys) |
| Cloudflare Pages | `[CI Skip]`, `[CI-Skip]`, `[Skip CI]`, `[Skip-CI]` oder `[CF-Pages-Skip]`, am Anfang | [Cloudflare](https://developers.cloudflare.com/pages/configuration/git-integration/github-integration/) |
| GitHub Actions | `[skip ci]`, `[ci skip]`, `[no ci]`, `[skip actions]` oder `[actions skip]` | [GitHub](https://docs.github.com/en/actions/how-tos/manage-workflow-runs/skip-workflow-runs) |

## Vercel

Setze als [Ignored Build Step](https://vercel.com/docs/project-configuration/project-settings#ignored-build-step) einen Befehl, der die Nachricht liest. Exit-Code `0` bricht den Build ab, `1` baut:

```
if echo "$VERCEL_GIT_COMMIT_MESSAGE" | grep -qF '[skip ci]'; then exit 0; else exit 1; fi
```

Die Variable braucht freigegebene [System-Umgebungsvariablen](https://vercel.com/docs/environment-variables/system-environment-variables) im Projekt.

## Worauf du achten solltest

Bei GitHub bleibt ein Pflicht-Check eines ausgelassenen Workflows offen und blockiert den Merge. Bei Netlify deployt der nächste Commit ohne das Wort auch die ausgelassenen Änderungen.

**Nachteile.** Jemand muss bei jedem Commit an das Wort denken. Sollen die meisten Pushes nicht bauen, schalte besser den Auto-Deploy ab und deploye von Hand.

## Wieder bauen

Lass das Wort beim nächsten Commit weg. Bei Vercel stelle den [Ignored Build Step](https://deploycenter.app/de/docs/glossary/#ignored-build-step) wieder auf **Automatic**.

## Fragen

### Ändert das Wort die Einstellungen beim Anbieter?

Nein. Es gilt nur für diesen Commit oder Push.

### Kommt ein ausgelassener Commit später live?

Ja, mit dem nächsten Build des Branches, denn der baut den aktuellen Code.

### Wirken die Wörter auch im Titel eines Pull Requests?

Bei Render werden die Preview-Wörter aus dem Titel gelesen. Netlify [lässt die Deploy Preview aus](https://docs.netlify.com/deploy/manage-deploys/manage-deploys-overview/), wenn das Wort im Titel des Pull Requests steht. Die Deploy-Wörter oben stehen in der Commit-Nachricht.
