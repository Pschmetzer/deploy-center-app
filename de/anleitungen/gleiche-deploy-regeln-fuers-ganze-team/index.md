<!-- https://deploycenter.app/de/anleitungen/gleiche-deploy-regeln-fuers-ganze-team/ · 2026-12-30 · made by scripts/build-docs.py -->

# Gleiche Deploy-Regeln fürs ganze Team: eine Datei im Repo, Beobachter und ein Vier-Augen-Prinzip

Leg eine `deploy-center.json` ins Wurzelverzeichnis des Repos. Das Deploy Center jedes Teammitglieds liest sie mit dessen eigenem `gh`-Login, also sind Deploy-Fenster, Sperren, Gruppen und die Zahl der Freigaben auf jedem Mac gleich, ohne Server dazwischen. Ein Mac oder ein CI-Job kann Beobachter sein, der schaut, aber nie deployt, und `"approvals": 1` lässt einen Produktions-Deploy auf ein freigebendes Review einer anderen Person warten. Das hält ein Team einheitlich; es ersetzt nicht die Rollen der Plattformen oder Branch Protection.

## 1. Die gemeinsame Datei schreiben

```
{
  "$schema": "https://deploycenter.app/schema/deploy-center.schema.json",
  "version": 1,
  "approvals": 1,
  "window": { "days": ["mon", "tue", "wed", "thu"], "from": "09:00", "to": "16:00", "tz": "Europe/Berlin" },
  "projects": {
    "shop-web": { "platform": "vercel", "branch": "main" },
    "shop-api": { "platform": "render", "approvals": 2 },
    "shop-docs": { "platform": "vercel", "approvals": 0 }
  },
  "groups": { "shop": ["shop-api", "shop-web"] },
  "observers": ["a-github-login"]
}
```

Schlüssel auf oberster Ebene gelten für jedes Projekt, das aus dem Repo deployt; `projects.<name>` überschreibt sie für eines. `groups.shop` deployt zuerst `shop-api` und `shop-web`, sobald es live ist. Eine `freeze`-Liste sperrt Deploys für eine Spanne von Tagen auf jedem Mac. Mit `$schema` prüft dein Editor die Datei beim Tippen.

Hat dieser Mac schon Einstellungen für das Repo, gibt `deploys team init example-org/shop` daraus einen ersten Entwurf aus (es schreibt nichts).

## 2. Auf jedem Mac prüfen und lesen

```
deploys team validate deploy-center.json   # die Datei vor dem Commit prüfen (ohne Netz)
deploys team add example-org/shop          # hier fängt ein neues Teammitglied an
deploys config                             # jeder Wert und die Datei, aus der er kommt
deploys team doctor                        # wer du bist, welche Dateien nicht lesbar waren
```

Jeder Mac liest die Datei von GitHub und behält sie zehn Minuten; ohne GitHub nimmt er die gespeicherte Kopie und markiert sie als veraltet. Dein eigener Mac kann die Regeln des Teams nur verschärfen: Eine höhere lokale Zahl an Freigaben zählt, eine niedrigere nicht, und Beobachterlisten werden zusammengelegt.

## 3. Beobachter schauen, deployen nie

```
deploys readonly on                        # dieser Mac darf schauen, nicht deployen
DEPLOYS_READONLY=1 deploys status          # dasselbe für einen Befehl oder einen CI-Job
```

Ein GitHub-Login in `observers`, der Schalter `readonly` (auch unter Einstellungen → Team) oder `DEPLOYS_READONLY=1` lässt jeden Befehl, der bei einem Anbieter etwas ändern würde, anhalten, bevor er etwas aufruft. In der App verschwinden die Deploy-Knöpfe, und die Fußzeile sagt **Beobachter**. Lesen, Ignorieren und deine eigenen Schlüssel bleiben erlaubt.

## 4. Eine zweite Person für Produktion

```
deploys team ask shop-web                  # was ein Produktions-Deploy noch braucht, und der PR zum Freigeben
deploys deploy shop-web                    # zählt freigebende Reviews und deploy-approved-by-Labels
deploys deploy shop-web --force "Hotfix für den Checkout-Ausfall"   # bewusst, mit Journal-Eintrag
deploys team journal                       # freigegebene und erzwungene Deploys
```

Ein Produktions-Deploy braucht dann Freigaben für genau diesen Commit von anderen als dir: ein freigebendes Review auf seinem Pull Request oder das Label `deploy-approved-by:<login>`, von dieser Person selbst gesetzt. Deine eigenen Reviews zählen nie, Vorschauen brauchen keine, und mit `"approvalsValidHours": 24` laufen Freigaben ab. `--force` braucht einen Grund und landet im Team-Journal. `integrations/notify/notify.sh --ask shop-web` schickt die Anfrage in den Team-Chat.

## Fragen

### Braucht Deploy Center für den Team-Modus einen Server?

Nein. Die gemeinsamen Regeln sind eine Datei in deinem Repo, Freigaben sind GitHub-Reviews oder Labels, und jeder Mac liest beides mit seinem eigenen gh-Login.

### Kann jemand im Team weiter aus dem Vercel- oder Render-Dashboard deployen?

Ja. Der Team-Modus macht den vereinbarten Weg zum einfachen und schreibt jede Ausnahme auf; durchsetzen lassen sich Regeln mit den Rollen der Anbieter und GitHub Branch Protection.

### Kann mein eigener Mac die Regeln des Teams lockern?

Nein. Eine lokale Datei kann die Zahl der Freigaben erhöhen oder Beobachter hinzufügen, nie senken oder entfernen. An einer fehlenden Freigabe vorbei geht es nur mit --force und einem Grund, der ins Journal kommt.
