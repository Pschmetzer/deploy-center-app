<!-- https://deploycenter.app/de/anleitungen/vercel-spend-management-budget-und-pause/ · 2026-12-30 · made by scripts/build-docs.py -->

# Ein Vercel-Budget setzen, und was beim Erreichen passiert

Ein Budget in Vercel Spend Management stoppt den Verbrauch nicht von selbst. Um weitere Build- und Produktionskosten zu stoppen, schalte beim Team- oder Projektbudget **Pause production deployments** ein; deine Seiten sind dann nicht erreichbar, bis du sie wieder aufnimmst. Speicher, AI Gateway und bestehende Previews [können weiter Geld kosten](https://vercel.com/docs/spend-management).

Vercel bietet Spend Management für Pro-Teams und für Enterprise-Teams mit Flexible Commitment. Ein Budget ist ein Betrag in USD je Abrechnungszeitraum.

## 1. Budget setzen

1. Öffne im Team **Spend Management**.
2. Lege ein Budget für das Team oder ein Projekt an.
3. Wähle den Betrag.

## 2. Pausieren oder nicht

Schalte **Pause production deployments** ein und bestätige. Ein Teambudget pausiert alle Projekte des Teams, ein Projektbudget nur dieses. Produkt- und Organisationsbudgets können nicht pausieren.

Während der Pause sind Websites, APIs und Funktionen für Besucher nicht erreichbar.

## 3. Luft für die Verzögerung lassen

Vercel prüft die Ausgaben alle paar Minuten, nicht laufend. Die Pause kann einige Minuten nach dem Erreichen kommen, setze den Betrag also unter das, was du wirklich zahlen willst.

**Nachteile.** Pausieren begrenzt die Rechnung und nimmt deine Seite offline. Eine Benachrichtigung allein hält die Seite online und den Zähler am Laufen.

## Wieder aufnehmen

Nimm jedes pausierte Projekt von Hand wieder auf, auf der Seite Spend Management oder im Dashboard. Ein höheres Budget nimmt Projekte nicht von selbst wieder auf.

## Fragen

### Senkt ein Budget die Build-Kosten?

Nein. Es beobachtet sie. Weniger Builds oder kleinere Maschinen senken sie.

### Setzt Deploy Center dieses Budget?

Nur den Betrag: `deploys vercel-budget --set <Dollar>` fragt vorher. Die Pause schaltet es nicht ein; das machst du bei Vercel.

### Zählt die Nutzung des AI Gateway?

Bei Pro nicht zu diesen Budgets. Das AI Gateway hat eigene Budgets.
