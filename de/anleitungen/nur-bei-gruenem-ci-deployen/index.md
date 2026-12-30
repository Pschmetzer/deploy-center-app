<!-- https://deploycenter.app/de/anleitungen/nur-bei-gruenem-ci-deployen/ · 2026-12-30 · made by scripts/build-docs.py -->

# Nur bei grünem CI deployen

Führe `deploys deploy-changed --when-green --yes` aus. Je Projekt liest es die Checks des Head-Commits, wartet, solange sie laufen, überspringt das Projekt, wenn sie fehlschlugen, und deployt, bei Anbietern, die einen bestimmten Commit deployen können, genau den Commit, den es geprüft hat.

## 1. Schalte es für einen Deploy ein

```
deploys deploy-changed --when-green --yes
deploys deploy-changed --when-green --wait 45m --yes --json   # ein JSON-Eintrag je Projekt
```

Ohne `--yes` zeigt es nur, was es deployen würde. Die CLI liest den kombinierten Status und die Check-Runs des Head-Commits über `gh api`; `gh` muss also angemeldet sein.

## 2. Was jeder CI-Zustand bewirkt

| CI | Was passiert |
| --- | --- |
| grün (bestanden, übersprungen oder neutral) | deployt, genau auf diesem Commit, wo der Anbieter einen bestimmten Commit deployen kann |
| gar keine Checks | deployt, denn es gibt nichts abzuwarten |
| ausstehend (wartet oder läuft) | wird nach 10 s, 20 s, 40 s usw. erneut gefragt (höchstens 2 Minuten Abstand), bis `--wait` (Standard `30m`) |
| rot (Fehler, Timeout, Abbruch, Aktion nötig) | übersprungen, mit den fehlgeschlagenen Checks |
| GitHub nicht erreichbar | wie ausstehend behandelt; übersprungen, sobald `--wait` abläuft |

Die Projekte werden in Runden geprüft, ein langsames CI hält die anderen also nicht auf. Ein Push, der während des Wartens ankommt, geht im nächsten Lauf raus, nicht ungeprüft in diesem.

## 3. Zwei Einstellungen

- `DEPLOYS_CI_GRACE` (Standard 90 Sekunden): Ein Commit, der jünger ist und noch keinen Check hat, zählt als „CI hat nicht begonnen“, also ausstehend, nicht als „keine Checks“. Erhöhe den Wert bei langsamen Runnern.
- `DEPLOYS_CI_IGNORE`: ein regulärer Ausdruck für Check-Namen, die nicht zählen, für einen optionalen Check, der immer rot ist, zum Beispiel `DEPLOYS_CI_IGNORE='^(codecov|lint-optional)'`. Ohne ihn hält ein solcher Check jeden Deploy auf.

## 4. Frage nach einem Commit

```
deploys ci owner/repo <sha-or-branch> --wait 10m
```

Exit-Code 0 heißt grün oder keine Checks, 1 heißt rot, und 2 heißt: Checks laufen noch oder GitHub ist nicht erreichbar. Mit `--json` ist der Exit-Code immer 0 und das Urteil steht in der Antwort, was zu einem Skript passt, das selbst entscheidet.

**In der App hält ein rotes CI keinen Deploy auf.** Die Zeile zeigt „CI ist rot“ mit den fehlgeschlagenen Checks, und Deploy startet trotzdem. Die Regel oben gilt für die CLI, CI-Jobs und geplante Deploys.

## 5. Stattdessen beim Anbieter

Render hat denselben Gedanken eingebaut: Stelle Auto-Deploy auf **After CI Checks Pass**, und ein Push, dessen Checks fehlschlagen, deployt nicht. Dabei bleibt Auto-Deploy an; mit `--when-green` bleibt die Entscheidung bei dir. Siehe [Auto-Deploy bei Render abschalten](https://deploycenter.app/de/anleitungen/render-auto-deploy-abschalten/).

## Fragen

### Deployt `--when-green` ein Projekt ganz ohne CI?

Ja. Ohne Checks gibt es nichts abzuwarten, also deployt es. Ein Commit, der jünger als `DEPLOYS_CI_GRACE` Sekunden ist und noch keinen Check hat, zählt stattdessen als ausstehend.

### Was, wenn ein optionaler Check immer rot ist?

Setze `DEPLOYS_CI_IGNORE` auf einen regulären Ausdruck für seinen Namen, damit er nicht jeden Deploy aufhält.

### Welcher Commit wird deployt?

Der geprüfte Commit (`--sha`), bei Anbietern, die einen bestimmten Commit deployen können, etwa Vercel, Render und AWS Amplify. Netlify und Cloudflare Pages können das nicht; dort startet ein Build vom neuesten Commit des Branches, der neuer sein kann als der geprüfte. Bei den anderen geht ein neuerer Push im nächsten Lauf raus.

### Funktioniert es in CI oder einem geplanten Job?

Ja. Kombiniere es mit einem Zeitplan, siehe [täglicher Deploy](https://deploycenter.app/de/anleitungen/taeglicher-deploy-nach-zeitplan/), und gib dem Job ein `GH_TOKEN`.
