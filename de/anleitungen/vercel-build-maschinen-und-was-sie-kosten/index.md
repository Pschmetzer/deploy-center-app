<!-- https://deploycenter.app/de/anleitungen/vercel-build-maschinen-und-was-sie-kosten/ · 2026-12-30 · made by scripts/build-docs.py -->

# Welche Vercel-Build-Maschine wie viel kostet

Vercel rechnet Builds bezahlter Teams je CPU-Minute ab, also Build-Minuten mal vCPUs der Maschine. Eine größere Maschine baut schneller, verbraucht aber je Minute mehr CPU-Minuten, ein schnellerer Build kann also mehr kosten.

## Die Maschinen

| Typ | vCPUs | Speicher (GB) |
| --- | --- | --- |
| Basic | 2 | 8 |
| Standard | 4 | 8 |
| Enhanced | 8 | 16 |
| Turbo | 30 | 60 |
| Elastic | 4 bis 30 | 8 bis 60 |

Die Vercel-Doku nennt $0.0035 je CPU-Minute für Basic bei bezahlten Teams, und Elastic ab demselben Satz. Die aktuellen Sätze für deinen Tarif stehen auf der [Preisseite](https://vercel.com/docs/pricing#builds).

## Warum schneller mehr kosten kann

Das Beispiel von Vercel: Drei abgerechnete Minuten auf Standard sind 12 CPU-Minuten (3 × 4). Derselbe Build in 90 Sekunden auf Enhanced wird auf zwei Minuten aufgerundet und mit 16 CPU-Minuten (2 × 8) abgerechnet.

## Den eigenen Verbrauch ansehen

```
vercel inspect <deployment-url>
```

Ab CLI 59.23.1 zeigt das abgerechnete Dauer und CPU-Minuten. Die Maschine wählst du unter **Settings → Build and Deployment**, für das Team oder ein einzelnes Projekt; das braucht [Pro oder Enterprise und die Owner-Rolle](https://vercel.com/docs/builds/managing-builds), Hobby nutzt immer Basic.

**Nachteile.** Eine kleine Maschine ist je Minute billiger und langsamer. Ein Build, dem der Speicher ausgeht, liefert nichts.

## Zurückstellen

Wähle in derselben Einstellung den früheren Maschinentyp.

## Fragen

### Welche Maschine ist Standard?

Laut Vercel ist Elastic bei neuen Teams voreingestellt.

### Wird die Build-Zeit gerundet?

Ja, die abgerechnete Dauer wird auf die nächste volle Minute aufgerundet.

### Was senkt die Rechnung am einfachsten?

Seltener bauen. Auto-Deploy abschalten und deployen, wenn du es meinst.
