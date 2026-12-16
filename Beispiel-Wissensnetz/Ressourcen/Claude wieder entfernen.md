---
type: Anleitung
sources: https://code.claude.com/docs/en/setup
---

Du willst Claude nicht dauerhaft auf deinem Rechner? So baust du alles aus [[00-installation#Teil B: Claude Code und Claudian|Teil B]] wieder zurück. **Obsidian und deine Notizen bleiben unangetastet.**

Reihenfolge einhalten – sonst legt ein noch laufendes Programm gelöschte Ordner neu an.

## 1. Abmelden

Im Terminal `claude` starten, dann eintippen:
```
/logout
```
Danach mit `/exit` beenden.

## 1b. Workshop-Key entfernen

Hast du im Workshop einen Key bekommen und dauerhaft gesetzt (Kurs, Schritt B6), lösch ihn wieder. Er wird am 19.12. ohnehin gesperrt, sauberer ist es trotzdem.

**Windows PowerShell:**
```
[Environment]::SetEnvironmentVariable("ANTHROPIC_API_KEY", $null, "User")
```

**Windows cmd:**
```
reg delete HKCU\Environment /v ANTHROPIC_API_KEY /f
```

**macOS:** `sed -i '' '/ANTHROPIC_API_KEY/d' ~/.zshrc` · **Linux:** `sed -i '/ANTHROPIC_API_KEY/d' ~/.bashrc`

Auf Mac/Linux steht der Key außerdem in Claudian: **Einstellungen → Claudian → Providers → Claude Code → Environment → Custom variables**, Zeile löschen.

## 2. Claudian aus Obsidian entfernen

1. **Einstellungen** → **Externe Erweiterungen** → bei **Claudian** auf **Deinstallieren**
2. Obsidian schließen
3. Im Vault-Ordner den versteckten Ordner **`.claudian`** löschen (Chatverläufe + Einstellungen von Claudian)
   - Windows-Explorer: **Ansicht** → **Einblenden** → **Ausgeblendete Elemente**
   - Mac-Finder: `Cmd` + `Shift` + `.`

## 3. Claude Code CLI löschen

Terminal öffnen, passende Zeilen kopieren. Kein Adminrecht nötig.

**Windows PowerShell:**
```
Remove-Item -Path "$env:USERPROFILE\.local\bin\claude.exe" -Force
Remove-Item -Path "$env:USERPROFILE\.local\share\claude" -Recurse -Force
```

**Windows cmd:**
```
del "%USERPROFILE%\.local\bin\claude.exe"
rmdir /s /q "%USERPROFILE%\.local\share\claude"
```

**macOS / Linux:**
```
rm -f ~/.local/bin/claude
rm -rf ~/.local/share/claude
```

## 4. Einstellungen und lokalen Verlauf löschen

⚠️ Löscht alle Claude-Code-Einstellungen und Chatverläufe auf diesem Rechner. Nutzt du die **Claude Desktop App** weiter, diesen Schritt überspringen – sie verwendet denselben Ordner.

**Windows PowerShell:**
```
Remove-Item -Path "$env:USERPROFILE\.claude" -Recurse -Force
Remove-Item -Path "$env:USERPROFILE\.claude.json" -Force
```

**Windows cmd:**
```
rmdir /s /q "%USERPROFILE%\.claude"
del "%USERPROFILE%\.claude.json"
```

**macOS / Linux:**
```
rm -rf ~/.claude
rm -f ~/.claude.json
```

**Test:** `claude --version` → Fehlermeldung „nicht gefunden“ = erledigt. Kommt doch noch eine Versionsnummer: Terminal neu öffnen und nochmal testen; sonst gibt es eine zweite Installation – in der Session fragen.

## 5. Konto aufräumen (optional)

- **API-Key genutzt?** console.anthropic.com → **API Keys** → Key löschen. Restguthaben bleibt im Konto.
- **Pro/Max-Abo:** läuft unabhängig von der Installation weiter. Kündigen unter claude.ai → **Einstellungen** → **Abrechnung**.
- Was mit bereits gesendeten Inhalten passiert: [[Claude Code Datenfluss]].

## 6. Reste, die nicht stören

- **[[PATH]]-Eintrag** `.local\bin` bzw. `~/.local/bin`: kann bleiben, zeigt nur auf einen leeren Ordner.
- **Web Clipper** (Schritt B7b): im Browser unter Erweiterungen entfernen, falls gewünscht.
