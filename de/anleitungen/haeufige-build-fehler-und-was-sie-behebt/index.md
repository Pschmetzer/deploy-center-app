<!-- https://deploycenter.app/de/anleitungen/haeufige-build-fehler-und-was-sie-behebt/ · 2026-12-30 · made by scripts/build-docs.py -->

# Häufige Build-Fehler und was sie meistens behebt

Die meisten roten Builds haben eine von wenigen Ursachen: eine veraltete Lock-Datei, zu wenig Speicher, die falsche Node-Version, eine fehlende Umgebungsvariable oder ein fehlendes Modul. Such die Zeile in der Tabelle und nimm den Befehl daneben. Deploy Center erkennt diese Zeilen im Build-Log und zeigt den Hinweis darüber.

## Pakete installieren

| Im Log | Was es bedeutet | Was hilft |
| --- | --- | --- |
| `ERR_PNPM_OUTDATED_LOCKFILE`, `npm ci can only install` | `package.json` und Lock-Datei passen nicht zusammen | lokal installieren, die Lock-Datei committen |
| `ERESOLVE unable to resolve dependency tree` | zwei Pakete wollen Versionen, die nicht zusammenpassen | das ältere aktualisieren, oder `npm install --legacy-peer-deps` |
| `401 Unauthorized`, `403 Forbidden` | ein privates Paket oder eine API hat das Token abgelehnt | Token erneuern und beim Anbieter eintragen |
| `ECONNRESET`, `ETIMEDOUT` | ein Download wurde abgebrochen | neu bauen; meist ist es kurz |
| `429 Too Many Requests` | die Registry begrenzt Anfragen | in ein paar Minuten neu bauen, oder ein Token nutzen |
| `gyp ERR!` | ein natives Modul ließ sich nicht kompilieren | eine Version mit fertigen Binärdateien oder eine andere Node-Version |

## Bauen

| Im Log | Was es bedeutet | Was hilft |
| --- | --- | --- |
| `JavaScript heap out of memory`, `exit code 137` | dem Build ging der Speicher aus | `NODE_OPTIONS=--max-old-space-size=4096`, oder kleinere Schritte |
| `The engine "node" is incompatible` | die Node-Version passt nicht | `engines.node` in `package.json` setzen |
| `Cannot find module`, `Module not found` | ein Import zeigt ins Leere | Groß- und Kleinschreibung prüfen: macOS ignoriert sie, die Build-Maschine nicht |
| `error TS2…`, `Type error:` | ein TypeScript-Fehler | lokal `npx tsc --noEmit` |
| `Failed to collect page data` | Next.js ist beim Vorbereiten einer Seite gescheitert | die Seite als dynamisch markieren, oder beheben, was sie liest |
| `@prisma/client did not initialize` | der Prisma-Client wurde nicht erzeugt | `npx prisma generate` als Teil des Builds |
| `ERR_OSSL_EVP_UNSUPPORTED` | ein altes webpack trifft auf OpenSSL 3 | das Build-Werkzeug aktualisieren |
| `ENOSPC` | die Platte der Build-Maschine ist voll | den Build-Cache beim Anbieter leeren |

## Starten

| Im Log | Was es bedeutet | Was hilft |
| --- | --- | --- |
| `No open ports detected` (Render) | die App lauscht nicht dort, wo Render sucht | auf `0.0.0.0` und dem Port aus `PORT` lauschen |
| `Health check failed` | die neue Version hat nicht rechtzeitig geantwortet | prüfen, ob der Pfad existiert und 200 liefert |
| `Exited with status 1` | die App hat sich gleich nach dem Start beendet | die Zeilen darüber sagen warum; oft fehlt eine Variable |

## Die App die Zeile finden lassen

Öffne in Deploy Center das Log eines roten Builds. Kennt die App den Fehler, steht der Hinweis über dem Log, mit einem Knopf zum Kopieren des Befehls. Sind mehrere Projekte aus demselben Grund rot, fasst sie sie zusammen. Das läuft auf deinem Mac; dafür wird kein Log irgendwohin geschickt.

Ein Fehler, den nur du hast: Wähle **Als Muster merken …** und trage den Text aus dem Log ein, was er bedeutet und den Befehl. Das nächste Log mit diesem Text zeigt deine eigene Notiz.

Im Terminal gibt `deploys logs <Projekt>` das Log aus. Der Befehl liest nur.

## Fragen

### Auf meinem Mac läuft der Build. Warum scheitert er beim Anbieter?

Meist wegen eines Dateinamens mit anderer Groß- und Kleinschreibung, eines Pakets, das auf deinem Mac liegt, aber nicht in `package.json` steht, einer Variable, die es nur in deiner `.env` gibt, oder einer anderen Node-Version.

### Lohnt es sich, ohne Änderung neu zu bauen?

Nur bei einem abgebrochenen Download, einem Rate-Limit oder einer Störung des Anbieters. Alle anderen Fehler aus den Tabellen kommen mit demselben Commit wieder.

### Welche Zeile eines langen Logs zählt?

Der erste Fehler, nicht der letzte. Was danach kommt, ist oft nur die Folge. Die App hat einen Knopf, der dorthin springt.
