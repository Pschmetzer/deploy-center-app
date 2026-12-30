<!-- https://deploycenter.app/de/anleitungen/bekannt-guten-commit-merken/ · 2026-12-30 · made by scripts/build-docs.py -->

# Einen bekannt guten Commit merken und in einem Schritt dorthin zurück

`deploys pin <Projekt> --live` merkt sich den Commit des neuesten Produktions-Deploys, der funktioniert hat, als bekannt gut, mit einer Notiz. Geht ein späterer Deploy schief, bringt `deploys pin restore <Projekt> --yes` dich dorthin zurück: ein Rollback auf diesen Deploy, wenn das Journal seine ID kennt, sonst ein neuer Build dieses Commits. Ohne `--yes` sagt es nur, was es täte.

## 1. Vor einer riskanten Änderung merken

```
deploys pin shop-web --live "vor dem Umbau des Checkouts"   # der neueste Produktions-Deploy, der lief
deploys pin shop-api 3f2a9c1                              # oder ein Commit, den du nennst
deploys pin --all --live                                  # jedes Projekt, das das Journal live sah
deploys pin                                               # jeder Pin, der neueste zuerst
```

```
Pinned 3f2a9c1 as known good for shop-web. Back to it later: deploys pin restore shop-web --yes
```

Ein Commit hat 7 bis 40 Hex-Zeichen. Die Pins liegen in `pins.json` im Konfigurationsordner; `deploys pin shop-web --remove` vergisst einen.

## 2. Dorthin zurück

```
deploys pin restore shop-web          # sagt, was es täte, startet nichts
deploys pin restore shop-web --yes    # geht zum Pin zurück
```

```
deploys pin restore shop-web --yes would roll production back to deploy dpl_8xQ2 (commit 3f2a9c1); nothing builds.
Nothing was started.
```

Ein Rollback auf den gemerkten Deploy baut nichts. Hat das Journal keine Deploy-ID dafür, wird der Commit neu gebaut und live gestellt, das kostet einen Build; der Probelauf sagt, welches von beiden es wird. Die Ausgabe ist englisch.

## 3. Wo der Pin auftaucht

`deploys rollback --dry-run` und die Rollback-Frage der Mac-App nennen den Pin, damit der bekannt gute Commit vor dir liegt, wenn du entscheidest. Siehe [ein Vercel- oder Render-Deployment zurückrollen](https://deploycenter.app/de/anleitungen/deploy-zurueckrollen-vercel-render/).

## 4. Zur Gewohnheit machen

Merk dir nach einem guten Release jedes Projekt mit `deploys pin --all --live`, etwa aus demselben Skript, das deine [Prüfung nach jedem Deploy](https://deploycenter.app/de/anleitungen/automatischer-rollback-nach-deploy/) ausführt. Ein Pin ist nur eine Notiz in einer Datei, bis du ihn zurückspielst.

## Fragen

### Hält ein Pin neue Deploys auf?

Nein. Ein Pin merkt sich nur einen Commit. Deploys laufen weiter wie bisher; um ein Projekt für Starts zu sperren, nimm [deploys lock](https://deploycenter.app/de/anleitungen/projekt-sperren-oder-deploys-begrenzen/).

### Was, wenn der gemerkte Deploy beim Anbieter weg ist?

Dann baut das Zurückspielen den Commit mit `deploy --sha` neu, das kostet einen Build. Der Commit muss noch im Repository sein.

### Startet restore ohne Rückfrage?

Nie. Ohne `--yes` zeigt es, was es täte, und startet nichts.
