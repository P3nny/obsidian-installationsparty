# Claude Code

Im Browser schreibt Claude dir ein Skript, und du kopierst, speicherst und startest es selbst. **Claude Code** macht das direkt auf deinem Rechner: Es liest Dateien, schreibt sie und führt Befehle aus, bis die Aufgabe erledigt ist. Warum das einen Unterschied macht: [[Agentische KI]].

**Installation:** [[00-installation#Teil B: Claude Code und Claudian|Installation, Teil B]], Schritte B4–B6. Claude Code braucht ein Pro/Max-Abo oder einen API-Key, der kostenlose Tarif reicht nicht.

**Bevor du Claude etwas erlaubst:** [[Claude Code Sicherheit]]. Drei Regeln für den Anfang:

- Starte Claude nur in einem eigenen Übungsordner, nie in deinem Home- oder Downloads-Ordner.
- Lies jede Rückfrage, bevor du sie erlaubst. Kein „immer erlauben“ für Löschbefehle.
- Höchstens Accept Edits: Dateien ja, Befehle nur mit Rückfrage. Umschalten mit **Shift + Tab**, unter dem Eingabefeld steht dann `accept edits on`.

## Übung: Die Skript-Übung, Runde 2

Dieselbe Aufgabe wie in Kapitel 2, diesmal mit Claude im Terminal: `02-command-line/skript-uebung/Aufgabe.md`, Abschnitt „Runde 2“.

**Erwartung:** Kein Hin- und Herkopieren mehr. Claude sieht deine Ordner selbst, schreibt das Skript, führt es aus und prüft das Ergebnis.

## Übung: Dein erstes Playbook

Ein Skript ist ein Programm und macht jedes Mal genau dasselbe. Ein **Playbook** ist eine Arbeitsanweisung in normaler Sprache: Claude arbeitet sie ab und entscheidet im Rahmen deiner Regeln.

Im Ordner `playbook-uebung` liegt das Playbook `aufraeumen.md` und ein unordentlicher Ordner `Chaos`. Starte dort `claude`:

> Führe aufraeumen.md aus.

**Erwartung:** Claude zeigt erst den Plan und wartet auf dein OK. Bei Zweifelsfällen fragt es nach, zum Beispiel ob ein Protokoll eher Dokument oder Notiz ist. Am Ende liegt in `Chaos` eine `bericht.md`, und die Datei, die Claude nicht zuordnen konnte, steht darin.

Danach: Ändere eine Regel in `aufraeumen.md` (zum Beispiel „Sortiere Bilder zusätzlich nach Monat“) und führe das Playbook nochmal aus.

## Übung (optional): Der Ausblick, diesmal mit Claude

Im Ordner `02-command-line/ausblick-uebung` hast du vormittags selbst gezählt, umbenannt und gesichert. Öffne dort ein Terminal, starte `claude` und schreib:

> Wie viele Notizen liegen hier? Benenne alle .txt-Dateien in .md um. Mach dann eine Sicherung des Ordners mit Datum im Namen, eine Ebene höher.

**Erwartung:** In den Rückfragen stehen dieselben Befehle, die du selbst getippt hast. Hast du vormittags schon umbenannt, meldet Claude, dass es keine `.txt` mehr gibt.

Übrigens: Die Datei `CLAUDE.md` in deinem Vault ist auch ein Playbook. Claude liest sie bei jedem Start (Kapitel 5, Teil 3).

**Weiter geht's:** Dieselbe Arbeitsweise, angewendet auf dein Wissen: Kapitel 4, [[1-obsidian-grundlagen|Obsidian Grundlagen]].
