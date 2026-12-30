<!-- https://deploycenter.app/de/blog/was-ein-preview-build-kostet/ · 2026-12-30 · made by scripts/build-docs.py -->

# Was ein Preview-Build kostet und wie du deine siehst

Eine Preview ist ein voller Build, keine günstige Kopie. Jeder Push auf einen Branch mit offenem Pull Request baut eine, und jedes verbundene Projekt baut seine eigene. Liste zuerst, was es gibt, und entscheide dann, welche ein Mensch öffnet.

## Eine Preview kostet so viel wie ein Production-Build

Der Anbieter baut denselben Code mit denselben Schritten, eine Preview dauert also etwa so lange wie ein Production-Build. Der Unterschied ist nur, wer sie ansieht. Ein Production-Build bedient Besucher; eine Preview bedient einen Reviewer, und gibt es keinen, bedient sie niemanden. Eine Ausnahme: In Netlifys Credit-Tarifen kosten Deploy-Previews beim Bauen 0 Credits.

## Sieh, was es gibt

```
deploys vercel previews web
deploys env-diff web
```

`previews` listet die neueste Preview je Pull Request mit URL (Vercel, Netlify und Cloudflare Pages; es liest nur). `env-diff` gibt die Variablennamen aus, die es in Production, aber nicht in Preview gibt, und umgekehrt, nie die Werte. Eine Preview mit fehlender Variable scheitert oder sieht falsch aus, und das verschwendet Build und Review.

## Warum die Schätzung sie auslässt

`deploys simulate` zählt Pushes auf den Deploy-Branch, Previews stecken also nicht in seiner Zahl. Der [Rechner](https://deploycenter.app/de/vercel-build-kosten-rechner/) bezieht sie ein, wenn du sie im Regler für Pushes mitzählst: Pushes auf jeden Branch bauen bei Vercel eine Preview. Für eine echte Zahl lies die Build-Kosten des letzten Monats auf der Nutzungsseite und teile sie durch die Builds in der Deployments-Liste.

## Wann sich eine Preview lohnt

Wenn jemand sie öffnet: ein Pull Request von einem Menschen, der um Review bittet, eine sichtbare Änderung, eine riskante. Für den Rest siehe [Previews sind für Menschen](https://deploycenter.app/de/blog/previews-sind-fuer-menschen/). Um bewusst eine zu bauen, nimm `deploys deploy <project> --preview` bei einem Anbieter mit Previews.

## Fragen

### Ist eine Preview günstiger als Production?

Nicht von Haus aus. Sie baut denselben Code, rechne also mit ähnlichen Minuten.

### Kann ich eine Preview im Terminal starten?

Ja, wo der Anbieter Previews hat: `deploys deploy <project> --preview` bei Vercel, Cloudflare Pages und AWS Amplify.

### Zeigt env-diff Geheimnisse?

Nein. Es gibt nur Namen aus, nie Werte.
