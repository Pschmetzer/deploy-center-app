<!-- https://deploycenter.app/de/anleitungen/bereitschaft-und-uebergabe-fuer-deploys/ · 2026-12-30 · made by scripts/build-docs.py -->

# Bereitschaft und Übergabe für deine Deploys, ohne Pager-Dienst

`deploys oncall rota alex,sam,kim` gibt jeder Person eine Woche, ab diesem Montag; `swap` tauscht einen Tag, ohne die Rota anzufassen. Wer Bereitschaft hat, steht dann dort, wo es hilft: in `deploys failing`, im Digest und in der Übergabe. `deploys claim` und `deploys ack` sagen „ich bin dran“ für einen Fehlschlag, damit niemand doppelt anfängt, und `deploys handover` fasst für die nächste Person zusammen. Nichts hier deployt oder rollt zurück.

## 1. Die Rota festlegen

```
deploys oncall rota alex,sam,kim          # one week each, from this Monday (8 weeks)
deploys oncall set kim --from 2027-01-04  # or by hand, from a day
deploys oncall swap 2026-12-24 sam        # one day with someone else; the rota stays
deploys oncall                            # who is on call today
deploys oncall list
deploys oncall at 2026-12-31
```

Namen sind einfacher Text bis 60 Zeichen, ohne Komma: eine Person, ein Team, ein Kanal. Ein Tausch erscheint als „that day only“ mit der Person, die er ersetzt, und `swap 2026-12-24 --undo` nimmt ihn zurück.

## 2. Wenn etwas fehlschlägt

```
deploys failing                         # what fails now, its owner, who is on call
deploys claim shop-web "looking at the build" --for 2h
deploys ack shop-web "lockfile, fix in review"
deploys failing --unacked                # what fails and nobody has taken (exit 1)
deploys handover                        # for the next person: failing, notes, the window, who is next
```

`failing` liest nur das Journal und antwortet deshalb in Millisekunden, auch aus einem Cron-Job oder einem Shell-Prompt. Ein Claim läuft von selbst ab (5 Minuten bis 24 Stunden) oder mit `claim --done`; ein Ack endet mit dem nächsten Start oder Fehlschlag des Projekts.

## 3. Die Übergabe

`deploys handover` fragt keinen Anbieter und kein GitHub: was gerade fehlschlägt, die Notizen des letzten Tages (`deploys note <projekt> "text"`), Zahlen, das Deploy-Fenster und seine nächste Änderung, wer Bereitschaft hat und wer ab welchem Tag folgt, und die offenen Claims. `--hours 48` schaut weiter zurück, `--json` für einen Bot. Füg es beim Schichtwechsel in den Team-Kanal ein.

## 4. Für Agenten und die Statusseite

Ein KI-Agent mit dem [MCP-Server](https://deploycenter.app/de/docs/integrations/mcp/) fragt mit `deploys_oncall`, `deploys_failing` und `deploys_handover`; der Prompt `incident` nennt zuerst, wer Bereitschaft hat. Für Menschen außerhalb des Teams siehe [eine Statusseite für deine Deploys](https://deploycenter.app/de/anleitungen/deploy-statusseite-einrichten/).

## Fragen

### Alarmiert es jemanden?

Nein. Es weiß nur, wer Bereitschaft hat, und sagt es dort, wo du hinschaust: `failing`, der Digest, die Übergabe. Für eine Nachricht richte die tägliche Zusammenfassung oder `DEPLOYS_NOTIFY_CMD` auf euren Chat.

### Wo liegt die Rota?

Im Konfigurationsordner auf deinem Mac. `deploys lint` prüft ihre Daten und Namen.

### Kann ein Claim oder ein Ack etwas starten?

Nein. Beide schreiben eine Zeile ins Journal. Nichts startet einen Build, einen Deploy oder einen Rollback ohne Klick oder einen Befehl mit `--yes`.
