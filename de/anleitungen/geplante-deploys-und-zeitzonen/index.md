<!-- https://deploycenter.app/de/anleitungen/geplante-deploys-und-zeitzonen/ · 2026-12-30 · made by scripts/build-docs.py -->

# Alles Geplante und das Deploy-Fenster in den Zeitzonen deines Teams

`deploys agenda` listet alles, was für die nächsten Tage geplant ist, das Früheste zuerst: den täglichen Deploy, den morgendlichen Prepare-Job, einmalige Deploys (`deploy-at`), den nächtlichen Check und den Abendbericht. Ein Lauf, der deployen würde, während das Deploy-Fenster geschlossen ist, wird markiert, sodass du vorher siehst, dass er abgelehnt würde. `deploys zones` zeigt die Sperrzeiten des Fensters nebeneinander in den Zeitzonen deines Teams, damit „Freitag ab 15:00“ auch in New York und Tokio richtig gelesen wird. Beide lesen nur.

## 1. Alles Geplante

```
deploys agenda                   # die nächsten 7 Tage
deploys agenda --days 14 --zones America/New_York
```

Die Antwort (erfundene Namen; die Ausgabe ist englisch):

```
Planned for the next 7 day(s):
  Mon 2026-12-14 03:00  nightly    security check of every repo
  Mon 2026-12-14 20:00  evening    evening report
  Fri 2026-12-18 16:00  deploy-at  vercel:shop-web   CLOSED: Friday afternoon (it would be refused)
```

Die Zeiten sind die dieses Rechners. Nur Läufe, die deployen können, werden gegen das Fenster geprüft; der nächtliche Check und der Abendbericht deployen nicht.

## 2. Das Fenster in jeder Zone

```
deploys zones --zones Europe/Berlin,America/New_York,Asia/Tokyo
deploys zones --at 18:00         # 18:00 hier: wie spät bei den anderen, Fenster offen?
```

```
Closed times of the deploy window, next 7 days (window.json read in Europe/Berlin):
  Europe/Berlin            America/New_York         Asia/Tokyo               reason
  Fri 12-18 15:00 - 24:00  Fri 12-18 09:00 - 18:00  Fri 12-18 23:00 - Sat 12-19 08:00  Friday afternoon
```

Das Fenster wird in seiner eigenen `tz` gelesen, sonst in der Zone dieses Rechners, so wie `deploys window` es liest; eine Regel über Mitternacht gehört zu dem Tag, an dem sie beginnt.

## 3. Die Zonen des Teams speichern

Ohne `--zones` kommt die Liste aus `zones.json` im Konfigurationsordner, höchstens sechs Zonen, sonst die Zone dieses Rechners und UTC:

```
{"zones": ["Europe/Berlin", "America/New_York", "Asia/Tokyo"]}
```

`deploys agenda --zones` ohne Namen zeigt dann jede Zeit auch in diesen Zonen.

## 4. Das Geplante einrichten

Ein täglicher Deploy: [einmal am Tag nach Plan deployen](https://deploycenter.app/de/anleitungen/taeglicher-deploy-nach-zeitplan/). Die Sperrzeiten: [ein Deploy-Freeze für Freitagnachmittag](https://deploycenter.app/de/anleitungen/deploy-freeze-freitag/) und [Freezes im Kalender](https://deploycenter.app/de/anleitungen/deploy-freezes-im-kalender/). Eine Zeit, die früher gut lief: [die beste Zeit zum Deployen](https://deploycenter.app/de/anleitungen/beste-zeit-zum-deployen/).

## Fragen

### Startet agenda etwas?

Nein. Es liest die gespeicherten Pläne und das Fenster und zeigt sie an. Ein geplanter Deploy läuft nur so, wie du ihn eingerichtet hast, mit seinem eigenen `--yes`.

### Was, wenn ein Plan in ein geschlossenes Fenster fällt?

Agenda markiert ihn mit „it would be refused“. Verschieb den Plan oder das Fenster; ein Deploy kommt nur mit `--force "warum"` durch ein geschlossenes Fenster.

### Kommt es mit der Zeitumstellung klar?

Ja. Jede Zeit wird für ihr eigenes Datum in jeder Zone berechnet, sodass eine Woche über eine Zeitumstellung die richtigen Stunden zeigt.
