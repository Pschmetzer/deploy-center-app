<!-- https://deploycenter.app/de/anleitungen/unerwartete-turbo-build-kosten-bei-vercel/ · 2026-12-30 · made by scripts/build-docs.py -->

# Unerwartete Turbo-Build-Kosten bei Vercel

Turbo baut mit 30 vCPUs statt 4 bei Standard, und Builds werden nach CPU-Minuten abgerechnet, also kostet eine abgerechnete Minute auf Turbo 7,5-mal so viel. `deploys build-machines` zeigt, welche Projekte Turbo nutzen. Der Befehl liest nur.

Vercel-Nutzer berichten von Build-Kosten, mit denen sie nicht gerechnet haben, zum Beispiel in [diesem Forenthread](https://community.vercel.com/t/vercel-build-minutes-billing-enabled-by-default-causing-unexpected-charges/37434). Bevor du etwas änderst, sieh nach, welche Maschine jedes Projekt nutzt.

## 1. Projekte auf Turbo finden

```
deploys build-machines
```

Der Befehl nennt die Build-Maschine jedes Vercel-Projekts und ob On-Demand Concurrent Builds an sind. Turbo, Enhanced, Elastic und On-Demand sind markiert, jeweils mit Link zur Einstellungsseite. Er ändert nichts und startet keinen Build.

## 2. Die eigenen Builds durchrechnen

```
deploys build-machines --compare --days 30
```

Das rechnet die fertigen Builds der letzten 30 Tage auf jede andere Maschinengröße um, mit einem Listenpreis von 0,0035 $ pro CPU-Minute in ganzen Minuten. Wie viel schneller eine andere Größe wäre, kann es nicht wissen. Deshalb sagt es, wie kurz ein Build dort sein müsste, um weniger zu kosten.

Ein Beispiel zu diesem Preis: Ein Build, der mit 2 Minuten abgerechnet wird, kostet auf Turbo etwa 0,21 $ (60 CPU-Minuten), auf Standard 0,028 $ (8 CPU-Minuten). Dauert er auf Standard 5 Minuten, sind es 0,07 $.

Tarif, Guthaben und Rabatte verändern die Rechnung. Prüfe [Vercels Preisseite](https://vercel.com/docs/pricing) und die Verbrauchsseite deines Teams. Der [Build-Kosten-Rechner](https://deploycenter.app/de/vercel-build-kosten-rechner/) schätzt einen Monat aus Builds pro Tag und Minuten pro Build.

## 3. Die Maschine ändern

Öffne den Link aus Schritt 1 oder **Settings → Build and Deployment** des Projekts und wähle eine kleinere Maschine. Dafür brauchst du die passende Rolle im Team; die Änderung baut nichts.

**Der Preis dafür.** Eine kleinere Maschine baut langsamer, und ein Build, dem der Speicher ausgeht, schlägt fehl. Behalte die nächsten Builds im Blick.

## 4. Seltener bauen

Die Zahl der Builds zählt genauso wie die Maschine. Wenn jeder Push baut, [schalte Auto-Deploy ab](https://deploycenter.app/de/anleitungen/vercel-auto-deploy-abschalten/) und deploye, wenn du es willst.

## Zurückstellen

Wähle in derselben Einstellung wieder Turbo.

## Fragen

### Ändert deploys build-machines etwas?

Nein. Der Befehl liest nur die Projekteinstellungen und mit --compare die fertigen Builds.

### Ist Turbo immer teurer?

Nein. Er kostet nur dann weniger, wenn der Build so viel kürzer wird, dass die größere Maschine ausgeglichen ist. Der Vergleich zeigt diese Grenze für deine Builds.

### Woher stammt der Preis?

Es ist ein Listenpreis von 0,0035 $ pro CPU-Minute, mit dem Deploy Center rechnet. Maßgeblich ist deine Rechnung.
