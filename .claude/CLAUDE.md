# Projekt: Obsidian-Installationsparty

Claude liest diese Datei bei jedem Start. Hier steht, worum es geht und welche Regeln beim Bearbeiten gelten.

## Worum geht's

Workshop-Material für Einsteigerinnen: Obsidian und Claude ausprobieren und ein eigenes Second Brain anfangen. Viele haben wenig Vorerfahrung, einen Windows-Rechner und keine Adminrechte.

Bei jedem technischen Schritt fragen: „Geht das ohne Adminrechte? Was, wenn nicht?“

## Was liegt wo

Die Nummern sind die Reihenfolge am Workshop-Tag.

| Ordner / Datei | Inhalt |
|---|---|
| `00-installation.md`, `00_Installations-Anleitung/` | Installation als Kurs im Browser |
| `00-installation-bonus.md` | Installation für die Bonus-Kapitel |
| `01-claude-im-browser/` | erste Schritte mit claude.ai |
| `02-command-line/` | Terminal kennenlernen, Skript-Übung |
| `03-claude-code/` | Claude im Terminal |
| `04-obsidian/` | Obsidian-Grundlagen |
| `05-ki-second-brain/` | Claude in Obsidian, Inbox-Übung |
| `bonus-…/` | Sync, Vorlagen und Automatisierung, Git |
| `Beispiel-Wissensnetz/` | Begriffsnotizen (in `Ressourcen/`) und Übungsmaterial, sortiert wie auf der Folie: Inbox, Projekte, Bereiche, Ressourcen, Archiv |
| `Clippings/` | gespeicherte Artikel als Beispiele |
| `Intro-Workshop-Obsidian-Claude.md` | die Folien |
| `.claude/server/` | Browser-Plätze auf Hetzner auf- und abbauen (nicht in ZIP und Vaults) |

Ordner oder Kapitel umbenannt? Alle Verweise mit anpassen: `grep -rn "Kapitel [0-9]"`.

## Folien

- **Folien nicht voller machen.** Zwei luftige Folien sind besser als eine volle. Weniger Folien sparen keine Zeit, weniger Inhalt schon.
- Kürzen heißt weglassen oder in die Sprechernotizen (`note:`) schieben, nicht zusammenschieben.
- Änderungen von Patricia an den Folien nicht zurückdrehen. Vor dem Bearbeiten den aktuellen Stand lesen.

## Texte

- Kurz und in einfachen Worten: erst worum es geht, dann die Übung, dann was dabei herauskommen soll.
- Deutsche Obsidian-Begriffe verwenden, z. B. Einstellungen, Seitenleiste, Graph-Ansicht.
- Fachbegriffe erst erklären, wenn sie gebraucht werden, am besten als eigene Notiz mit `[[Link]]`.
- Am Ende jedes Kapitels steht, wie es weitergeht.
- Fremde Texte in eigenen Worten wiedergeben und die Quelle als Fußnote nennen.

## Werkzeuge

- **Claudian** ist das einzige KI-Plugin. Es braucht Claude Code und ein Pro/Max-Abo oder einen API-Key, das kostenlose Konto reicht nicht.
- **Bases** und **Vorlagen** sind in Obsidian eingebaut. Dafür keine Zusatz-Plugins wie Dataview oder Templater einführen.
- Der **Web Clipper** ist freiwillig. Alle Übungen klappen auch mit den Beispielen in `Clippings/`.

## Tokensparend arbeiten

Jede Änderung soll so wenig Tokens wie möglich kosten — beim Schreiben *und* bei allen künftigen Änderungen.

- **Eine Information gehört an genau eine Stelle.** Vor dem Schreiben prüfen: Steht das schon irgendwo? Wenn ja, dorthin verlinken statt wiederholen. Was an drei Stellen steht, muss später dreimal geändert werden — und wird garantiert irgendwo vergessen.
- **Verweise statt Kopien.** Das Konzept in die Begriffsnotiz (`Beispiel-Wissensnetz/`), das Kapitel verlinkt nur `[[Begriff]]`. Installationsschritte A+B gehören ausschließlich in `00_Installations-Anleitung/kurs.js`, Bonus C–E in `00-installation-bonus.md`; Kapitel verweisen auf `[[00-installation#Teil B: …]]` mit „Schritt B7b" (Kurs-URL steht nur in `00-installation.md` und auf den Intro-Folien „Den eigenen Rechner neu benutzen 1: Command Line“ , „Den eigenen Rechner neu benutzen 2: Claude Code“ und „Obsidian und Claudian einrichten“) statt die Anleitung zu wiederholen. Wiederkehrende Konzepte (z. B. PATH) gehören in eine eigene Notiz statt an mehreren Installationsschritten neu erklärt zu werden — siehe [[PATH]].
- **Installations-Texte extra knapp halten.** Teilnehmerinnen lesen hier kaum Fließtext, sie springen von Codeblock zu Codeblock. Hintergrunderklärungen (das "Warum") gehören ins Kapitel oder in eine Notiz, nicht in die Installationsanleitung — dort zählt nur die nötige Handlung plus der Fehlerfall.
- **Beim Ändern nur den betroffenen Absatz anfassen**, nicht ganze Dateien neu schreiben. Gezielte Edits statt Komplett-Neufassungen.
- **Diese Datei sind die Autorinnen-Regeln** und liegt bewusst in `.claude/`, damit sie nicht in die Vaults der Teilnehmerinnen kopiert wird (Server-Abgleich mit `--exclude '.claude'`). Die `CLAUDE.md` im Vault-Root gehört den Teilnehmerinnen (Übung in Kapitel 5, Teil 3) — dort keine Autorinnen-Regeln eintragen.
- **Vorsicht bei Redundanz-Fallen** in diesem Repo: Kapitelstruktur steht in `README.md`, `.claude/CLAUDE.md` und der Tabelle in `00-installation.md`; Werkzeug-Listen in `README.md` und `00-installation.md`; Antwortoptionen OS/Admin/KI-Zugang in `00_Installations-Anleitung/kurs.js` (LABELS) und `anmeldeformular-entwurf.md`; Prompts der Browser-Übungen in `01-claude-im-browser/1-claude-im-browser.md` bzw. `02-command-line/skript-uebung/Aufgabe.md` bzw. `05-ki-second-brain/1-…md` und `3-…md` und den Intro-Folien; Nachmittags-Prompts vollständig in `*_prompt.txt` / `*_prompt.md` beim jeweiligen Kapitel, auf den Folien nur gekürzt mit Dateiname. Beim Umbauen alle prüfen — oder besser: nicht noch eine vierte Stelle schaffen.
- **Erst lesen, was nötig ist.** Gezielt greppen statt ganze Ordner einlesen.
