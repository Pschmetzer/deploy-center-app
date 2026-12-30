<!-- https://deploycenter.app/de/blog/so-rechnet-der-build-kostenrechner/ · 2026-12-30 · made by scripts/build-docs.py -->

# So rechnet der Build-Kostenrechner, Zeile für Zeile

Der Rechner multipliziert Projekte, Pushes pro Tag, Kosten pro Build und Arbeitstage für Auto-Deploy und rechnet dasselbe mit deinen Deploys von Hand. Die Differenz ist die Ersparnis. Es ist eine Schätzung mit genannten Grenzen, und sie läuft in deinem Browser.

## Die Formel

```
Auto-Deploy  = Projekte × Pushes × Kosten pro Build × Arbeitstage
von Hand     = Projekte × min(Deploys, Pushes) × Kosten pro Build × Arbeitstage
Ersparnis    = Auto-Deploy − von Hand
```

Das `min` zählt: Du kannst nicht öfter von Hand deployen, als du pushst, die Zeile für Deploys von Hand wächst also nicht über die andere hinaus, wenn du Deploys höher als Pushes setzt.

## Jeder Regler

- **Mit Git verbundene Projekte.** Ein Build pro Projekt und Push. Mehrere Projekte an einem Repository zählen einzeln.
- **Pushes pro Projekt und Arbeitstag.** Zähle Pushes, nicht Commits. Agenten pushen oft.
- **Durchschnittliche Kosten pro Build**, in Cent. Nimm die Build-Kosten des letzten Monats und teile durch die Builds im selben Zeitraum.
- **Deploys von Hand** pro Projekt und Tag.
- **Arbeitstage**, zu Beginn 22; Wochenend-Pushes erhöhen die erste Zeile.

## Was er auslässt

Previews zählen nur, wenn du sie in die Pushes einrechnest. Im Tarif enthaltene Build-Minuten werden nicht abgezogen, das Ergebnis ist also eine Obergrenze. Kosten für Functions, Bilder und Bandbreite ändern sich nicht, wenn du seltener deployst. Und `deploys simulate` zählt echte Pushes, auf 30 Tage hochgerechnet, statt angenommener 22 Arbeitstage; die beiden Zahlen können sich also unterscheiden.

## Teilen und einbetten

Deine Zahlen und Einstellungen stehen in der Adresse, ein kopierter Link zeigt also dasselbe Ergebnis, und nichts verlässt deinen Browser. Die Seite hat auch ein Einbettungs-Snippet, und `?p=12&u=8&c=6&d=1&w=22` startet sie mit deinen eigenen Zahlen.

## Fragen

### Wird meine Eingabe irgendwohin gesendet?

Nein. Sie bleibt auf der Seite. Der Teilen-Link enthält nur die Zahlen und Einstellungen, die du auf der Seite gewählt hast.

### Warum weicht meine echte Rechnung ab?

Enthaltenes Kontingent, Previews, fehlgeschlagene Builds und Kosten, die keine Builds sind. Der Rechner nennt diese Grenzen auf seiner Seite.

### Kann ich ihn für Render oder Netlify nutzen?

Die Formel ist anbieterneutral, wenn du deine eigenen Kosten pro Build einträgst. Die Beispielszenarien und der Hilfetext zu den Kosten pro Build sind für Vercel und Render geschrieben.
