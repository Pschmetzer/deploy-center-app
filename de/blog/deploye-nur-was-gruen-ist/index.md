<!-- https://deploycenter.app/de/blog/deploye-nur-was-gruen-ist/ · 2026-12-30 · made by scripts/build-docs.py -->

# Deploye nur, was grün ist

Wenn du von Hand deployst, kannst du den Commit deployen, der CI bestanden hat, statt was der Branch-Kopf gerade ist. Die Prüfung behandelt Grün und keine Checks als Freigabe, wartet bei Ausstehend und überspringt Rot, und sie deployt genau den Commit, den sie geprüft hat.

## Was jeder Zustand bewirkt

- **Grün** (bestanden, übersprungen oder neutral): deployt, genau bei diesem Commit.
- **Gar keine Checks:** deployt, da es nichts abzuwarten gibt.
- **Ausstehend:** erneut gefragt nach 10 s, 20 s, 40 s, höchstens 2 Minuten auseinander, bis `--wait` (Standard 30 Minuten).
- **Rot** (Fehler, Timeout, Abbruch, Aktion nötig): übersprungen, mit den fehlgeschlagenen Checks.
- **GitHub nicht erreichbar:** wie Ausstehend behandelt.

## Ausführen

```
deploys deploy-changed --when-green --wait 45m --yes
deploys ci owner/repo main
```

Der zweite Befehl prüft einen Commit oder Branch und endet mit Exit 0 bei Grün oder ohne Checks, 1 bei Rot und 2 bei Ausstehend oder nicht erreichbar. Mit `--json` ist der Exit-Code immer 0 und das Urteil steht in der Antwort.

## Ein junger Commit hat noch keine Checks

Ein Commit, der jünger ist als `DEPLOYS_CI_GRACE` (standardmäßig 90 Sekunden) und noch keinen Check hat, zählt als ausstehend, nicht als keine Checks. Erhöhe den Wert für langsame Runner. `DEPLOYS_CI_IGNORE` nimmt einen regulären Ausdruck für einen optionalen Check, der immer rot ist.

## In der App ist es anders

In der App hält ein rotes CI einen Deploy nicht zurück. Die Zeile sagt "CI is red" mit den fehlgeschlagenen Checks, und Deploy startet trotzdem. Der Schalter "Only when checks are green" wurde entfernt. Nimm die CLI, wo die Regel gelten muss.

## Fragen

### Was, wenn während des Wartens ein Push eintrifft?

Der geprüfte Commit wird deployt, der neue Push geht im nächsten Lauf raus.

### Hält ein langsames CI die anderen auf?

Nein. Projekte werden in Runden geprüft, und jedes startet, sobald sein eigener Commit grün ist.

### Was sagt der Exit-Code von deploy-changed?

Mit `--strict` ist er 2, wenn ein Projekt wegen rotem oder ausstehendem CI übersprungen wurde.
