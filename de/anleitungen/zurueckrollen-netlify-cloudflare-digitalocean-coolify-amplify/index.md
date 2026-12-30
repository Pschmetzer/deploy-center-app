<!-- https://deploycenter.app/de/anleitungen/zurueckrollen-netlify-cloudflare-digitalocean-coolify-amplify/ · 2026-12-30 · made by scripts/build-docs.py -->

# Zurückrollen auf Netlify, Cloudflare Pages, DigitalOcean, Coolify oder Amplify

`deploys rollback <projekt>` setzt die Produktion auf den Deploy vor dem Live-Deploy zurück, auf welchem Anbieter das Projekt auch liegt. `--dry-run` nennt vorher diesen Deploy und startet nichts. Netlify, Cloudflare Pages und DigitalOcean schalten auf einen Deploy um, der schon gebaut ist; Coolify baut nur neu, wenn das alte Image weg ist; Amplify baut den früheren Commit immer neu.

## 1. Sehen, wohin es geht

```
deploys rollback shop-web --dry-run         # zu welchem Deploy es zurückgeht, und was jetzt live ist
deploys rollback shop-web                   # fragt [y/N] und rollt dann zurück
deploys rollback shop-web <deploy-id>       # stattdessen zu diesem
```

Der Probelauf zeigt ID, Commit und Alter des Ziels und was jetzt live ist. Er ist im Beobachtermodus erlaubt. Ohne `--dry-run` fragt der Befehl im Terminal [y/N], bevor er zurückrollt; ohne Terminal (Skript, Cron, CI) bricht er ab, außer du gibst `--yes` an. Mach erst den Probelauf. In der Mac-App fragt **Live zurückrollen …**, bevor es startet.

## 2. Was jeder Anbieter tut

- **Netlify**: stellt den neuesten fertigen Produktions-Deploy wieder her, der älter ist als der Live-Deploy. Netlify hat seine Dateien noch, also ist er sofort live, und nichts baut.
- **Cloudflare Pages**: Die Produktion geht zum neuesten guten Produktions-Deployment vor dem Live-Deployment zurück, ohne neuen Build.
- **DigitalOcean App Platform**: zurück zum Deployment, das vor dem aktiven live war. Jeder Kandidat wird erst mit der Rollback-Prüfung von DigitalOcean geprüft, und der Rollback wird sofort festgeschrieben, damit die App nicht festgepinnt bleibt.
- **Coolify**: geht zum Commit des neuesten fertigen Deployments eines anderen Commits zurück. Liegt dieses Image noch auf dem Server, baut nichts; sonst baut Coolify es. Es braucht Coolify v4.3 oder neuer.
- **AWS Amplify Hosting**: Amplify hat für Git-Builds keinen sofortigen Rollback, also ist das ein neuer Build des neuesten früheren Commits, der gebaut hat. Er kostet Build-Minuten.

## 3. Nach dem Rollback

Ein Rollback macht keine Datenbank-Migration und keine geänderte Umgebungsvariable rückgängig. Ist Auto-Deploy noch an, deployt der nächste Push wieder, also fix vorwärts oder schalt es vorher ab. Frag die Seite, nicht das Dashboard: `deploys verify <projekt> --path /health` prüft sie nach einem Deploy und rollt bei einem 5xx von selbst zurück.

## 4. Ein bekannt guter Commit

`deploys pin shop-web --live` merkt sich den Commit, der live ist und funktioniert. `rollback --dry-run` nennt ihn dann, und `deploys pin restore shop-web --yes` geht später zu ihm zurück, auch mehrere Deploys weit.

## Fragen

### Welche Anbieter bauen bei einem Rollback neu?

AWS Amplify immer, Coolify, wenn das alte Image nicht mehr auf dem Server liegt. Netlify, Cloudflare Pages und DigitalOcean schalten auf einen Deploy um, der schon gebaut ist.

### Kann ich einen älteren Deploy als den davor wählen?

Ja: gib seine ID mit, `deploys rollback <projekt> <deploy-id>`. Bei Coolify gib stattdessen den Commit-Hash.

### Und Vercel, Render, Heroku oder Railway?

Sie rollen genauso zurück; Vercel und Render haben eine eigene Anleitung, Heroku, Railway und Firebase Hosting ihre.
