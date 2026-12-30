<!-- https://deploycenter.app/de/anleitungen/vercel-cli-nicht-mehr-staendig-neu-anmelden/ · 2026-12-30 · made by scripts/build-docs.py -->

# Die Vercel-CLI nicht mehr ständig neu anmelden

Die eigene Anmeldung der Vercel-CLI läuft ab, und dann öffnet ein einfaches `vercel` wieder die Seite „Authorize Device“. Der Shim in `integrations/vercel-shim` ist ein kleines `vercel`, das in deinem `PATH` vor dem echten steht: Er liest das Token, das Deploy Center im macOS-Schlüsselbund hält, und gibt es jedem Aufruf mit, über die Umgebung, nie auf der Kommandozeile. Er führt genau den Befehl aus, den du getippt hast, und deployt von selbst nichts.

## 1. Ein Token speichern und den Shim installieren

```
pbpaste | deploys vercel set-key        # ein Vercel-Token im Schlüsselbund (von stdin gelesen)
install -m 755 integrations/vercel-shim/vercel ~/.local/bin/vercel
command -v vercel                       # ~/.local/bin/vercel: der Shim kommt zuerst
```

Leg in den Kontoeinstellungen von Vercel ein Token an, am besten für ein Team und mit Ablaufdatum, und leite es per Pipe hinein, damit es nie auf einer Kommandozeile oder in deinem Shell-Verlauf steht. `~/.local/bin` muss in deinem `PATH` vor der echten CLI stehen.

## 2. vercel wie gewohnt benutzen

```
vercel ls                               # startet die echte CLI mit dem Token aus dem Schlüsselbund
VERCEL_TOKEN=… vercel ls                # ein ausdrückliches Token gewinnt; der Schlüsselbund wird nicht gelesen
VERCEL_REAL_BIN=/opt/homebrew/bin/vercel vercel ls   # wenn die Suche die falsche CLI findet
```

Der Shim sucht das nächste `vercel` im `PATH`, das nicht er selbst ist, und startet es unverändert mit deinen Argumenten. Das Token geht als `VERCEL_TOKEN` hinein, `ps` zeigt es also nicht. `vercel login`, `logout`, `help` und `--version` gehen durch, ohne den Schlüsselbund zu lesen. Ohne Eintrag im Schlüsselbund oder unter Linux läuft die CLI, wie sie ist.

## 3. Wenn etwas nicht stimmt

„the real vercel CLI was not found“: Installier die CLI (`npm i -g vercel`) oder zeig mit `VERCEL_REAL_BIN` auf sie. Ein Shim, der über eine zweite Kopie oder einen Symlink wieder auf sich selbst trifft, endet mit Exit 127 und einer Meldung, statt sich endlos selbst aufzurufen. Zum Zurück löschst du `~/.local/bin/vercel`; der Schlüsselbund-Eintrag ist der Dienst `deploy-center-vercel`, wie man ihn entfernt, zeigt die Anleitung zum Deinstallieren.

## Fragen

### Deployt der Shim etwas?

Nein. Er führt genau den `vercel`-Befehl aus, den du getippt hast, mit dem Token in seiner Umgebung.

### Wo liegt das Token?

Im macOS-Schlüsselbund, unter dem Dienst `deploy-center-vercel`, demselben Eintrag, den Deploy Center statt der CLI-Anmeldung nutzt.

### Geht das unter Linux?

Er läuft, aber es gibt keinen Schlüsselbund zu lesen, also läuft die CLI, wie sie ist; setz `VERCEL_TOKEN` dort selbst.
