# Mehr Terminal

Die Grundlagen stehen in [Terminal lernen](1-terminal-lernen.html): Terminal öffnen, Spielplatz, nützliche Tasten, Befehle lesen und einschätzen, Nachschlagen. Hier geht es weiter: etwas Hintergrund und drei Übungen, die zeigen, wie viel in diesem unscheinbaren Fenster steckt. Alle Befehle zum Nachschlagen: [[3-cheatsheet-command-line|Cheatsheet Command Line]].

Inhaltlich angelehnt an das [Django Girls Tutorial](https://tutorial.djangogirls.org/en/intro_to_command_line/), die GIF-Übung an [Code4Girls](https://github.com/P3nny/Code4Girls_4U/blob/master/Code4Girls%20-%20Command%20Line.ipynb).

## Was ist die Command Line?

Die Command Line (auch: [[Terminal]], Konsole, CLI) ist der ursprüngliche „Prompt“. Bevor es grafische Oberflächen gab, tippten Programmiererinnen Befehle ein, und der Computer erledigte textbasiert, was du heute mit der Maus machst. Eine Zeile kann viele Mausklicks ersetzen.

Auswendig lernen musst du nichts, dafür hast du eine KI. Aber zu verstehen, was sie tun will, lohnt sich, spätestens wenn sie etwas anderes tut als erwartet.

---

## Drei Power-Übungen

Die Command Line kann weit mehr als Ordner verschieben. Hier drei kleine, greifbare Beispiele, was möglich ist, sobald man Befehle kombiniert.

### 1. Eine echte Pipeline: dein Second Brain auf einen Blick

Drei Command Line - Werkzeuge zu einer Pipeline kombiniert: `grep` durchsucht Text nach einem Muster, `sort` bringt Zeilen nebeneinander, `uniq -c` zählt, wie oft jede vorkommt.

**Zum Warmwerden:** Öffne ein Terminal im Workshop-Ordner (Rechtsklick im Ordner → Terminal, wie in [Terminal lernen](1-terminal-lernen.html), Abschnitt 1) und durchsuche alle Markdown-Dateien nach dem Wort „OKF":

```
grep -r "OKF" . --include="*.md" | sort
```

- `grep -r "OKF" .` = durchsuche rekursiv (auch Unterordner) ab dem aktuellen Ordner (`.`) nach „OKF"
- `--include="*.md"` = nur in `.md`-Dateien suchen
- `| sort` = die Fundstellen alphabetisch sortiert ausgeben

**Jetzt eine Nummer größer — eine echte Bestandsaufnahme deines Second Brains:**

```
grep -h "^type:" Beispiel-Wissensnetz/*/*.md | sort | uniq -c | sort -rn
```

- `grep -h "^type:" Beispiel-Wissensnetz/*/*.md` = durchsucht jede Notiz in den Unterordnern nach der Frontmatter-Zeile `type:`, `-h` unterdrückt die Dateinamen in der Ausgabe
- `sort` = bringt gleiche Werte nebeneinander — Voraussetzung, damit `uniq` sie erkennt
- `uniq -c` = zählt, wie oft jeder `type`-Wert vorkommt
- `sort -rn` = sortiert nach dieser Zahl, absteigend (`r` = reverse, `n` = numerisch)

**Auflösung:** Die Ausgabe zeigt dir z. B. `3 type: Konzept`, `2 type: Tool` — auf einen Blick, welche Notiz-Arten in deinem Vault am häufigsten sind. Kein Plugin, keine KI, vier eingebaute Werkzeuge kombiniert. Genau so durchsuchen und verdichten erfahrene Nutzerinnen riesige Codebasen oder Logdateien in Sekunden, statt jede Datei einzeln zu öffnen.

*Windows-Hinweis: In PowerShell funktioniert die Bestandsaufnahme ähnlich mit `Select-String -Path Beispiel-Wissensnetz\*\*.md -Pattern "^type:" | Group-Object Line | Sort-Object Count -Descending`. Für die Original-Unix-Befehle empfiehlt sich Git Bash.*

### 2. Aus Einzelbildern ein GIF bauen: dein Pixel-Einhorn wird lebendig (Extra zum Nachlesen)

![[code4girls.png|150]]

Mit dem Werkzeug **ImageMagick** lässt sich aus einer Reihe von Bildern in Sekunden eine Animation basteln. Im Vault liegen unter `Beispiel-Wissensnetz/bilder/marie/` schon 24 fertige Frames eines Pixel-Einhorns (`marie_0.png` bis `marie_23.png`) — die baust du jetzt zu einem laufenden GIF zusammen.[^1]

**So soll's am Ende aussehen:**

![[unicorn.gif]]

**Installation:** siehe [[00-installation-bonus#Schritt 11: Werkzeuge für die Spaß-Übungen|Installation, Teil D, Schritt 11]] — dort auch die Variante ohne Adminrechte ([[Ohne Adminrechte]]).

**Übung:** Wechsle zunächst in `/Beispiel-Wissensnetz/bilder/marie` (mit `cd` oder im Explorer/Finder auf den Ordner `Beispiel-Wissensnetz/bilder/marie` klicken und „Im Terminal öffnen"), dann baue die Animation:

```
convert -delay 60 -loop 0 marie_{0..23}.png mariechen.gif
```

- `-delay 60` = 0,6 Sekunden zwischen den Bildern
- `-loop 0` = Animation läuft endlos
- `marie_{0..23}.png` = zählt automatisch von `marie_0.png` bis `marie_23.png` hoch — eine Bash-Kurzschreibweise namens **Brace Expansion**

*Warum nicht einfach der Platzhalter `*.png` (dasselbe `*` wie bei `*.md` in der Pipeline-Übung oben)? Weil diese Dateien `marie_0` bis `marie_23` heißen, ohne führende Nullen — `*` sortiert alphabetisch (`marie_1`, `marie_10`, `marie_11`, … `marie_2`, …) statt numerisch, und die Animation würde durcheinanderspringen. Mit `{0..23}` bekommst du garantiert die richtige Reihenfolge.*

*Windows-Hinweis: `{0..23}` ist eine Bash-Funktion und läuft nur in Git Bash, nicht in PowerShell/cmd — für diese Übung brauchst du also Git Bash ([[00-installation-bonus#Schritt 10: Ein besseres Windows-Terminal|Installation, Schritt 10]]).*

**Auflösung:** Im Ordner `Beispiel-Wissensnetz/bilder/marie/` liegt jetzt `mariechen.gif` — einfach in Obsidians Dateiliste anklicken und deinem Einhorn beim Laufen zuschauen.

### 3. Eine sprechende Kuh: `cowsay` (optional — überspring das gerne, wenn's nicht klappt)

Es gibt eine große Entwicklergemeinschaft, die zusätzliche Programme fürs Terminal schreibt. `cowsay` ist eines davon: Es packt eingegebenen Text in eine ASCII-Art-Kuh mit Sprechblase — nutzlos und großartig zugleich, und ein guter erster Kontakt mit **Pipes** (`|`), also dem Weiterreichen von Ausgaben zwischen Programmen.

*Diese Übung ist die launischste im Kapitel: Auf manchen Windows-Rechnern verweigert `Install-Module` grundsätzlich den Dienst — nicht wegen eines falschen Befehls, sondern weil Firmenrichtlinien den Zugriff auf die PowerShell Gallery sperren oder ein benötigter Paketanbieter fehlt. Klappt's nicht in zwei, drei Versuchen: einfach überspringen, für den Rest des Kapitels brauchst du es nicht.*

**Installation:**

| Werkzeug   | Mac/Linux                                          | Windows                                                |
| ---------- | --------------------------------------------------- | ------------------------------------------------------- |
| **cowsay** | `brew install cowsay` / `sudo apt install cowsay`   | `Install-Module -Name CowsaySharp -Scope CurrentUser`    |

**Keine Adminrechte?** Geht trotzdem — siehe [[Ohne Adminrechte]].

*Windows-Hinweis: Git Bash bringt anders als Mac/Linux keinen Paketmanager mit (kein `apt`), `cowsay` lässt sich darüber also nicht nachinstallieren. Nimm stattdessen das PowerShell-Modul oben.*

**Übung (Mac/Linux):**
```
echo "Hallo Workshop!" | cowsay
```

Das `|` (Pipe) leitet die Ausgabe von `echo` als Eingabe an `cowsay` weiter, statt sie einfach auf dem Bildschirm auszugeben.

**Übung (Windows/PowerShell):**
```
Get-Cowsay -message "Hallo Workshop!"
```

Das PowerShell-Modul bringt sein eigenes Kommando statt der Pipe mit — Ergebnis ist dasselbe.

*Meldet PowerShell dazu einen Parameter-Fehler (nicht den grundsätzlichen Installationsfehler von oben): `Get-Help Get-Cowsay -Examples` zeigt die genaue Syntax deiner installierten Version.*

**Auflösung — so sieht das Ergebnis aus:**
```
 ________________
< Hallo Workshop! >
 ----------------
        \   ^__^
         \  (oo)\_______
            (__)\       )\/\
                ||----w |
                ||     ||
```

---

## Inspiration: Was man mit ein bisschen Programmierung noch alles automatisieren könnte

Diese Liste orientiert sich am Aufbau des Buches [*Automate the Boring Stuff with Python*](https://automatetheboringstuff.com/) von Al Sweigart (kostenlos online lesbar) — für alle, die nach dem Workshop tiefer einsteigen wollen:

- Web-Inhalte automatisch durchsuchen, herunterladen oder Formulare ausfüllen
- Text in großen Textmengen oder Dateien automatisch finden und ersetzen (Stichwort „Muster erkennen" — reguläre Ausdrücke)
- Dateien automatisch umbenennen, sortieren, verschieben oder komprimieren
- Excel-Tabellen oder Google Sheets automatisch befüllen oder auswerten
- PDFs und Word-Dokumente automatisch zusammenführen, aufteilen oder Text daraus extrahieren
- CSV-, JSON- oder XML-Dateien automatisch verarbeiten
- Zeitgesteuerte Aufgaben einrichten, die täglich oder wöchentlich von selbst laufen (Stichwort Cron aus dem Bonus-Kapitel Power-Usecase!)
- Automatisch E-Mails, SMS oder Push-Benachrichtigungen verschicken
- Diagramme erstellen oder Bilder automatisch bearbeiten (Logo einfügen, Größe ändern, drehen)
- Text aus Screenshots oder Fotos erkennen (OCR)
- Sich wiederholende Maus- und Tastatur-Aktionen automatisieren
- Text vorlesen lassen oder Sprache automatisch in Text umwandeln

Vieles davon ist mit den Grundlagen schon in Reichweite, den Rest übernimmt die KI aus `03-claude-code` und `05-ki-second-brain`.

**Weiter geht's:** Kapitel 3, Claude Code: [[1-claude-code|Claude auf deinem Rechner]].

[^1]: Idee und Bildmaterial für die GIF-Übung aus P3nny, „Code4Girls – Command Line" ([GitHub](https://github.com/P3nny/Code4Girls_4U/blob/master/Code4Girls%20-%20Command%20Line.ipynb)).
