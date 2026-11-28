---
type: Konzept
---

Eine Liste von Ordnern, in denen dein [[Terminal]] nach Programmen sucht, wenn du einen Befehl tippst. Tippst du `claude`, schaut das Terminal ausschließlich in diesen Ordnern nach — nirgendwo sonst.

**Beispiel: `%USERPROFILE%\.local\bin`** — kein Befehl, sondern eine Ordner-Adresse. `%USERPROFILE%` ist ein Platzhalter für deinen Benutzerordner (z. B. `C:\Users\Anna`), `.local\bin` der Unterordner, in dem der Installer `claude.exe` ablegt. Weil der Ordner dir gehört, braucht weder Installieren noch Eintragen Adminrechte. Auf Mac/Linux heißt derselbe Ordner `~/.local/bin`.

Eigentlich soll ein Installer seinen Programm-Ordner selbst dort eintragen. Beim Claude-Code-Installer klappt das in der Praxis fast nie vollständig — deshalb ist der Eintrag im Installations-Kurs ein regulärer Schritt (B5b). Zwei Dinge gehen typischerweise schief:

- **Ein bereits offenes Terminal-Fenster liest die PATH-Liste nicht neu ein.** Lösung: Fenster komplett schließen, neues öffnen.
- **Der Installer trägt den Ordner gar nicht ein.** Dann bleibt nur: von Hand ergänzen (Windows: Umgebungsvariablen-Einstellungen; Mac/Linux: Zeile in `~/.zshrc`/`~/.bash_profile`/`~/.bashrc` anhängen).

Betrifft nicht nur Claude Code — genau dasselbe Muster taucht bei jedem kommandozeilenbasierten Tool auf, das „installiert, aber nicht gefunden" wird.
