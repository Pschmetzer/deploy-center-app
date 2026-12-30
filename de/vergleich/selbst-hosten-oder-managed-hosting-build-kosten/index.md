<!-- https://deploycenter.app/de/vergleich/selbst-hosten-oder-managed-hosting-build-kosten/ · 2026-12-30 · made by scripts/build-docs.py -->

# Selbst hosten (Coolify, Dokploy) oder Managed Hosting: Wer zahlt den Build?

Bei einem Managed Anbieter wird jeder Build gezählt, in Minuten, Credits oder Deployments. Auf dem eigenen Server mit Coolify oder Dokploy kostet ein Build nichts extra, nutzt aber denselben Prozessor und Speicher wie deine Live-Apps. Der Umzug auf den eigenen Server beseitigt unnötige Builds nicht; er ändert, wer sie spürt.

## Nebeneinander

|  | Eigener Server (Coolify, Dokploy) | Managed Anbieter (Vercel, Netlify, Render) |
| --- | --- | --- |
| Was ein Build nutzt | Prozessor, Speicher und Platte deines Servers | die Maschinen des Anbieters |
| Was du zahlst | den Server, ob er baut oder nicht | pro Minute, Credit oder Deploy, was über den Tarif hinausgeht |
| Zehn Pushes hintereinander | zehn Builds konkurrieren mit deinen Live-Apps, außer ein eigener Server baut | zehn Builds auf der Rechnung oder in der Warteschlange |
| Wenn es zu viel wird | Apps werden langsam, alte Images füllen die Platte | eine Grenze, eine Rechnung oder eine Pause |
| Wer es am Laufen hält | du: Updates, Backups, Zertifikate, Speicherplatz | der Anbieter |
| Builds pro Push stoppen | der Schalter Auto Deploy je Anwendung | eine Einstellung je Projekt, bei jedem Anbieter anders |

Diese Seite vergleicht, wie Kosten entstehen, und nennt keine Preise: Es entscheiden der Preis deines Servers und die Zahl deiner Builds, und beides kannst nur du nachsehen.

## Für deinen Fall ausrechnen

1. Zähle deine Builds: `deploys simulate` schätzt, wie viele die Pushes auf deine Deploy-Branches im Monat starten. Pushes auf andere Branches kommen dazu, wenn Previews an sind.
2. Beim Managed Anbieter lies den Build-Anteil der letzten Monatsrechnung. Für Vercel listet ihn `deploys costs`.
3. Für den eigenen Server nimm den Monatspreis und die Stunden, die du im Monat für Updates und Backups brauchst.

Sind die meisten Builds solche, die niemand ansieht, schalte sie zuerst ab und vergleiche dann noch einmal. Vielleicht ist die Rechnung beim Managed Anbieter dann klein genug, um zu bleiben.

## Den Build pro Push auf beiden Seiten abschalten

- **Coolify:** der Schalter Auto Deploy der Anwendung. [Schritte](https://deploycenter.app/de/anleitungen/coolify-auto-deploy-aus/).
- **Dokploy:** Auto Deploy in den Einstellungen der Anwendung. [Schritte](https://deploycenter.app/de/anleitungen/auto-deploy-bei-dokploy-und-dokku-abschalten/).
- **Managed Anbieter:** [der Schalter bei Vercel, Netlify, Render und Cloudflare im Vergleich](https://deploycenter.app/de/vergleich/push-builds-stoppen-vergleich/).

Deploy Center unterstützt Coolify neben den Managed Anbietern, was wartet, steht also in einer Liste.

## Fragen

### Sind Builds auf dem eigenen Server kostenlos?

Sie kosten kein zusätzliches Geld, brauchen aber Platz. Plane Speicher für einen Build zusätzlich zu dem ein, was deine Apps nutzen, oder baue auf einem zweiten Server.

### Bekomme ich Previews, wenn ich selbst hoste?

Coolify hat Preview-Deployments für Pull Requests. Jedes ist ein Build und eine laufende App auf deinem Server.

### Unterstützt Deploy Center Dokploy?

Nicht als eigenen Anbieter. Ein Deploy-Webhook lässt sich über den allgemeinen Hook-Provider nutzen.
