<!-- https://deploycenter.app/de/blog/previews-sind-fuer-menschen/ · 2026-12-30 · made by scripts/build-docs.py -->

# Previews sind für Menschen: eine Regel für Bots und Agenten

Ein Preview-Build ist nützlich, wenn ihn ein Mensch öffnet. Der Branch eines Bots und die Zwischen-Pushes eines Agenten bauen Previews, die niemand ansieht. Behalte Previews für die Pull Requests, die Menschen prüfen, und lass sie für alles andere weg.

## Wofür eine Preview da ist

Eine Preview lässt einen Reviewer eine Änderung durchklicken, bevor sie live geht. Der Wert liegt im Klick. Ohne ihn ist eine Preview ein Build, der Minuten kostete und eine URL erzeugte, die niemand besuchte.

Bots und Agenten trennen den Build von einem Menschen. Dependabot und Renovate öffnen Branches für Abhängigkeits-Updates; ein Coding-Agent pusht nach fast jedem Schritt. Jeder Push in ein verbundenes Repository baut eine Preview für jedes damit verbundene Projekt.

## Die Regel

1. **Pull Requests von Menschen bekommen eine Preview.** Dort findet das Review statt.
2. **Bot- und Agenten-Branches nicht**, nach Branch-Präfix wie `dependabot/`, `renovate/` oder dem eigenen Präfix deines Agenten.
3. **Die Arbeit eines Agenten bekommt eine Preview am Ende**, aus dem Pull Request, den du dafür öffnest, nicht eine pro Push.
4. **Alles Riskante baust du von Hand**, bewusst, wenn du es entscheidest.

Jeder Anbieter hat seinen eigenen Weg, die Regel zu schreiben: einen Ignored Build Step bei [Vercel](https://deploycenter.app/de/anleitungen/vercel-bei-jedem-push-nicht-bauen/#bot-branches), ein `ignore`-Skript bei Netlify, eine Preview-Einstellung bei Cloudflare Pages und Render. Siehe [die Anleitung für Netlify, Cloudflare und Render](https://deploycenter.app/de/anleitungen/preview-builds-fuer-bots-vermeiden/).

## Sieh, was existiert

```
deploys vercel previews web    # neueste Preview je Pull Request, mit ihrer URL
deploys hooks install          # vor einem Push: welche Builds er starten würde
```

`previews` liest nur und funktioniert bei Vercel, Netlify und Cloudflare Pages. Der Pre-Push-Hook ist eine Möglichkeit, einen Build zu bemerken, bevor er startet.

## Was die Regel kostet

Einen Bot-Pull-Request ohne Preview prüfst du anhand von Diff und CI. Berührt ein Dependency-Update die Build-Ausgabe, baue die Preview von Hand. Das ist ein Build, den du gewählt hast, statt einer pro Push. Dieselbe Logik gilt für [Agenten, die oft pushen](https://deploycenter.app/de/blog/ki-agenten-und-die-build-rechnung/).

## Fragen

### Stoppt das auch Production-Builds?

Nein. Es geht um Previews. Für Production schaltest du Auto-Deploy ab und deployst, wenn du es entscheidest.

### Bekommen Pull Requests von Menschen weiter Previews?

Ja, solange ihr Branch zu keinem Bot-Präfix deiner Regel passt.

### Was, wenn mein Agent direkt auf main pusht?

Dann baut Production bei jedem Push. Dort ist es am wichtigsten, Auto-Deploy abzuschalten.

### Startet Deploy Center Previews?

Wo der Anbieter sie hat: `deploys deploy <project> --preview` bei Vercel, Cloudflare Pages und AWS Amplify.
