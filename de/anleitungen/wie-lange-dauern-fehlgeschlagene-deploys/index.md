<!-- https://deploycenter.app/de/anleitungen/wie-lange-dauern-fehlgeschlagene-deploys/ · 2026-12-30 · made by scripts/build-docs.py -->

# Wie lange dauern fehlgeschlagene Deploys?

`deploys recovery` misst die Zeit von einem fehlgeschlagenen Deploy bis zum nächsten Deploy desselben Projekts. Mehrere Fehlschläge hintereinander zählen als ein Ausfall. Ein Ausfall ohne späteren Deploy heißt **open** (offen). Es liest nur das Journal.

## 1. Aufrufen

```
deploys recovery                      # letzte 30 Tage
deploys recovery --days 90 --project web
deploys recovery --json
```

Ein ausgedachtes Beispiel (die Ausgabe der CLI ist englisch):

```
Recovery over the last 30 days (time from a failure to the next deploy)
  2 outages, 1 recovered, 1 still open, typical recovery 3h 0m
    api (Render): 0 recovered, OPEN since 2026-11-22 02:04
    web (Vercel): 1 recovered, typical 3h 0m, longest 3h 0m
```

## 2. Was als ein Ausfall zählt

- Die Uhr startet beim ersten Fehlschlag eines Projekts.
- Weitere Fehlschläge desselben Projekts, bevor es sich erholt, gehören zum selben Ausfall.
- Er endet beim nächsten Deploy dieses Projekts, der live ging.
- Kein späterer Deploy: der Ausfall ist **offen** und steht mit seinem Beginn in der Liste.

**Grenze.** Der Wert ist die Zeit bis zum nächsten Deploy, den Deploy Center gesehen hat, nicht bis ein Nutzer etwas merkte oder die Seite wieder ging. Behebst du ein Problem beim Anbieter ohne Deploy, bleibt der Ausfall offen.

## 3. Was du damit tust

- Eine lange typische Zeit bei wenigen Ausfällen heißt: Das Beheben ist langsam, nicht das Kaputtmachen häufig. Der schnelle Weg zurück ist ein Rollback, siehe [automatisch zurückrollen](https://deploycenter.app/de/anleitungen/automatischer-rollback-nach-deploy/).
- Ein **offener** Ausfall ist ein Fehlschlag, dem niemand nachging. Sieh ihn dir mit `deploys logs api` und `deploys history api` an.
- Vergleiche zwei Monate, um zu sehen, ob es besser wird.

Jede Zahl kommt aus dem Journal auf deinem Mac. Kein Netz, kein Aufruf beim Anbieter, nichts wird gestartet.

## 4. Jeder Ausfall einzeln

`deploys recovery` liefert die typische Zeit. `deploys outages` listet jeden Ausfall mit Beginn, Ende und Dauer, den längsten zuerst; ein offener dauert bis jetzt und zeigt einen Claim, wenn jemand ihn übernommen hat (die Ausgabe ist englisch).

```
deploys outages                  # jeder Ausfall der letzten 30 Tage, der längste zuerst
deploys outages --open           # nur die noch offenen
deploys outages --csv > ausfaelle.csv
deploys quiet-days               # Tage ohne Deploy und ohne Fehlschlag
```

```
Outages of the last 30 days, longest first (UTC)
  shop-api (Render): 3h 20m, 2026-12-09 14:02 to 2026-12-09 17:22
  docs-web (Vercel): 12m, 2026-12-11 09:40 to 2026-12-11 09:52
  shop-web (Vercel): 45m, OPEN since 2026-12-14 08:15 — claimed: kim looks at the lockfile
```

Nur ein Deploy desselben Projekts beendet einen Ausfall. Die CSV hält Text, der eine Formel sein könnte, wörtlich. `deploys quiet-days` zeigt die andere Seite: die Tage (UTC) ohne Deploy und ohne Fehlschlag.

## Fragen

### Ist das dasselbe wie Ausfallzeit der Seite?

Nein. Ein fehlgeschlagener Build lässt meist die alte Version live. Die Zahl sagt, wie lange das Projekt einen Fehlschlag hatte, an dem noch kein Deploy vorbeigezogen war.

### Warum ist ein Ausfall noch offen?

Weil nach dem Fehlschlag kein Deploy dieses Projekts live ging. Deploye erneut oder rolle zurück, oder nimm das Projekt heraus, wenn es stillgelegt ist: `deploys ignore api`.

### Braucht es das Netz?

Nein. Es liest das lokale Journal.

### Wie bekomme ich eine Zahl für einen Bericht?

`deploys recovery --json` gibt die typische Erholungszeit und die Ausfälle als JSON aus. `deploys digest` fasst die Woche zusammen.
