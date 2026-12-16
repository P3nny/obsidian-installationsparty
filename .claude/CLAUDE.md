# Projekt: Obsidian-Installationsparty (Workshop-Material)

## Worum geht's

Live-Workshop (Zoom + Breakout-Rooms) für eine technisch heterogene, überwiegend Einsteigerinnen-Gruppe. Ziel: Obsidian + KI-Second-Brain in Aktion erleben. Materialien liegen als Markdown-Dateien in diesem Vault/Repo, angelehnt ans Django-Girls-Tutorial.

## Aktuelle Struktur (Stand: siehe Ordner)

```
00-installation.md      Kurzseite: Link zum Kurs + Tabelle „Was wird wann gebraucht?"
00_Installations-Anleitung/ Pflichtteil A+B als interaktiver HTML/CSS/JS-Kurs (Netlify, netlify.toml im Root). Fragt OS/Admin/KI-Zugang ab, zeigt nur passende Befehle. Reihenfolge = Tagesablauf: Vormittag V1, A1, V2, V3 → Profil → B0, B4, B5, B5b (PATH, regulär nötig), B6, A2 (Obsidian noch vor dem Mittag) → B6b (Übung Runde 2 + Playbook) → A3, B7, B7b. IDs bleiben trotz Umsortierung, weil Kapitel darauf verlinken; Anker #B5, Vorbelegung ?os=win&shell=cmd&admin=nein&ki=abo
00-installation-bonus.md Optionale Teile: C=Kern-Plugins+Cron (vor Power-Usecase), D=Command-Line-Werkzeuge, E=Git — bewusst getrennt gehalten, damit Teilnehmerinnen, die nur A+B brauchen, nicht durch die Bonus-Schritte scrollen müssen
01-claude-im-browser/       claude.ai (Free reicht): Steckbrief-Webseite, Excel-Tabelle; Beispiel „Patricia Ennenbach.html" (Speakerin-Seite)
02-command-line/            1-terminal-lernen.html (Workshop: Abschnitte 1–3, Grundlagen nur hier), 2-mehr-terminal.md (nur, was nicht in der HTML steht: Hintergrund, Pipeline, Mariechen-GIF, cowsay, Inspiration), 3-cheatsheet-command-line.md (alle Befehle aus 1 und 2), skript-uebung/ (12 Foto-Ordner + Aufgabe.md, Runde 1 Browser), ausblick-uebung/ (5 .md + 4 .txt für Abschnitt 5 „Ausblick“, später optional mit Claude in Kapitel 3)
03-claude-code/             Claude Code CLI: Sicherheit, Skript-Übung Runde 2, playbook-uebung/ (aufraeumen.md + Chaos-Ordner mit 12 Beispieldateien)
04-obsidian/                Grundlagen, Markdown-Cheatsheet, Vaults & Graph-Ansicht
05-ki-second-brain/         (5 Teile: Plugin-Setup&Chat, Wissen-reinholen/Web-Clipper, Verdichten&Wiederfinden, Eigenes-Wissen, OKF) + inbox-uebung/ (inbox-sortieren.md + Inbox mit 6 Rohnotizen)
bonus-sync/                 Sync auf mehreren Geräten
bonus-power-usecases-obsidian/ (Templates, Automatisierungs-Ausblick, Cron, kurz Bases/Canvas)
bonus-git/                  Git-Grundlagen + Plugin „Obsidian Git"
Beispiel-Wissensnetz/                    Konzept-/Begriffsnotizen, dienen zugleich als Demo-Material (Graph-Ansicht, Bases, Canvas, KI-Übungen)
Clippings/                  Beispiel-Clips des Web Clippers, Rohmaterial für Kapitel 5 Teil 2/3
Intro-Workshop-Obsidian-Claude.md + Intro-Folien-Vorlage.md   Folien (Advanced Slides), Kopfzeile in der Vorlage
```

Reihenfolge seit Dez. 2026 = Tagesablauf des Vor-Ort-Workshops; der Online-Workshop nutzt dieselbe Struktur. Installations-Teil-Überschriften („Teil A: Obsidian und Vault", „Teil B: Claude Code und Claudian") enthalten bewusst keine Kapitelnummern.

