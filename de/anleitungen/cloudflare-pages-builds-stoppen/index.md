<!-- https://deploycenter.app/de/anleitungen/cloudflare-pages-builds-stoppen/ · 2026-12-30 · made by scripts/build-docs.py -->

# So baut Cloudflare Pages nicht mehr bei jedem Push

Öffne im Pages-Projekt **Settings → Build → Branch control**, schalte die **automatischen Deployments des Produktions-Branches** aus und stell **Preview branch** auf **None**. Ein Push baut dann nichts und verbraucht keinen deiner monatlichen Builds mehr. Deploye von Hand, wenn du ausliefern willst.

Cloudflare rechnet nicht pro Build ab. Die Pages-Tarife haben eine **Grenze für die Zahl der Builds**, und jeder Push in ein verbundenes Repository, auch jeder Push in einen Vorschau-Branch, verbraucht einen Build. Häufiges Pushen kostet nicht mehr Geld, verbraucht aber das Kontingent, und Builds stauen sich hintereinander.

(picture: Mit Auto-Deploy baut jeder Push. Ohne warten die Pushes, und ein Deploy nimmt alle mit.)

## 1. Im Dashboard

1. Öffne **Workers & Pages**, dann dein Projekt, dann **Settings → Build → Branch control**.
2. Schalte **Enable automatic production branch deployments** aus.
3. Wähle unter **Preview branch** den Wert **None** und speichere.

**Was du dafür in Kauf nimmst.** Kein Push baut mehr etwas, auch keine Vorschau-Deployments je Pull Request. Ein per Direct Upload (wrangler) angelegtes Projekt hat keine Git-Verbindung. Pushes bauen es nie, und es gibt nichts abzuschalten.

## 2. Danach deployen

Ob Cloudflare ein Deployment baut, das du von Hand anlegst, während Produktions-Deployments aus sind, ist nicht dokumentiert. Vielleicht baut es, vielleicht legt es ein Deployment an, das übersprungen wird. Prüfe es mit einem echten Build, bevor du dich darauf verlässt, und behalte beim ersten Mal die Stage des Deployments im Auge.

## Cloudflare Pages in Deploy Center

[Deploy Center](https://deploycenter.app/de/) unterstützt Cloudflare Pages als Anbieter, den du zuschaltest: `deploys providers enable cloudflare`, dann `pbpaste | deploys cloudflare set-key` mit einem API-Token, der **Cloudflare Pages: Edit** hat. `deploys cloudflare off <projekt>` schaltet beide Schalter aus und merkt sich den vorherigen Stand. `deploys cloudflare selftest <projekt> --yes` führt den oben beschriebenen einen echten Build aus. `deploys cloudflare deploy <projekt>` deployt den neuesten Commit des Produktions-Branches. Sind die Push-Deploys aus, braucht das vorher einen bestandenen Selftest oder die Option `--toggle`. `deploys cloudflare on <projekt>` setzt die alten Werte zurück. Details: [die Doku zum Cloudflare-Pages-Anbieter](https://deploycenter.app/de/docs/cloudflare-pages/).

Ein Beispiel: 3 Projekte × 30 Pushes am Tag sind 90 Builds am Tag, rund 1.980 in einem Monat mit 22 Arbeitstagen. Ein Deploy pro Projekt und Tag macht daraus 66. Rechnet dein Tarif Builds ab, nimm das mal deinen eigenen Preis pro Build: [der Rechner mit diesen Zahlen](https://deploycenter.app/de/vercel-build-kosten-rechner/?p=3&u=30&d=1&w=22).

**Lieber per Skript?** Der [Abschalt-Skript-Generator](https://deploycenter.app/de/abschalt-skript-generator/) schreibt für deinen Anbieter eines, das Auto-Deploy abschaltet, und eines, das ihn wieder einschaltet.

## Fragen

### Berechnet Cloudflare jeden Build?

Nein. Die Pages-Tarife haben stattdessen eine Grenze für die Zahl der Builds pro Monat. Jeder Push in ein verbundenes Repository verbraucht einen Build, ebenso jeder Push in einen Vorschau-Branch.

### Welche Einstellungen stoppen Builds bei Push?

Die automatischen Produktions-Deployments und der Preview-Branch unter Settings → Build → Branch control. Beide müssen aus sein, damit ein Push nichts baut.

### Bauen Direct-Upload-Projekte bei Push?

Nein. Ein Projekt, das per Direct Upload mit wrangler angelegt wurde, hat keine Git-Verbindung, Pushes bauen es also nie.

### Unterstützt Deploy Center Cloudflare Pages?

Ja, als Anbieter, den du zuschaltest: deploys providers enable cloudflare. Deploy Center schaltet beide Schalter aus, merkt sich die alten Werte und kann sie wieder setzen.
