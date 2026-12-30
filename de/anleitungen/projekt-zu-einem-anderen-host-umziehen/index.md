<!-- https://deploycenter.app/de/anleitungen/projekt-zu-einem-anderen-host-umziehen/ · 2026-12-30 · made by scripts/build-docs.py -->

# Ein Projekt zu einem anderen Host umziehen

Richte das Projekt beim neuen Host neben dem alten ein, kopiere die Umgebungsvariablen, deploye und prüfe es unter der Adresse des neuen Hosts, und stell erst dann das DNS um. Das alte Projekt bleibt, bis du sicher bist, der Rückweg ist also wieder eine DNS-Änderung. Das Beispiel zieht shop von Vercel zu Netlify um.

Deploy Center legt keine Projekte an, verbindet keine Repositories und ändert kein DNS: das machst du in den Dashboards. Beim Rest hilft es. Wenn beide Hosts ein Projekt `shop` haben, schreib `vercel:shop` und `netlify:shop`.

## 1. Zuerst den Preis vergleichen

```
deploys move-cost --minutes 300 --gb 40 --current-min 0.01 --current-gb 0.15 --target-min 0.007 --target-gb 0.2
```

Das rechnet nur. Setz deine Minuten, deinen Traffic und deine Preise ein; die Zahlen oben sind erfunden. Exit-Code 1 heißt: der neue Host kostet mehr.

## 2. Den neuen Host einrichten

Leg das Projekt beim neuen Host an und verbinde dort das Repository. Dann:

```
deploys providers enable netlify
pbpaste | deploys netlify set-key
deploys netlify list
deploys netlify autodeploy-off shop
```

Die letzte Zeile stoppt Builds bei Pushes, sobald du die `ignore`-Zeile, die sie ausgibt, in `netlify.toml` gesetzt und den Befehl erneut aufgerufen hast. Siehe [Netlify](https://deploycenter.app/de/docs/netlify/).

## 3. Die Umgebungsvariablen kopieren

```
deploys env pull vercel:shop --target production
deploys env netlify:shop diff .env.shop.production
deploys env netlify:shop set DATABASE_URL
deploys env netlify:shop list
```

`pull` schreibt eine Datei, die nur du lesen kannst, und geht bei Vercel und Render. `diff` nennt, was dem neuen Host fehlt. `set` fragt den Wert ab, ohne ihn anzuzeigen. Werte, die ein Host geheim hält, lassen sich nicht zurücklesen: hol sie dort, wo du sie erzeugt hast. Lösch die Datei danach mit `rm .env.shop.production`.

## 4. Deployen und prüfen, bevor die Domain umzieht

```
deploys deploy netlify:shop --dry-run
deploys deploy netlify:shop
deploys watch netlify:shop
deploys verify netlify:shop --url https://shop-example.netlify.app --no-rollback
```

Die zweite Zeile startet einen echten Build und fragt vorher. `verify` fragt die Adresse, die du angibst.

## 5. Die Domain umstellen

```
deploys dns-watch shop.example.com --save
deploys domains netlify:shop
deploys dns-check netlify:shop
deploys dns-watch shop.example.com
```

Zuerst die Einträge sichern. Füge die Domain dem neuen Projekt hinzu und setz bei deinem DNS-Anbieter die Einträge, die `domains` zeigt. `dns-check` sagt `elsewhere`, solange ein Name noch auf einen anderen Host zeigt. Eine niedrige TTL einen Tag vorher macht beide Richtungen schneller.

**Der Preis dafür.** Einige Minuten lang erreichen Besucher mal den einen, mal den anderen Host, beide müssen also mit derselben Datenbank laufen. Eine Schemaänderung zwischen den Deploys bricht das.

## 6. Das alte Projekt stilllegen

```
deploys vercel autodeploy-off shop
deploys retire shop
```

Die erste Zeile stoppt Builds bei Pushes beim alten Host. Die zweite ist eine Checkliste (Domain, Datenbank, Cronjobs, Schlüssel, Hosting, Repository); sie ändert nichts.

## Der Rückweg

Setz die DNS-Einträge auf den Stand zurück, den `dns-watch` gesichert hat. Das alte Projekt und sein letzter Deploy sind noch da. Behalte es, bis ein paar normale Tage vergangen sind.

## Fragen

### Zieht Deploy Center das Projekt selbst um?

Nein. Projekt anlegen, Repository verbinden und DNS ändern bleiben bei dir. Ohne deinen Befehl wird nichts gebaut oder geändert.

### Von welchen Hosts kann ich Variablen kopieren?

`env pull` liest Vercel und Render. `env set` und `env diff` gehen auch bei Netlify und Coolify.
