<!-- https://deploycenter.app/de/anleitungen/vercel-rolling-releases-skew-protection-oder-rollback/ · 2026-12-30 · made by scripts/build-docs.py -->

# Vercel Rolling Releases, Skew Protection oder Rollback: was wann?

Ein Rolling Release gibt einem neuen Deployment zuerst nur einen Teil des Verkehrs. Skew Protection lässt eine schon geladene Seite mit der Serverversion sprechen, aus der sie stammt. Ein Rollback stellt ein früheres Deployment wieder her.

## Rolling Releases: merken, bevor es alle merken

Rolling Releases gibt es für [Pro (ein Projekt) und Enterprise](https://vercel.com/docs/rolling-releases). Du legst Stufen fest, jede schickt einen größeren Anteil des Verkehrs auf die neue Version; die letzte ist 100 %. Sehen die Zahlen schlecht aus, nutze **Abort** auf der Seite Rolling Releases oder [Instant Rollback](https://vercel.com/docs/instant-rollback).

## Skew Protection: keine gemischten Versionen

Nach einem Deploy läuft in offenen Tabs noch der alte Client-Code. [Skew Protection](https://vercel.com/docs/skew-protection) hält Client und Server auf derselben Version, für Pro- und Enterprise-Teams, bis zu einem Höchstalter, das du setzt. Ein gelöschtes Deployment lässt sich so nicht mehr ausliefern.

## Rollback: zurück

Ein Rollback behebt nicht die Ursache und nimmt keine Datenbank-Migration zurück. Er macht ein früheres Deployment wieder live. So geht es: [Vercel oder Render zurückrollen](https://deploycenter.app/de/anleitungen/deploy-zurueckrollen-vercel-render/).

| Problem | Werkzeug |
| --- | --- |
| Ich bin nicht sicher, ob die neue Version gut ist | Rolling Release |
| Offene Tabs brechen nach einem Deploy | Skew Protection |
| Die Version ist live und kaputt | Rollback |

**Nachteile.** Während eines Rolling Release laufen zwei Versionen nebeneinander, beide müssen mit denselben Daten zurechtkommen.

## Abschalten

Schließe ein laufendes Release erst ab oder brich es ab; [Deaktivieren wirkt nur auf künftige Deployments](https://vercel.com/docs/rolling-releases). Deaktiviere dann Rolling Releases in den Projekteinstellungen und schalte Skew Protection dort wieder aus, wo du sie eingeschaltet hast.

## Fragen

### Ersetzt ein Rolling Release das Testen?

Nein. Es begrenzt nur, wie viele Besucher eine schlechte Version sehen.

### Bleibt nach einem Rollback etwas zurück?

Das Projekt bleibt im zurückgerollten Zustand, bis du wieder ein Deployment beförderst.

### Steuert Deploy Center Rolling Releases?

Nein. Es deployt und rollt zurück; die Stufen verwaltest du bei Vercel.
