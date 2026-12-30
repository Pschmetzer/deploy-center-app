<!-- https://deploycenter.app/de/anleitungen/seitengewicht-nach-jedem-deploy/ · 2026-12-30 · made by scripts/build-docs.py -->

# Seitengewicht nach jedem Deploy: Ist das Bundle gewachsen?

`deploys page-weight` ruft jede Produktions-Startseite ab und dazu die Skripte und Stylesheets, die sie auf derselben Seite nennt, und zählt die Bytes wie gesendet zusammen, je Art. Jeder Lauf wird behalten, also sagt der nächste, wie viel die Seite seit dem vorigen und seit dem ersten Lauf gewachsen ist: Ein wachsendes Bundle zeigt sich nach dem Deploy, der es wachsen ließ. An den Seiten ändert es nichts.

## 1. Aufrufen

```
deploys page-weight                  # jede Produktionsseite, der Lauf wird behalten
deploys page-weight shop-web
deploys page-weight --no-save        # ansehen, ohne zur Verlaufsliste hinzuzufügen
deploys page-weight --json
```

Die Antwort sieht so aus (erfundene Projekte; die Ausgabe ist englisch):

```
What the home pages ship, biggest first:
  shop-web  1.4 MB  (HTML 38.2 KB, JS 1.2 MB in 9 files, CSS 96.4 KB in 2)  +212.6 KB since the last run, +480.1 KB since the first
  docs-web  310.5 KB  (HTML 22.1 KB, JS 251.3 KB in 4 files, CSS 37.1 KB in 1)  unchanged since the last run
  blog-web  88.0 KB  (HTML 61.7 KB, JS 0 KB in 0 files, CSS 26.3 KB in 1)
```

## 2. Wie es misst

Für die Produktionsadresse jedes Projekts (seine eigene Domain, sonst seine URL) ruft `curl` die Startseite ab, dann die Skripte (`<script src>`) und Stylesheets (`<link rel=stylesheet>`), die sie auf derselben Seite nennt, bis zu 40. Gezählt werden die Bytes wie gesendet: komprimiert, wenn der Server komprimiert. Bilder, Schriften und Skripte anderer Seiten bleiben draußen, ebenso, was die Seite später selbst nachlädt.

Jeder Lauf bleibt in `page-weight.json` im Konfigurationsordner, die letzten 60 je Projekt, mit dem Commit des Live-Deploys, wenn das Journal ihn kennt. So kann es sagen, wann die Seite gewachsen ist.

## 3. Wenn sie wächst

Ruf es nach einem Deploy auf, oder lass ein Skript es jeden Morgen aufrufen. Ist eine Seite stark gewachsen, vergleich den Commit dieses Laufs mit dem davor: Eine neue Abhängigkeit oder eine ganz importierte Bibliothek ist die übliche Ursache. Der Analyzer deines Bundlers zeigt, welches Modul es ist. Große Seiten bauen auch länger: siehe [Build-Minuten sparen](https://deploycenter.app/de/anleitungen/build-minuten-sparen/).

## 4. In der Mac-App und für Agenten

In der Mac-App hat die Befehlspalette „Seitengewicht der Seiten messen“. Ein KI-Agent mit dem [MCP-Server](https://deploycenter.app/de/docs/integrations/mcp/) fragt mit `deploys_page_weight`, das immer `--no-save` anhängt: Ein Agent ändert deinen Verlauf nie.

## Fragen

### Ändert deploys page-weight etwas?

An den Seiten nicht: Es ruft Seiten ab wie ein Browser. Es führt seinen eigenen Verlauf in `page-weight.json`; `--no-save` lässt auch den in Ruhe.

### Werden Bilder mitgezählt?

Nein. Nur HTML, die Skripte derselben Seite und die Stylesheets, wie gesendet. Bilder und Schriften hängen vom Bildschirm ab und werden oft später geladen.

### Warum zeigt eine Seite keine Antwort?

Die Adresse hat nicht oder mit einem Fehler geantwortet. Prüf sie im Browser.

### Ist das dasselbe wie Lighthouse?

Nein. Es ist eine schnelle Byte-Zählung über die Zeit, keine Performance-Note. Es zeigt, wann eine Seite gewachsen ist, damit du weißt, welchen Deploy du ansehen musst.
