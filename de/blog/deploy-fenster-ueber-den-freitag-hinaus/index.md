<!-- https://deploycenter.app/de/blog/deploy-fenster-ueber-den-freitag-hinaus/ · 2026-12-30 · made by scripts/build-docs.py -->

# Deploy-Fenster über den Freitag hinaus: Nächte, Feiertage, Einzeltermine

Ein Freitags-Freeze ist eine Regel unter mehreren. Dieselbe Datei schließt Nächte, Wochenenden und einzelne Daten wie Feiertage. Skripte können sie abfragen, ein täglicher Deploy kann nur in einer erlaubten Zeit laufen, und ein getippter Grund hält Ausnahmen fest.

## Eine Datei, mehrere Arten von Regeln

```
{
  "deny": [
    { "days": ["fri"], "from": "15:00" },
    { "days": ["sat", "sun"] },
    { "from": "22:00", "to": "06:00", "reason": "niemand ist wach, um es zu reparieren" },
    { "dates": ["2026-12-24", "2026-12-31"] }
  ]
}
```

Das ist `window.json` in `~/.config/deploys/`. `days` sind `mon` bis `sun`, `dates` sind `YYYY-MM-DD`, Uhrzeiten sind lokal. Ist `from` später als `to`, läuft die Regel über Mitternacht. Eine Regel ohne `days` gilt jeden Tag.

## Aus einem Skript abfragen

```
deploys window
deploys freeze status
```

`deploys window` endet mit Exit 0, wenn das Fenster offen ist, mit 1, wenn es geschlossen ist, und mit 2, wenn die Datei nicht gelesen werden kann. `freeze status` sagt, ob Deploys jetzt geschlossen sind und welche Zeiten gesetzt sind. In einem geschlossenen Fenster werden Production-Deploys abgelehnt, außer du gibst `--force` mit einem Grund an; Previews, Rollbacks und verify laufen weiter.

## Das Gegenteil: nur innerhalb einer Zeit

```
deploys deploy-changed --between 03:00-05:00 --yes
```

Mit `--between` startet der Befehl außerhalb der angegebenen lokalen Zeiten nichts und endet mit Exit 0, ein stündlich laufender Job deployt also nur nachts. Kombiniere es mit `--when-green`, damit der Nacht-Deploy nur nimmt, was CI bestanden hat.

## Schließe die Seitentüren

Das Fenster schützt Deploys, die mit Deploy Center gestartet werden. Ein Anbieter, der bei Push noch baut, ignoriert es, schalte also auch Auto-Deploy ab. Die Begründung steht in [Ein Freitags-Freeze sollte eine Einstellung sein](https://deploycenter.app/de/blog/freitags-freeze-ist-eine-einstellung/).

## Fragen

### Wiederholen sich Daten jedes Jahr?

Nein. Ein Datum ist ein volles `YYYY-MM-DD`, trage die Daten des nächsten Jahres also ein, wenn sie anstehen.

### Was, wenn window.json kaputt ist?

Der Befehl endet mit Exit 2 und sagt es. Eine Datei, die nicht gelesen werden kann, wird nie überschrieben.

### Nutzt die App dieselbe Datei?

Ja. Das Fenster gehört zu den Safe-Deploy-Prüfungen, die im Terminal und in der App funktionieren.
