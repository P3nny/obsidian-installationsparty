---
type: Übung
---

# Skript-Übung: Fotos archivieren

In den 12 Ordnern `2026-01` bis `2026-12` liegen Fotos. Ziel: Aus jedem Ordner wird eine ZIP-Datei, und zwar mit einem Skript, das du nächstes Jahr wiederverwenden kannst.

## Runde 1: Im Browser

1. Auf claude.ai eintippen:
   > Schreib mir ein PowerShell-Skript namens zippen.ps1 (Mac: bash-Skript namens zippen.sh), das aus jedem Unterordner eine ZIP-Datei macht. Den Ordner will ich beim Start angeben. Vorhandene ZIP-Dateien soll es überspringen und am Ende sagen, wie viele neu sind.
2. Skript als `zippen.ps1` (Mac: `zippen.sh`) hier im Ordner speichern. Windows-Editor: beim Speichern Dateityp „Alle Dateien“ wählen, sonst heißt die Datei `zippen.ps1.txt`.
3. Das [[Terminal]] in diesem Ordner öffnen: Ordner im Explorer/Finder öffnen → Rechtsklick → **In Terminal öffnen** (Mac: Rechtsklick auf den Ordner → Dienste → **Neues Terminal beim Ordner**). Dann starten:
   - Windows: `powershell -ExecutionPolicy Bypass -File .\zippen.ps1`
   - Mac: `bash zippen.sh`
4. Fragt das Skript nach dem Ordner: `.` eingeben, das heißt „dieser Ordner“.
5. Fehler? Meldung zurück in den Browser kopieren … und wieder von vorn.

Mach eine Strichliste: Wie oft wechselst du zwischen den Fenstern? Nicht fertig geworden? Macht nichts, Runde 2 erledigt das.

## Runde 2: Mit Claude im Terminal

ZIP-Dateien und Skript erst löschen. Dann im Terminal in diesem Ordner `claude` starten („Trust this folder?“ → Ja, nur hier):

> Mach aus jedem Foto-Ordner hier eine ZIP-Datei und speichere das als wiederverwendbares Skript. Zeig mir erst den Plan.

Danach eine ZIP-Datei löschen und Claude bitten, das Skript nochmal laufen zu lassen. Erwartung: Nur die fehlende ZIP-Datei wird neu erstellt.

Bevor du Claude etwas erlaubst: [[Claude Code Sicherheit]]. Warum Claude das allein schafft: [[Agentische KI]].
