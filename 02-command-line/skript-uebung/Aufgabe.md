---
type: Übung
---

# Skript-Übung: Fotos archivieren

In den 12 Ordnern `2026-01` bis `2026-12` liegen Fotos. Ziel: Aus jedem Ordner wird eine ZIP-Datei, und zwar mit einem Skript, das du nächstes Jahr wiederverwenden kannst.

## Runde 1: Im Browser

1. Kopiere den Text in prompt.txt und füge in unter claude.ai/new ein
2. Skript als `zip.ps1` (Mac: `zip.sh`) herunterladen und hier im Ordner speichern. Windows-Editor: beim Speichern Dateityp „Alle Dateien“ wählen, sonst heißt die Datei `zip.ps1.txt`.
3. Das [[Terminal]] in diesem Ordner öffnen: Ordner im Explorer/Finder öffnen → Rechtsklick → **In Terminal öffnen** (Mac: Rechtsklick auf den Ordner → Dienste → **Neues Terminal beim Ordner**). Dann starten:
   - Windows: `powershell -File .\zip.ps1`
   - Bei Fehler: Windows: `powershell -ExecutionPolicy Bypass -File .\zip.ps1`
   - Mac: `bash zippen.sh`
4. Fehler? Meldung zurück in den Browser kopieren … und wieder von vorn.

## Runde 2: Mit Claude im Terminal

ZIP-Dateien und Skript erst löschen. Dann im Terminal in diesem Ordner `claude` starten („Trust this folder?“ → Ja, nur hier):

> Mach aus jedem Foto-Ordner hier eine ZIP-Datei und speichere das als wiederverwendbares Skript. Zeig mir erst den Plan.

Danach eine ZIP-Datei löschen und Claude bitten, das Skript nochmal laufen zu lassen. Erwartung: Nur die fehlende ZIP-Datei wird neu erstellt.

Bevor du Claude etwas erlaubst: [[Claude Code Sicherheit]]. Warum Claude das allein schafft: [[Agentische KI]].
