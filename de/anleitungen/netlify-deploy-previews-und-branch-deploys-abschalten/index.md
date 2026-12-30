<!-- https://deploycenter.app/de/anleitungen/netlify-deploy-previews-und-branch-deploys-abschalten/ · 2026-12-30 · made by scripts/build-docs.py -->

# Netlify Deploy Previews und Branch-Deploys abschalten

Gehe zu **Project configuration → Developer settings → Continuous deployment → Branches and deploy contexts** und wähle **Configure**. Stelle **Branch deploys** auf **None**, deaktiviere **Deploy Previews** und speichere. Es sind zwei Einstellungen, aber ohne Branch-Deploys bekommen auch Pull Requests in einen anderen Branch als Produktion [keine Preview](https://docs.netlify.com/deploy/deploy-types/deploy-previews/).

Produktions-Builds bleiben unberührt. Wie du auch die anhältst, steht in der Anleitung zu [Netlify Stop Builds](https://deploycenter.app/de/anleitungen/netlify-builds-stoppen/).

## 1. Branch-Deploys

1. Öffne **Branches and deploy contexts** und wähle **Configure**.
2. Wähle bei **Branch deploys** **None**.
3. Wähle **Save**.

## 2. Deploy Previews

1. Öffne **Branches and deploy contexts** und wähle **Configure**.
2. Deaktiviere **Deploy Previews**.
3. Wähle **Save**.

Die [Netlify-Doku](https://docs.netlify.com/deploy/deploy-types/deploy-previews/) beschreibt das für alle neuen Pull Requests.

## 3. Einen Deploy auslassen

Schreibe `[skip ci]` oder `[skip netlify]` in eine Commit-Nachricht, um diesen Branch- oder Produktions-Deploy auszulassen. Der nächste Commit ohne das Wort deployt wieder, samt den ausgelassenen Änderungen.

**Nachteile.** Wer prüft, hat keinen Preview-Link mehr am Pull Request. Sammle Rückmeldungen anders, oder behalte Deploy Previews und schalte nur Branch-Deploys ab.

## Wieder einschalten

Stelle an derselben Stelle **Branch deploys** auf **All** oder einzelne Branches und aktiviere **Deploy Previews** wieder.

## Fragen

### Stoppt das Produktions-Builds?

Nein. Nur Branch-Deploys und Deploy Previews.

### Sind Branch-Deploys standardmäßig an?

Nein. Netlify erzeugt keine, bis ein Owner oder Developer sie einrichtet. Deploy Previews werden für Pull Requests standardmäßig gebaut.

### Kann ich einen Branch behalten, etwa staging?

Ja. Statt **None** lässt du nur diesen Branch bei den Branch-Deploys stehen.
