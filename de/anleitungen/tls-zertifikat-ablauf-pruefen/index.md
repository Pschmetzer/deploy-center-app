<!-- https://deploycenter.app/de/anleitungen/tls-zertifikat-ablauf-pruefen/ · 2026-12-30 · made by scripts/build-docs.py -->

# TLS-Zertifikate finden, die bald ablaufen

`deploys certs` prüft das TLS-Zertifikat jeder Projektadresse, auch die eigene Domain des Anbieters, und endet mit `1`, wenn eines innerhalb der eingestellten Tage abläuft. Ein Anbieter, den es nicht erreicht, heißt **unknown** (unbekannt) und gilt nicht als Fehler.

## 1. Aufrufen

```
deploys certs                 # warnt, wenn ein Zertifikat in 14 Tagen abläuft
deploys certs --days 30
deploys certs --json
```

Es fragt jede Adresse einmal und liest das Zertifikat. Es deployt, ändert oder erneuert nichts.

## 2. Den Exit-Code nutzen

Der Exit-Code ist `0`, wenn nichts bald abläuft, und `1`, wenn doch. Das passt zu einem Zeitplaner, einem CI-Job oder einem Schritt vor dem Deploy:

```
deploys certs --days 21 || echo "ein Zertifikat läuft in 21 Tagen ab"
```

Lege es in einen wöchentlichen Job und schicke den Fehler an den Chat, den du ohnehin liest. Anbieter wie Vercel, Netlify und Render erneuern ihre Zertifikate selbst. Meist läuft eine eigene Domain mit eigenem Zertifikat ab, oder ein DNS-Eintrag zeigt woandershin.

## 3. Unbekannt ist nicht fehlgeschlagen

Ein Anbieter, der nicht antwortet (DNS, abgelehnt, Zeitüberschreitung), erscheint als **unknown**. Das setzt den Exit-Code nicht auf 1, ein Projekt, das offline ist, weckt dich also nachts nicht. Sieh dir die unbekannten selbst an, oft ist es ein stillgelegtes Projekt. `deploys ignore <project>` lässt so ein Projekt weg.

## 4. Auch einen Deploy prüfen

Nach einem Deploy kann `deploys verify` das Zertifikat im selben Lauf prüfen, siehe [automatisch zurückrollen](https://deploycenter.app/de/anleitungen/automatischer-rollback-nach-deploy/):

```
deploys verify web --cert-days 14
```

## 5. Eigene Domains im Überblick

`deploys domains` listet die Adressen deiner Projekte mit den Tagen, die ihr Zertifikat noch gilt. Jede ist als **custom** (deine eigene) oder **platform** (etwa `name.vercel.app`) markiert. Der Befehl liest nur.

```
deploys domains               # warnt unter 30 Tagen
deploys domains --warn 14
deploys domains --json
```

Die Antwort sieht so aus (erfundene Domains und Projekte):

```
PLATFORM  PROJECT  HOST                 KIND      CERT LEFT  NOTE
vercel    web      shop.example.com     custom    12 days    RENEW SOON
vercel    web      web-demo.vercel.app  platform  61 days
render    api      api.example.org      custom    74 days
```

Er endet mit `1`, wenn ein Zertifikat innerhalb der Warnzeit liegt oder abgelaufen ist. Er sieht nur auf Zertifikate. Wann die Registrierung einer Domain endet, zeigt [`deploys domains-expiry`](https://deploycenter.app/de/anleitungen/domain-registrierung-ablauf-pruefen/).

## Fragen

### Startet deploys certs einen Deploy?

Nein. Es liest die Zertifikate und gibt aus. Nichts startet einen Build, einen Deploy oder einen Rollback ohne Klick oder einen Befehl mit `--yes`.

### Welche Adressen prüft es?

Die Adresse jedes Projekts, das Deploy Center kennt, und die eigene Domain des Anbieters dazu.

### Warum ist ein Projekt unknown?

Der Anbieter hat nicht geantwortet: DNS, eine abgelehnte Verbindung oder eine Zeitüberschreitung. Es zählt nicht als Fehler.

### Gibt es es als JSON?

Ja. `deploys certs --json` gibt einen JSON-Wert für ein Skript aus.
