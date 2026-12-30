<!-- https://deploycenter.app/de/blog/monorepo-ein-push-viele-builds/ · 2026-12-30 · made by scripts/build-docs.py -->

# Monorepo: ein Push, viele Builds

In einem Monorepo ist jedes Projekt mit demselben Repository verbunden, ein Push baut also alle, auch wenn sich nur ein Ordner geändert hat. Zähle zuerst die Projekte, gib dann jedem eine Regel für seine eigenen Ordner und die geteilten Pakete, die es importiert.

## Zähle den Faktor

Drei Apps in einem Repository bauen dreimal pro Push, und eine reine Doku-Änderung bezahlt trotzdem die Web-App und die Admin-App. Multipliziere das mit den Pushes, die ein Agent an einem Tag macht, und das Monorepo wird zur größten Zeile der Rechnung. Der [Rechner](https://deploycenter.app/de/vercel-build-kosten-rechner/) sagt aus diesem Grund, jedes verbundene Projekt einzeln zu zählen.

## Eine Regel je Anbieter

- **Vercel:** überspringen, wenn Root-Verzeichnis und Abhängigkeiten des Projekts sich nicht geändert haben, oder [`turbo query affected`](https://deploycenter.app/de/anleitungen/vercel-ignored-build-step/#turborepo) mit Turborepo, oder dein eigenes `git diff --quiet` in einem Ignored Build Step.
- **Netlify:** ein `ignore`-Befehl, der `CACHED_COMMIT_REF` mit `COMMIT_REF` vergleicht.
- **Render:** Build Filters mit Pfaden zum Einschließen und Ignorieren.
- **Cloudflare Pages:** Build Watch Paths.

Die Anleitung [Monorepo-Regeln](https://deploycenter.app/de/anleitungen/monorepo-unveraenderte-builds-ueberspringen/) hat die Skripte.

## Die Falle mit geteilten Paketen

Eine Änderung in `packages/ui` muss jede App bauen, die es importiert. Eine Regel, die nur den eigenen Ordner der App nennt, übersieht sie, und die App geht veraltet live. Nimm geteilte Ordner in jede Regel auf und entscheide, ob ein Lockfile oder eine Root-Konfiguration zählt.

## Sieh, was wartet

```
deploys changed
deploys explain web
```

`changed` zählt die wartenden Commits je Projekt aus der Historie des Repositorys, `explain` sagt, warum ein Projekt gezählt wird oder nicht. Sie wenden die Pfadregeln deines Anbieters nicht an, ein reiner Doku-Push kann also trotzdem mehrere Projekte listen. Ein Repository mit mehreren Projekten wird im Banner und in der Menüleiste einmal gezählt.

## Fragen

### Reicht eine Regel für jeden Anbieter?

Nein. Jeder Anbieter liest seine eigene Einstellung. Die Idee ist gleich: die Ordner, von denen ein Projekt abhängt, mit dem letzten Build vergleichen.

### Ist ein übersprungener Build ein Deploy?

Nein. Der Anbieter bricht ihn ab, Production bleibt auf dem letzten Build.

### Ist Auto-Deploy abschalten einfacher?

Ein Schalter pro Projekt statt einer Regel pro Projekt, ja. Dann deployst du, was sich geändert hat, selbst.
