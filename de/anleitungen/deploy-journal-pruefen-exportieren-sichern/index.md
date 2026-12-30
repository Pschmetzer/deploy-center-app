<!-- https://deploycenter.app/de/anleitungen/deploy-journal-pruefen-exportieren-sichern/ · 2026-12-30 · made by scripts/build-docs.py -->

# Dein Deploy-Journal prüfen, exportieren und sichern

Deploy Center schreibt jeden Deploy, jedes Rollback und jeden Abbruch, den es startet, in ein Journal auf deinem Mac, eine Zeile je Eintrag, Fehlertexte maskiert; es verlässt den Mac nie. Jede Zeile enthält den SHA-256 der Zeile davor, also findet `deploys journal verify` eine geänderte oder entfernte Zeile. `deploys journal-check` prüft jede Zeile auf das, was die anderen Befehle lesen. `journal export` liefert eine CSV, `journal report` eine Monatsübersicht, und `journal backup` und `restore` halten Kopien.

## 1. Prüfen

```
deploys journal verify           # ist die Hash-Kette intakt? sonst Exit 1
deploys journal-check            # jede Zeile für sich geprüft, mit Zeilennummer
```

Die erste Zeile prüft `verify` nicht, weil die App die Datei von vorn kürzt. `journal-check` findet Zeilen, die kein JSON sind, denen Zeit, Projekt oder Ergebnis fehlt, die in der Zukunft liegen, nicht in der Reihenfolge stehen oder doppelt geschrieben wurden; es ändert nichts und endet mit 1, wenn es ein Problem gibt.

## 2. Exportieren

```
deploys journal export > journal.csv
deploys journal export --since 2026-11-01 --project shop-web > shop-web.csv
deploys journal report --month 2026-11     # Markdown: Ergebnisse und Projekte eines Monats
```

Die CSV hat die Spalten `at,platform,name,result,detail`. Text, den eine Tabellenkalkulation als Formel lesen könnte, bekommt ein `'` davor, sodass das Öffnen der Datei nie etwas ausführt.

## 3. Sichern und zurückspielen

```
deploys journal backup                     # eine Kopie in backups/, die 30 neuesten bleiben
deploys journal backup --keep 90 --dir /Volumes/Backup/deploys
deploys journal restore latest             # sagt, was sich ändern würde, ändert nichts
deploys journal restore latest --yes       # sichert das jetzige Journal, dann kommt die Kopie zurück
```

Vor jeder Kopie wird die Kette geprüft. Eine gebrochene Kette wird trotzdem kopiert, als Beleg, mit `-broken` im Dateinamen. `deploys doctor --text` sagt, wie alt die neueste Kopie ist, und meldet sie nach 14 Tagen als Fix.

## 4. Lesen

Die Befehle, die das Journal lesen: [ein Bericht für Woche oder Monat](https://deploycenter.app/de/anleitungen/woechentlicher-deploy-bericht/#report), [Trend, Heatmap und Stürme](https://deploycenter.app/de/anleitungen/deploy-verlauf-trend-heatmap-und-stuerme/) und [DORA-Kennzahlen](https://deploycenter.app/de/anleitungen/dora-kennzahlen-aus-deinen-deploys/). Alles zur Datei steht in der [Journal-Doku](https://deploycenter.app/de/docs/journal/).

## Fragen

### Wo liegt das Journal?

In der Journal-Datei der App auf deinem Mac (unter Linux im Konfigurationsordner). `DEPLOYS_JOURNAL` lenkt die CLI auf eine andere Datei.

### Geht beim Zurückspielen etwas verloren?

Nicht ohne Hinweis: Ohne `--yes` sagt es nur, wie viele Zeilen die Kopie hat, wie viele das Journal jetzt hat und wie viele wegfielen. Mit `--yes` sichert es zuerst das Journal.

### Wer hat einen Deploy gestartet?

Zeilen, die `deploys` schreibt, nennen, wer den Befehl aufgerufen hat; im Team-Modus siehst du so, wer was deployt hat.
