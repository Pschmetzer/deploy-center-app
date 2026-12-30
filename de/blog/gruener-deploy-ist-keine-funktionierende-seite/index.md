<!-- https://deploycenter.app/de/blog/gruener-deploy-ist-keine-funktionierende-seite/ · 2026-12-30 · made by scripts/build-docs.py -->

# Ein grüner Deploy ist noch keine funktionierende Seite

Ein Deploy, der grün wird, beweist, dass der Build lief und die Dateien ausgeliefert werden. Er sagt nichts über die Sicherheits-Header, die eine Konfigurationsänderung verloren hat, die Sitemap, die jetzt auf Staging zeigt, oder die fehlende Seite, die mit 200 antwortet. Ein lesender Befehl prüft fünfzehn solcher Dinge nach jedem Deploy.

## Was „Ready“ prüft

Vercel, Render und Netlify melden einen Deploy als fertig, wenn der Build-Befehl mit 0 endete und die Ausgabe hochgeladen ist. Manche prüfen dazu einen Port. Keiner öffnet deine Startseite und liest sie so, wie ein Browser, eine Suchmaschine oder ein Screenreader es tut. Das ist fair: Sie können nicht wissen, wie deine Seite aussehen soll. Es heißt aber, dass der grüne Punkt den Build abdeckt, nicht die Seite.

## Fünf Dinge, die ein Deploy kaputt macht, ohne fehlzuschlagen

- **Header.** Eine umgeschriebene `vercel.json`, `netlify.toml` oder `_headers`-Datei verliert HSTS oder den Frame-Schutz. Die Seite sieht gleich aus.
- **Weiterleitungen.** Eine neue Domain kommt dazu, die alte zeigt ins Leere oder leitet zweimal weiter. Lesezeichen und Links anderer Seiten enden in einem Fehler.
- **Die Sitemap.** Der Build backt eine Vorschau-Adresse ein, und die Sitemap nennt Adressen auf einem anderen Host. Suchmaschinen indexieren Staging.
- **Fehlende Seiten.** Der Fallback einer Single-Page-App beantwortet jede Adresse mit 200, also wird eine gelöschte Seite zum „Soft 404“, der in den Suchergebnissen bleibt.
- **Bilder.** Ein 2-MB-PNG landet im Titelbild; ein Bild ohne Alt-Text wird mit seinem Dateinamen vorgelesen.

Keins davon lässt den Build fehlschlagen. Jedes ist in Sekunden gefunden, sobald man hinsieht.

## Ein Befehl nach jedem Deploy

```
deploys site-check
deploys site-check shop-web
```

`deploys site-check` führt fünfzehn Checks jeder Produktionsseite nebeneinander aus: DNS, Suchmaschinen, Sicherheits-Header, Weiterleitungen, gemischte Inhalte, Cookies, Cache, Kompression, Head-Tags, TLS, fehlende Seiten, security.txt, Bilder, die Sitemap und Barrierefreiheit. Er zeigt eine Zeile je Check und endet mit Exit 1, wenn einer ein Problem fand, passt also ans Ende eines Deploy-Skripts; `--exit-zero` behält 0, `--json` liefert die Antwort jedes Checks. Er liest nur.

## Was zuerst beheben

Zuerst eine Seite, die nicht antwortet, oder ein TLS-Problem, dann fehlende Sicherheits-Header und kaputte Weiterleitungen, dann Sitemap und fehlende Seiten, dann Bilder und Head-Tags. Jeder Check hat eine eigene Anleitung mit der Lösung; die [Anleitungen zu den Seiten-Checks](https://deploycenter.app/de/anleitungen/#sites) listen sie. In der Mac-App sind dieselben Checks die Karte „Seiten-Checks“ unter Einstellungen → Webseiten & Domains; ein KI-Agent mit dem [MCP-Server](https://deploycenter.app/de/docs/integrations/mcp/) nutzt den Prompt `site-health`.

## Fragen

### Ändert deploys site-check etwas?

Nein. Es lädt jede Produktions-Startseite und ein paar Adressen drumherum und zeigt an. Nichts startet einen Build, einen Deploy oder einen Rollback ohne Klick oder einen Befehl mit `--yes`.

### Warum nicht in der CI?

Geht: Bei einem Problem endet es mit Exit 1. Nach dem Deploy ist aber der bessere Moment, weil es prüft, was live ist, nicht was der Build erzeugt hat.

### Welche Seiten prüft es?

Die Produktionsdomains deiner verbundenen Projekte. `deploys site-check shop-web` beschränkt es auf ein Projekt; der DNS-Check deckt immer jede eigene Domain ab.
