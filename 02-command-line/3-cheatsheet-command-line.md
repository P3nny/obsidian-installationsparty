# Cheatsheet Command Line

Reine Referenz zum Nachschlagen, keine Übung. Enthält alle Befehle aus [Terminal lernen](1-terminal-lernen.html) und [[2-mehr-terminal|Mehr Terminal]]. Zum Ausdrucken: [Auswahl auf einer A4-Seite](cheat-sheet-command-line-a4.pdf).

## Tasten

| Taste | Was sie tut |
|---|---|
| **Tab** | ergänzt Ordner- und Dateinamen |
| **Pfeil nach oben** | holt den letzten Befehl zurück |
| **Strg + C** | bricht einen laufenden Befehl ab, auch in Claude Code |

## Orientieren

| Was | Mac/Linux/Git Bash | Windows PowerShell | Windows cmd |
|---|---|---|---|
| Wer bin ich? | `whoami` | `whoami` | `whoami` |
| Wo bin ich? | `pwd` | `pwd` | `cd` (ohne Zusatz) |
| Was liegt hier? | `ls` | `ls` | `dir` |
| Auch versteckte Dateien | `ls -la` | `ls -Force` | `dir /a` |
| Mit Muster | `ls *.md` | `ls *.md` | `dir *.md` |
| In einen Ordner wechseln | `cd ordnername` | `cd ordnername` | `cd ordnername` |
| Eine Ebene nach oben | `cd ..` | `cd ..` | `cd ..` |
| In den Home-Ordner | `cd ~` | `cd ~` | `cd %USERPROFILE%` |
| Ordner im Datei-Manager öffnen | Mac `open .` · Linux `xdg-open .` · Git Bash `explorer .` | `ii .` | `start .` |
| Terminal aufräumen | `clear` | `cls` | `cls` |
| Befehle von vorhin | `history` | `Get-History` | `doskey /history` |
| Terminal schließen | `exit` | `exit` | `exit` |

## Ordner und Dateien

| Was | Mac/Linux/Git Bash | Windows PowerShell | Windows cmd |
|---|---|---|---|
| Ordner anlegen | `mkdir name` | `mkdir name` | `mkdir name` |
| Datei mit Text anlegen | `echo "Text" > datei.txt` | `echo "Text" > datei.txt` | `echo Text> datei.txt` |
| Text anhängen | `echo "Text" >> datei.txt` | `Add-Content datei.txt "Text"` | `echo Text>> datei.txt` |
| Datei kopieren | `cp quelle ziel` | `Copy-Item quelle ziel` | `copy quelle ziel` |
| Verschieben oder umbenennen | `mv quelle ziel` | `Move-Item quelle ziel` | `move quelle ziel` |
| Alle .txt in .md umbenennen | `for f in *.txt; do mv "$f" "${f%.txt}.md"; done` | `Get-ChildItem *.txt \| Rename-Item -NewName { $_.Name -replace '\.txt$', '.md' }` | `ren *.txt *.md` |
| Sicherung mit Datum | `tar -czf "../backup-$(date +%F).tar.gz" .` | `Compress-Archive -Path * -DestinationPath "..\backup-$(Get-Date -Format yyyy-MM-dd).zip"` | (PowerShell nehmen) |
| Ordner zippen | `zip -r ordner.zip ordner` | `Compress-Archive ordner ordner.zip` | (PowerShell nehmen) |
| Ansehen, was du löschst | `ls -R ordner` | `ls ordner -Recurse` | `dir /s ordner` |
| Datei löschen | `rm datei` | `Remove-Item datei` | `del datei` |
| Ordner löschen mit Rückfrage/Vorschau | `rm -ri ordner` | `Remove-Item -Recurse ordner -WhatIf` | `rmdir /S ordner` (fragt, mit `J` bestätigen) |
| Ordner löschen, endgültig | `rm -r ordner` | `rm -r ordner` | `rmdir /S /Q ordner` |

⚠️ Gelöscht ist gelöscht, es gibt keinen Papierkorb.

## Inhalte ansehen, suchen, zählen