**Wichtig bei Strukturänderungen:** Kapitel-Nummern werden im Fließtext quervermerkt („siehe Kapitel 3" etc.) — bei Umbenennung/Umsortierung IMMER per `grep -rn "Kapitel [0-9]"` alle Dateien durchsuchen und Referenzen mitziehen.

## Tokensparend arbeiten

Jede Änderung soll so wenig Tokens wie möglich kosten — beim Schreiben *und* bei allen künftigen Änderungen.

- **Eine Information gehört an genau eine Stelle.** Vor dem Schreiben prüfen: Steht das schon irgendwo? Wenn ja, dorthin verlinken statt wiederholen. Was an drei Stellen steht, muss später dreimal geändert werden — und wird garantiert irgendwo vergessen.
- **Verweise statt Kopien.** Das Konzept in die Begriffsnotiz (`Beispiel-Wissensnetz/`), das Kapitel verlinkt nur `[[Begriff]]`. Installationsschritte A+B gehören ausschließlich in `00_Installations-Anleitung/kurs.js`, Bonus C–E in `00-installation-bonus.md`; Kapitel verweisen auf `[[00-installation#Teil B: …]]` mit „Schritt B7b" (Kurs-URL steht nur in `00-installation.md` und auf den Intro-Folien „Den eigenen Rechner neu benutzen 1: Command Line“ , „Den eigenen Rechner neu benutzen 2: Claude Code“ und „Obsidian und Claudian einrichten“) statt die Anleitung zu wiederholen. Wiederkehrende Konzepte (z. B. PATH) gehören in eine eigene Notiz statt an mehreren Installationsschritten neu erklärt zu werden — siehe [[PATH]].
- **Installations-Texte extra knapp halten.** Teilnehmerinnen lesen hier kaum Fließtext, sie springen von Codeblock zu Codeblock. Hintergrunderklärungen (das "Warum") gehören ins Kapitel oder in eine Notiz, nicht in die Installationsanleitung — dort zählt nur die nötige Handlung plus der Fehlerfall.
- **Beim Ändern nur den betroffenen Absatz anfassen**, nicht ganze Dateien neu schreiben. Gezielte Edits statt Komplett-Neufassungen.
- **Diese Datei sind die Autorinnen-Regeln** und liegt bewusst in `.claude/`, damit sie nicht in die Vaults der Teilnehmerinnen kopiert wird (Server-Abgleich mit `--exclude '.claude'`). Die `CLAUDE.md` im Vault-Root gehört den Teilnehmerinnen (Übung in Kapitel 5, Teil 3) — dort keine Autorinnen-Regeln eintragen.
- **Vorsicht bei Redundanz-Fallen** in diesem Repo: Kapitelstruktur steht in `README.md`, `.claude/CLAUDE.md` und der Tabelle in `00-installation.md`; Werkzeug-Listen in `README.md` und `00-installation.md`; Antwortoptionen OS/Admin/KI-Zugang in `00_Installations-Anleitung/kurs.js` (LABELS) und `anmeldeformular-entwurf.md`; Prompts der Browser-Übungen in `01-claude-im-browser/1-claude-im-browser.md` bzw. `02-command-line/skript-uebung/Aufgabe.md` bzw. `05-ki-second-brain/1-…md` und `3-…md` und den Intro-Folien; Nachmittags-Prompts vollständig in `*_prompt.txt` / `*_prompt.md` beim jeweiligen Kapitel, auf den Folien nur gekürzt mit Dateiname. Beim Umbauen alle prüfen — oder besser: nicht noch eine vierte Stelle schaffen.
- **Erst lesen, was nötig ist.** Gezielt greppen statt ganze Ordner einlesen.

## Werkzeug-Entscheidungen (aktueller Stand)

- **Claudian** ist das einzige KI-Plugin, das genutzt wird — kein Ollama, kein Copilot-Plugin, kein Dataview (alles bewusst rausgeworfen nach Praxistests)
- **Obsidian Web Clipper** (offizielle Browser-Erweiterung) als optionaler Install in Teil B, Schritt B7b. Bewusst optional: Firmenrechner erlauben oft nur freigegebene Erweiterungen. Fallback sind die zwei fertigen Clips in `Clippings/`, mit denen alle Übungen funktionieren.
- Inhaltliche Grundlage für den Second-Brain-Kreislauf sind die zwei Clippings (Karpathy: ingest → compile → Q&A → zurückfilen → linting; Tom Liu: der Engpass ist die Fleißarbeit nach dem Lesen).
- Claude Code CLI wird über den **nativen Installer** eingerichtet (kein Node.js/npm nötig): `curl -fsSL https://claude.ai/install.sh | bash` (Mac/Linux) bzw. `irm https://claude.ai/install.ps1 | iex` (Windows).
- **Bases** (nativ, kein Plugin) statt Dataview für Datenbank-Ansichten.
- **Templates** (natives Kern-Plugin) statt Templater — die Übungen brauchen nur feste Bausteine und `{{date}}`/`{{title}}`/`{{time}}`. Templater steht im Bonus-Kapitel Power-Usecase nur noch als Ausblick.
- Claude Code CLI läuft auch in **cmd** (eigener Installer `install.cmd`), nicht nur in PowerShell — Windows-Teilnehmerinnen sind also nie blockiert.
- Free-Tarif von claude.ai reicht NICHT für Claude Code/Claudian — nur Pro/Max-Abo oder API-Key.

## Hausstil für Kapitel-Dateien

- Muster: kurzer **Kontext** → **Übung** → wo sinnvoll **Auflösung/Erwartung** inline (nicht immer gesammelt am Ende).
- **Kurz halten.** So viel wie nötig, so wenig wie möglich. Übersichtstabellen statt Fließtext, wo es passt.
- Deutsche Obsidian-UI-Begriffe durchgängig verwenden (Einstellungen, Externe Erweiterungen, Seitenleiste, Befehlspalette, Graph-Ansicht, Rückverweise — nicht die englischen Originalbegriffe).
- Fachbegriffe (z. B. „Frontmatter") möglichst als eigene, verlinkte Beispiel-Notiz im Vault erklären (`[[Begriff]]`), nicht nur im Fließtext — das demonstriert das Prinzip gleich mit.
- Konzepte möglichst dort einführen, wo sie zum ersten Mal praktisch gebraucht werden, nicht vorab abstrakt.
- Am Ende jeder Kapiteldatei kurz verweisen, was als Nächstes kommt.

## Zielgruppe im Hinterkopf behalten

- Komplette Einsteigerinnen bis Senior-Devs, aber Umfrage-Rückmeldungen zeigen: eher wenig Vorerfahrung, oft ohne Adminrechte (Firmenrechner), Windows-Mehrheit.
- Vor jedem technischen Schritt fragen: „Geht das ohne Adminrechte? Was, wenn nicht?"
- Terminal ist seit Dez. 2026 Kapitel 2 (Pflicht im Ablauf), aber niedrigschwellig über die interaktive HTML-Seite mit Spielplatz.

## Copyright/Quellen

Bei externen Quellen (Blogposts, Doku): paraphrasieren, nicht wörtlich übernehmen, Quelle per Fußnote nennen.

## Offene Punkte (siehe auch „Offene Punkte"-Listen in den einzelnen Dateien)

- `bonus-git/1-git.md` ausgearbeitet (Videospiel-Speicherpunkt-Analogie, eigenes Repo, Auth über Git Credential Manager / `gh`, PAT nur als Notfall, danach Plugin „Obsidian Git"). Offene Punkte stehen in der Datei.
- Diverse Screenshots/GIFs noch nicht erstellt (u. a. Shell-Vergleich PS/cmd, Claudian-Safe-Schalter für den Kurs).
- Zeitbudget für Teil A der Installation nur grob geschätzt, nicht live getestet.
- Frontmatter-Verlinkung als Pilot eingeführt — bei Bedarf auf weitere Begriffe ausweiten (z. B. Vault, Terminal, Agentische KI als eigene Konzept-Notizen).