| Was | Mac/Linux/Git Bash | Windows PowerShell | Windows cmd |
|---|---|---|---|
| Datei anzeigen | `cat datei` | `cat datei` | `type datei` |
| Nur den Anfang | `head -n 5 datei` | `Get-Content datei -TotalCount 5` | `more datei` |
| Nur das Ende | `tail -n 5 datei` | `Get-Content datei -Tail 5` | – |
| Zeilen zählen | `wc -l datei` | `(Get-Content datei).Count` | `find /c /v "" datei` |
| Notizen zählen | `ls *.md \| wc -l` | `(Get-ChildItem *.md).Count` | `dir /b *.md \| find /c ".md"` |
| Wort in allen Notizen suchen | `grep -rn "Wort" --include="*.md" .` | `Get-ChildItem -Recurse -Filter *.md \| Select-String "Wort"` | `findstr /s /i /n "Wort" *.md` |
| Fundstellen sortiert | `grep -r "OKF" . --include="*.md" \| sort` | `Get-ChildItem -Recurse -Filter *.md \| Select-String "OKF"` | `findstr /s /i /n "OKF" *.md` |
| Dateien nach Namen finden | `find . -iname "*claude*"` | `Get-ChildItem -Recurse -Filter "*claude*"` | `dir /s /b *claude*` |
| Zuletzt geändert | `ls -lt \| head -5` | `Get-ChildItem -Recurse -Filter *.md \| Sort-Object LastWriteTime -Descending \| Select-Object -First 5 FullName,LastWriteTime` | `dir /o-d /t:w` |
| Notizen pro Typ zählen | `grep -h "^type:" Beispiel-Wissensnetz/*/*.md \| sort \| uniq -c \| sort -rn` | `Select-String -Path Beispiel-Wissensnetz\*\*.md -Pattern "^type:" \| Group-Object Line \| Sort-Object Count -Descending` | – |
| Sortieren | `sort datei` | `Get-Content datei \| Sort-Object` | `sort datei` |
| Doppelte entfernen | `sort datei \| uniq` | `Get-Content datei \| Sort-Object -Unique` | – |
| Spalte aus CSV | `cut -d"," -f2 datei` | `Get-Content datei \| ForEach-Object { ($_ -split ",")[1] }` | – |

Für Textverarbeitung fehlen cmd die Werkzeuge. Nimm PowerShell oder Git Bash ([[00-installation-bonus#Schritt 10: Ein besseres Windows-Terminal|Installation, Schritt 10]]).

## Git

Gleich in allen Terminals:

| Was | Befehl |
|---|---|
| Ist Git installiert? | `git --version` |
| Was hat sich geändert? | `git status` |
| Zeile für Zeile | `git diff` |
| Letzte Änderungen | `git log --oneline -5` |
| Datei zurücksetzen | `git restore datei` |
| Änderungen speichern | `git commit -m "Nachricht"` |
| Hochladen | `git push` |

## Claude, Programme, Netz

| Was | Mac/Linux/Git Bash | Windows PowerShell | Windows cmd |
|---|---|---|---|
| Wo liegt claude? | `which claude` | `Get-Command claude` | `where claude` |
| Version, Hilfe | `claude --version` · `claude --help` | gleich | gleich |
| PATH ansehen | `echo $PATH \| tr ":" "\n"` | `$env:Path -split ";"` | `echo %PATH%` |
| Laufende Programme | `ps aux \| head -10` | `Get-Process \| Select-Object -First 10 Name,Id` | `tasklist` |
| Webseite erreichbar? | `curl -I https://obsidian.md` | `curl.exe -I https://obsidian.md` | `curl -I https://obsidian.md` |
| Hilfe zu einem Befehl | `man rm` (Git Bash: `rm --help`) | `Get-Help Remove-Item` | `help del` |

In Claude Code: `/help` zeigt die Befehle mit Schrägstrich, `/model` wechselt das Modell.

## Vorsicht: Diese Befehle genau lesen

| Befehl | Warum |
|---|---|
| `rm -rf *` · `Remove-Item -Recurse *` | löscht alles im Ordner, ohne Rückfrage |
| `curl https://… \| bash` · `irm https://… \| iex` | lädt fremden Code und führt ihn sofort aus |
| `npm install paket` | installiert fremde Software |
| `git push` | schickt deine Daten ins Netz |
| `cat .env` | zeigt Geheimnisse wie Passwörter oder Keys |
| `sudo …` | Administratorrechte (Mac/Linux) |
| `>` | überschreibt eine Datei ohne Nachfrage |

## Extras aus „Mehr Terminal“

| Was | Mac/Linux/Git Bash | Windows PowerShell |
|---|---|---|
| GIF aus Bildern (ImageMagick) | `convert -delay 60 -loop 0 marie_{0..23}.png mariechen.gif` | nur in Git Bash |
| cowsay installieren | `brew install cowsay` / `sudo apt install cowsay` | `Install-Module -Name CowsaySharp -Scope CurrentUser` |
| Sprechende Kuh | `echo "Hallo Workshop!" \| cowsay` | `Get-Cowsay -message "Hallo Workshop!"` |

## Weiterführend

[ss64.com/bash](https://ss64.com/bash/) für Mac/Linux/Git Bash, [ss64.com/ps](https://ss64.com/ps/) für PowerShell: kompakt, kostenlos, ohne Anmeldung.
