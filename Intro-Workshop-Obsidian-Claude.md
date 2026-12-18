---
theme: night
transition: slide
slideNumber: true
controls: true
progress: true
defaultTemplate: "[[Intro-Folien-Vorlage]]"
---

![[Beispiel-Wissensnetz/bilder/Lebkuchen und LLMs im Gründungszentrum.png|700]]

note: Browser auf 67%

---

## Schön, dass ihr dabei seid

![[Beispiel-Wissensnetz/bilder/me_twinkle.gif|300]]

---

## Am Ende des Tages …

- habt ihr mit Claude eine Webseite gebaut
- kennt ihr die Command Line, die Kommandozentrale eures Rechners
- arbeitet Claude direkt auf euren Rechnern – und ihr behaltet die Kontrolle
- sortiert Claude euer Wissen in Obsidian

<small>**Warum Claude?** Weil es nicht nur chattet, sondern direkt in euren Ordnern arbeiten kann. Notizen sortieren ist nur ein Anwendungsfall, aber ein sehr sinnvoller.</small>

note: 

---

<grid drag="100 14" drop="0 7">
## Außerdem …
</grid>

<grid drag="48 70" drop="3 25" align="left" style="font-size:0.8em">

- lernt die wunderbaren Frauen im Raum kennen
- schmiedet neue Netzwerke
- habt Mut euren eigenen Kopf und Rechner zu benutzen
- beim Rest hilft euch die KI 

</grid>

<grid drag="46 75" drop="52 22">
![[Beispiel-Wissensnetz/bilder/Laptop mit Gehirn und Warntext.png]]
</grid>

---

## Unser Tag

- **10:00** Kennenlernen – mit KI
- **10:45** Claude im Browser, Terminal
- **ca. 11:50** Kurze Pause, Mittagessen bestellen
- **12:00** Claude auf dem Rechner, Obsidian
- **ca. 12:45** Mittagspause
- **13:30** weiter Claude Code
- **13:45** Obsidian: dein Wissensspeicher
- **15:30** Fragen und Austausch

<small>Kleine Pausen etwa jede Stunde</small>

---
<!-- .slide: style="font-size:0.8em" -->
## Wie arbeiten wir?

- Wertschätzend
- Fragen stellen, miteinander austauschen
- Voraussetzungslos: Es ist ok, kein Grundwissen zu haben
- Gerne per Du

![[Beispiel-Wissensnetz/bilder/keine_panik.png|250]]

Wer hat kein Claude pro Abo? Wer darf nichts installieren?

---

<!-- .slide: style="font-size:0.8em" -->
## Los geht's: claude.ai öffnen

Claude **Free oder Pro**: Für den Vormittag reicht beides.
Falls noch kein Konto: Jetzt eines machen.

<small>Ab Mittag arbeitet Claude auf eurem Rechner. Dafür braucht es Pro/Max oder einen Workshop-Key.</small>

<p style="font-size:1.6em; margin-top:1em;"><strong>https://claude.ai/new</strong></p>

note: Wer noch kein Konto hat, legt es jetzt an. Zeige ich im Browser. Handzeichen: Wer hat Pro/Max? Wer nicht, bekommt in der Pause um 12 einen Workshop-Key oder einen der 5 Plätze im Browser (Weg 2). 
Jetzt schon notieren, wer was braucht.

---

<!-- .slide: style="font-size:0.8em" -->
<grid drag="100 14" drop="0 7">
## claude.ai einstellen
</grid>

<grid drag="42 75" drop="3 22" align="left" style="font-size:0.6em">

→ unten links dein Name → **Einstellungen**

1. **Datenschutz:** „Claude verbessern“ **aus**<br><small>Deine Chats werden nicht fürs Training genutzt</small>
2. **Funktionen:** 
	- **An:** „Artefakte“ und „Dateien erstellen und bearbeiten“ 
	- **Aus**: „Internetzugriff beim Erstellen von Dateien“ <br><small>Claude baut Webseiten und Dateien, lädt dafür aber nichts aus dem Internet nach</small>

</grid>

<grid drag="53 75" drop="46 22">
![[Beispiel-Wissensnetz/bilder/claude_einstellungen.png]]
</grid>

note: Direktlink Datenschutz: claude.ai/settings/data-privacy-controls. Zeige ich im Browser.

---

<!-- .slide: style="font-size:0.7em" -->
## Kennenlernen mit Claude

1. Öffne **claude.ai/new**
2. Tippe ein, deine Webseite erscheint dann rechts

> Interview mich mit vier Fragen, eine nach der anderen: Name, beruflicher Hintergrund, Erfahrung mit KI, ein Fun Fact. Bau daraus eine kleine Webseite, die mich vorstellt.

note: 

---

<!-- .slide: style="font-size:0.7em" -->
## Zum Beispiel

<iframe src="01-claude-im-browser/Patricia%20Ennenbach.html" style="width:100%; height:440px; border:0; border-radius:8px; background:#fff;"></iframe>

note: Kurz live zeigen, ca. 2 Min. (1) Claude zeigt die Webseite **rechts neben dem Chat** an. Das nennt sich Artefakt. (2) Oben rechts am Artefakt: **Herunterladen**, dann wird eine .html-Datei gespeichert. (3) Die Datei im Download-Ordner doppelklicken, dann öffnet sie sich im Browser, ganz ohne Claude. Beispieldatei: 01-claude-im-browser/Patricia Ennenbach.html

---

<!-- .slide: style="font-size:0.7em" -->
## Kennenlernen mit Claude

1. Arbeitet zu zweit
2. Öffne **claude.ai/new**
3. Tippe ein, lasse deine Nachbarin ausfüllen 
4.  Webseite erscheint dann rechts

> Interview mich mit vier Fragen, eine nach der anderen: Name, beruflicher Hintergrund, Erfahrung mit KI, ein Fun Fact. Bau daraus eine kleine Webseite, die mich vorstellt.

Bonus-Übung: Mach es weihnachtlich: „Im Hintergrund soll es schneien. Farben schwarz und pink.“
Fertig? Herunterladen und im Browser öffnen

⏱ 6 min pro Person, dann tauschen

---

## Gegenseitig vorstellen

1. Stelle deine Nachbarin und ihre Seite in 30 Sekunden vor
2. Hat Dich etwas an Claudes Arbeit überrascht?

note: Nach 15 Min. Bauzeit. Runde ca. 10 Min., Workshop-Uhr: Knopf „30 Sek“.

---

# Claude im Browser

note: 

---

<!-- .slide: style="font-size:0.8em" -->
## Code als Universalwerkzeug

Claude kann nicht nur Text: Es baut euch **Excel-, PowerPoint-, Word- und PDF-Dateien** und Webseiten wie eure Steckbriefe. Diese Ergebnisse heißen **Artefakte**.

Der Trick: Claude schreibt sich im Hintergrund ein kleines Programm, das die Datei baut, und führt es in einer abgeschotteten Umgebung aus.

note: Quellen: Anthropic, Agent Skills (claude.com/blog/skills) und Claude Docs, Skills-Guide (platform.claude.com/docs/en/api/skills-guide). Das „kleine Programm“ ist der rote Faden: Nach der Tabellen-Übung lassen wir Claude selbst ein Programm schreiben.

---

<!-- .slide: style="font-size:0.7em" -->
## Übung: Tabellen mit Claude

1. Öffne **claude.ai/new**
2. Tippe ein, deine Tabelle erscheint dann rechts
> Erstelle eine Excel-Tabelle für eine Lebkuchen-Backaktion: Zutaten, Menge, Preis, Summe.

3. Verdopple die Mengen: In claude oder herunterladen und in Excel
4. Umwandeln: „Mach daraus ein PDF zum Ausdrucken auf A4.“
5. Vergleicht mit eurer Nachbarin: Ist eure Tabelle gleich?

⏱ 5 Minuten

note: Ca. 10 Min. mit Nachbesprechung

---

<!-- .slide: style="font-size:0.75em" -->
## Gleicher Prompt, andere Tabelle

Ein Sprachmodell wählt jedes nächste Wort nach **Wahrscheinlichkeit** und würfelt dabei ein Stück weit. Darum unterscheiden sich Zutaten, Mengen, Preise und Spaltennamen von Mal zu Mal.

Daraus folgt:
- **Ergebnisse immer prüfen**
- **Immer gleiches Ergebnis nötig?** Lasst Claude ein Programm schreiben. Ein Programm macht bei jedem Lauf genau dasselbe.

note: Überleitung zur Skript-Übung: Genau so ein Programm bauen wir gleich.

---

## 5 Minuten Pause

---

<!-- .slide: style="font-size:0.65em" -->
## Den eigenen Rechner neu benutzen 1: Command Line

Um besser zu verstehen, wie Claude auf eurem Rechner arbeitet, lernen wir jetzt die **Command Line** / das Terminal kennen:

> **github.com/P3nny/obsidian-installationsparty** 

---
<!-- .slide: style="font-size:0.65em" -->
## Runterladen, speichern, entpacken
- grüner Button **Code** → **Download ZIP** → in **Downloads** speichern
- Entpacken: Windows Rechtsklick → **Alle extrahieren**, Mac Doppelklick
 - `obsidian-installationsparty-main` öffnen. Windows: gibt es zweimal, **den inneren nehmen**
 
**Steht in der Adresszeile „OneDrive“?** Ordner nach **Downloads** verschieben.

---
<!-- .slide: style="font-size:0.65em" -->
### Terminal kennenlernen

- `02-command-line` öffnen
- `1-terminal-lernen.html` doppelklicken (öffnet sich im Browser)

⏱ 25 Minuten, bis Abschnitt 5 einschließlich · **Bonus:** Abschnitt 7 „Befehle einschätzen“

note: Live am Beamer vormachen, langsam: ZIP laden, Downloads öffnen, Alle extrahieren, innerer Ordner, 02-command-line, Doppelklick. Ordner 00–05 kurz erklären. Screenshot zum Download: Kurs, Schritt A1. Browser-Tab offen lassen. OneDrive: Firmenrechner verschieben Dokumente und Desktop oft dorthin. Dann sperrt OneDrive beim Hochladen Dateien (Claude meldet „Zugriff verweigert“) und Pfade werden zu lang.

---

<grid drag="100 14" drop="0 8" style="font-size:0.7em">
## Fenster nebeneinander
</grid>

<grid drag="36 22" drop="12 26" style="border:3px solid #888; border-radius:8px; font-size:0.8em">
**Browser mit Anleitung**<br>links: lesen
</grid>

<grid drag="36 22" drop="52 26" style="border:3px solid #e6a23c; border-radius:8px; font-size:0.8em">
**Terminal**<br>rechts: umsetzen
</grid>

<grid drag="90 40" drop="5 54" style="font-size:0.6em">

| | Browser nach links | Terminal nach rechts |
|---|---|---|
| **Windows** | anklicken, **Windows-Taste + ←** | anklicken, **Windows-Taste + →** |
| **Mac** | grüner Punkt oben links → **Fenster links anordnen** | rechts daneben anklicken |

</grid>

note: Live am Beamer vormachen: Terminal per Rechtsklick im Workshop-Ordner öffnen, dann beide Fenster nebeneinander. Links lesen, rechts umsetzen. Windows 11 bietet nach Windows-Taste + ← die übrigen Fenster zur Auswahl an, einfach das Terminal anklicken. Das brauchen wir den ganzen Tag: Spielplatz, Skript-Übung, Installation.

---

<grid drag="100 14" drop="0 8" style="font-size:0.7em">
## Drei Tasten sparen Tipparbeit
</grid>

<grid drag="90 50" drop="5 26" style="font-size:0.65em">

<style>
.key { display:inline-block; min-width:1.6em; padding:0.15em 0.6em; border:2px solid #aaa; border-bottom-width:5px; border-radius:0.35em; background:#2a2a3a; color:#fff; font-family:inherit; font-weight:bold; text-align:center; }
</style>

| Taste | Was sie tut |
|---|---|
| <kbd class="key">Tab ⇥</kbd> | ergänzt Ordner- und Dateinamen: `02` tippen, Tab, fertig |
| <kbd class="key">↑</kbd> | holt den letzten Befehl zurück (Pfeil nach oben) |
| <kbd class="key">Strg</kbd> + <kbd class="key">C</kbd> | bricht einen laufenden Befehl ab, auch wenn das Terminal gerade arbeitet |

</grid>

<grid drag="90 10" drop="5 80" style="font-size:0.45em">
Alle Tasten und Befehle: `1-terminal-lernen.html`, Abschnitt 4 · `3-cheatsheet-command-line.md`
</grid>

note: Live vormachen: im Terminal `cd 02` + Tab, dann Pfeil nach oben. Strg + C ist der Notausgang, den wir nachmittags bei Claude Code wieder brauchen.

---

<!-- .slide: style="font-size:0.8em" -->
## Zurück in den Browser

Ein Befehl im Terminal ist **weg, sobald das Fenster zu ist**.

Schreibt man die Befehle in eine **Datei**, wird daraus ein **Skript**: Nächstes Jahr startet ihr es einfach wieder.

Skripte für PowerShell und Mac schreibt **Claude sehr gut**. Davon gibt es Millionen Beispiele, aus denen es gelernt hat.

**Also: Claude schreibt das Skript, ihr startet es im Terminal.**

note: Brücke vom Spielplatz zur Übung. Der Spielplatz hat gezeigt, wie Befehle aussehen; jetzt lassen wir sie von Claude schreiben und bündeln. Rückgriff auf „Code als Universalwerkzeug“: Claude schreibt sich Programme, diesmal für euren Rechner.

---

<!-- .slide: style="font-size:0.65em" -->
## Übung: Fotos archivieren

Im Ordner `skript-uebung` liegen 12 Foto-Ordner. Aus jedem soll eine ZIP-Datei werden, damit ihr sie zu Weihnachten per Mail verschicken könnt. Für die .zip schreibt ihr jetzt ein Skript, das nächstes Jahr wieder läuft.

Kopiert den Text aus prompt.txt und fügt ihn bei claude.ai ein:

> Kurzversion: Schreib mir ein PowerShell-Skript namens zip.ps1 /  zip.sh das aus jedem Unterordner eine ZIP-Datei macht. Vorhandene ZIP-Dateien soll es überspringen und am Ende sagen, wie viele neu sind.

Skript als `zip.ps1` / `zip.sh`  
in den Ordner `skript-uebung` herunterladen

note: . 

---

<!-- .slide: style="font-size:0.68em" -->
## Skript starten

1. Terminal im Ordner `skript-uebung` öffnen: Ordner im Explorer/Finder öffnen → Rechtsklick → **In Terminal öffnen** (Mac: Rechtsklick auf den Ordner → Dienste → **Neues Terminal beim Ordner**)
2. Windows: 
		> `powershell -File .\zip.ps1`<br> Bei Fehler: `powershell -ExecutionPolicy Bypass -File .\zip.ps1`<br>Mac: `bash zip.sh`
3. Fehler? Meldung zurück an Claude, und wieder von vorn

Macht im Kopf eine Strichliste: Wie oft wechselt ihr das Fenster?

⏱ 12 Minuten

note: Windows 10 hat kein „In Terminal öffnen“: dort Umschalt + Rechtsklick in den Ordner → „PowerShell-Fenster hier öffnen“. Nicht alle werden fertig, das ist gewollt: Es geht um das Hin und Her. Stolpersteine: (1) Claude bietet das Skript als Download an, dann landet es in „Downloads“ und muss verschoben werden. (2) Windows-Editor speichert als zip.ps1.txt: beim Speichern Dateityp „Alle Dateien“ wählen. (3) Fragt das Skript nach dem Ordner: einen Punkt eingeben, der heißt „dieser Ordner“. (4) Kaputte Umlaute in der Ausgabe sind harmlos (PowerShell 5 liest die Datei als ANSI). (5) Blockt die IT die Ausführung: Skriptinhalt direkt ins PowerShell-Fenster einfügen.

---

## 10 Minuten Pause

Jetzt Mittagessen bestellen: **bravo-pizza-ilmenau.de/menue**

Eigenes Essen dabei? Eine Mikrowelle gibt es im Haus.

note: Bestellung ca. 11:50, Essen ca. 12:45. In dieser Pause auch die Workshop-Keys verschicken.

---

# Claude auf deinem Rechner


---

<!-- .slide: style="font-size:0.75em" -->
## Chatbot oder Agent?

**Bislang: Chatbot.** Claude schreibt das Skript. Ihr kopiert, speichert, startet und tragt Fehler zurück. Ihr seid Claudes Hände. (2022–2024)

Claude: Wie ein Koch, der Rezepte vorliest.

**Gleich: Agent.** **Claude Code** läuft in eurem Terminal. Es schaut selbst in eure Ordner, schreibt das Skript, startet es, liest die Fehlermeldung und verbessert, bis es läuft. (Seit 2025) 

Claude: Steht als Koch **in der Küche** und benutzt Werkzeuge.

note: 

---
<!-- .slide: style="font-size:0.7em" -->
## Sicherheitsnetz

Das Terminal hat viel Macht, und Claude Code läuft darin **mit euren Rechten**. Darum:

- **Nur im Übungs- oder Vault-Ordner starten**, nie im ganzen Benutzerordner
- **Rückfragen lesen.** Im Zweifel **Nein**, kein „Don't ask again“
- **Esc** bricht eine laufende Aktion ab
- **Installationsbefehle nur aus der Anleitung**, Vorsicht mit Foren oder Chats
- **Keine Passwörter oder Kundendaten** in Ordner oder Chat

Zu heikel? Am Ende des Workshops können wir Claude Code wieder **löschen**. Wenn ihr das dauerhaft und viel nutzen wollt: Claude Code arbeitet sicherer in Virtuellen Maschinen (VM) oder auf externen Servern mit Sicherheitsnetz (Harness). Sprecht mit eurer IT.

---
<!-- .slide: style="font-size:0.68em" -->
## Erlauben oder nicht?

Claude Code fragt, bevor es einen Befehl ausführt. Was antwortet ihr?

1. `ls`
2. `Compress-Archive 2026-01 2026-01.zip`
3. `rm -rf *` (Windows: `Remove-Item -Recurse *`)

Wer unsicher ist: Nein sagen und Claude fragen, was der Befehl tut.

---

<!-- .slide: style="font-size:0.65em" -->
## Den eigenen Rechner neu benutzen 2: Claude Code

**Ziel:** Im Terminal `claude` eintippen, und Claude antwortet.

---
<!-- .slide: style="font-size:0.65em" -->

> 00_obsidian-installationsparty/00_Installations-Anleitung/index.html

| Euer Zugang                                                 | So geht's                                                                   |
| ----------------------------------------------------------- | --------------------------------------------------------------------------- |
| **Pro/Max-Abo**                                             | installieren und anmelden                                                   |
| **Workshop-Key** von mir, per E-Mail                        | installieren, Key hinterlegen                                               |
| **Umgebung im Browser** (5 Plätze), z. B. für Firmenrechner | Bescheid sagen, nichts installieren. Runde 2 macht ihr dort in **Claudian** |
**Claude antwortet?** Gleich weiter mit **Obsidian installieren**

⏱ 35 Minuten

note: Wer nicht sicher ist, ob sie Software installieren darf: Umgebung im Browser nehmen und es danach mit der IT klären. Nach 15 Min. noch keine Antwort von Claude: ebenfalls Umgebung im Browser. Wartezeit: Abschnitt 7 „Befehle einschätzen“. Wer A2 nicht mehr schafft, holt es nach der Mittagspause nach.

---
## MITTAGSPAUSE 

![[Beispiel-Wissensnetz/bilder/lebkuchenfrau.svg|260]]

---

<!-- .slide: style="font-size:0.62em" -->
#### Modus wechseln: Accept Edits

**Shift + Tab** schaltet den Modus um, auch mitten in der Sitzung. Mehrmals drücken, bis unten der richtige steht.

| Unter dem Eingabefeld steht … | Bedeutung                                                                              |
| ----------------------------- | -------------------------------------------------------------------------------------- |
| *auto*                        | **teilw. Standard:** Tut viel selbst, checkt auf Schadcode                             |
| `⏵⏵ accept edits on`          | **Accept Edits:** Dateien schreiben ohne Rückfrage, **Befehle fragt Claude weiterhin** |
| `⏸ plan mode on`              | **Plan:** Claude plant nur und ändert nichts                                           |

**Für heute: Accept Edits.** Ihr seht im Chat, welche Dateien Claude schreibt, und entscheidet weiter über jeden Befehl.

note: Shift+Tab reagiert nicht (manche Windows-Terminals)? Alt+M probieren. Steht unten etwas mit „bypass“ oder „auto“: weiterdrücken, diese Modi nutzen wir nicht.

---

<!-- .slide: style="font-size:0.7em" -->
## Runde 2: Claude macht's selbst

1. Reste aus Runde 1 im Ordner `skript-uebung` löschen (ZIPs, Skript)
2. Terminal im Ordner `skript-uebung` öffnen (Rechtsklick → In Terminal öffnen)
3. `claude` eintippen. „Trust this folder?“ → **Ja**, nur hier. Dann **Shift + Tab**, bis unten `accept edits on` steht
4. 📋 `runde2_prompt.txt` öffnen, Prompt 1 kopieren: *„ZIP-Skript schreiben, erst den Plan zeigen“*
5. Rückfragen lesen, wie bei „Erlauben oder nicht?“
6. Eine ZIP-Datei löschen, dann Prompt 2: *„Nochmal laufen lassen“*

 ⏱ 12 Minuten

note: 

---

<!-- .slide: style="font-size:0.8em" -->
## So arbeitet ihr gut mit Claude Code

1. Startet Claude **in dem Ordner, um den es geht**
2. Lasst euch bei größeren Aufgaben **erst den Plan zeigen**
3. **Lest die Rückfragen** und prüft das Ergebnis

**Was Claude liest, wird zu Anthropic übertragen.** Keine Passwörter und keine Kundendaten in Ordner oder Vault.

note: 

---

# Obsidian: dein Wissensspeicher

note: 

---

<!-- .slide: style="font-size:0.7em" -->
## Warum Obsidian?

Wir sind heute Vormittag tief in eure Rechner und vielleicht auch außerhalb eurer Komfortzone getaucht.

Obsidian ist ein gutes praktisches Beispiel, das man für **Wissens- und Projektmanagement mit KI-Unterstützung** verwenden kann.

- **Notizen-App**, kostenlos, auch beruflich
- im Grunde ein komfortabler Editor für einen Ordner Markdown-Dateien, den **Vault**
- Notizen verlinken sich, die **Graph-Ansicht** zeigt die Verbindungen
- **KIs arbeiten unter der Haube viel mit Markdown:** in ihren Antworten und in Anweisungen wie `CLAUDE.md`. Eure Notizen können sie direkt lesen und schreiben

note: Markdown = einfacher Text mit ein paar Zeichen für die Formatierung, z. B. # für Überschriften, - für Listen, ** für fett. Den Vergleich mit PDF und Word zeigt die nächste Folie, dort nur kurz stehen bleiben.

---

<!-- .slide: style="font-size:0.7em" -->
## Dieselbe Einkaufsliste – so sieht sie die Maschine

<split even gap="2">

```
%PDF-1.7  (einkaufsliste.pdf)
4 0 obj << /Length 112 >>
stream
BT /F1 18 Tf 72 720 Td
(Einkaufsliste) Tj ET
BT /F2 11 Tf 80 690 Td
(\225 Milch) Tj ET
BT /F3 11 Tf 80 675 Td
(\225 Brot) Tj ET
endstream
```

```xml
<!-- einkaufsliste.docx -->
<w:p><w:pPr>
 <w:pStyle w:val="Heading1"/>
</w:pPr><w:r>
 <w:t>Einkaufsliste</w:t>
</w:r></w:p>
<w:p><w:pPr><w:numPr>
 <w:ilvl w:val="0"/>
 <w:numId w:val="1"/>
</w:numPr></w:pPr><w:r>
 <w:t>Milch</w:t></w:r></w:p>
<w:p>…<w:rPr><w:b/></w:rPr>
 <w:t>Brot</w:t>…</w:p>
```

```markdown
<!-- einkaufsliste.md -->
# Einkaufsliste

- Milch
- **Brot**
```

</split>

PDF: *wo* steht *welcher* Text in *welcher* Schrift · Word: Inhalt versteckt im XML · Markdown: **nur der Inhalt**

Weniger Ballast heißt weniger Tokens und weniger Fehler

note: PDF beschreibt nur Positionen und Schriftgrößen. Dass „Einkaufsliste“ eine Überschrift ist, muss die KI aus der Schriftgröße 18 erraten. Meist ist der Teil zusätzlich komprimiert, dann ist es reiner Zeichensalat. Eine .docx-Datei ist ein ZIP-Archiv; der Text steckt in word/document.xml, umgeben von Formatierungs-Tags (vereinfacht dargestellt). Markdown: die Datei *ist* der Text. Weniger Ballast heißt weniger Tokens und weniger Fehler. Ausführlicher Vergleich: Kapitel 5, Teil 1.

---

<grid drag="100 14" drop="0 8" style="font-size:0.7em">
## Jeder Chat fängt bei null an
</grid>

<grid drag="58 66" drop="5 22" style="font-size:0.55em" align="left">

**Das Problem:** Claude kennt euch nicht. Jeder neue Chat startet leer, also kommen allgemeine Antworten.

**Die Lösung:** ein Ordner mit eurem Wissen, ein **Vault**. Claude liest darin **und schreibt hinein**.

- **Markdown** → Mensch und KI lesen dieselbe Datei
- **lokal und offen** → euer Wissen gehört euch, nicht einem Anbieter
- **wächst mit** → jede Notiz macht die nächste Antwort besser

</grid>

note: Gleich im Vault der Beweis: „Wann mache ich mit Frau Sarnowski den Kickoff?“ Die Antwort steht in keiner Notiz allein. Rückgriff auf „Chatbot oder Agent?“: Claude Code braucht einen Ordner, in dem es arbeiten kann. Obsidian liefert den Ordner. Hintergrund für Nachfragen: Karpathy-Kreislauf (sammeln, verdichten, fragen, zurücklegen) und Tom Liu („der Engpass ist die Fleißarbeit nach dem Lesen“), beide in Clippings/ und Kapitel 5, Teil 3.

---

### Wie spielt das zusammen?

![[Beispiel-Wissensnetz/bilder/claude-zusammenspiel.svg|900]]

note: claude.ai = im Browser, Free reicht. Claude Code = im Terminal, arbeitet in einem Ordner. Claudian = Plugin in Obsidian, arbeitet im ganzen Vault und nutzt im Hintergrund Claude Code, darum installieren wir beides. Claudian ist ein Community-Plugin, kein offizielles Anthropic-Produkt, Oberfläche auf Englisch. Zwei Modi: Safe (fragt vor dem Löschen und vor vielen Befehlen, Notizen ändert es direkt) und YOLO (macht einfach). Schalter unten rechts im Chat, gleich nach der Installation auf Safe stellen.

---

<!-- .slide: style="font-size:0.62em" -->
## Obsidian und Claudian einrichten

**Ziel:** Claudian beantwortet eine Frage zu eurem Vault.

<split even gap="3">

<div>

**Weg 1: Auf eurem Rechner**
 
> **00_obsidian-installationsparty/00_Installations-Anleitung/index.html**

1. **Obsidian** ist installiert
2. Workshop-Ordner vom Vormittag als Vault öffnen
3. **Claudian installieren** und auf **Safe** stellen

</div>

<div>

**Weg 2: Fertige Umgebung im Browser**

Obsidian und Claudian sind dort schon eingerichtet. Direkt weiter zum Rundgang.

</div>

</split>

⏱ 30 Minuten, wer schon fertig ist, startet in 04-Obsidian

note: Workshop-Key-Nutzerinnen unter Windows: Key ist seit B6 dauerhaft gesetzt, Obsidian nur einmal neu starten. Mac: in B7 „Mit Workshop-Key“ aufklappen, Custom variables in Claudian. A1 ist schon erledigt: Der Vault ist der Ordner vom Vormittag.

---

<!-- .slide: style="font-size:0.75em" -->
## Rundgang durch euren Vault

1. Links die Ordner: `01` bis `05` sind die Kapitel von heute
2. `Beispiel-Wissensnetz/Ressourcen/Agentische KI` öffnen, einen Link anklicken
3. **Graph-Ansicht**: Strg + G (Mac: Cmd + G)
4. **Rückverweise** in der rechten Seitenleiste: Wer verlinkt auf diese Notiz?
5. Claudian öffnen (Symbol in der linken Leiste) und fragen: *„Was steht in diesem Vault?“*

📋 Ab jetzt liegen alle Prompts als Notiz bereit: **Strg + O** (Mac: Cmd + O), Namen eintippen, z. B. `rundgang_prompt`

⏱ 10 Minuten

note: Live am Beamer vormachen, alle machen mit. Bei 5 prüfen, ob der Schalter auf Safe steht. Frontmatter nur bei Nachfrage: [[Frontmatter]]. Ab hier Block 11: Kapitel 5, Teil 1.
---

<!-- .slide: style="font-size:0.75em" -->
## Mit Claudian: Fragt euren Vault

📋 `05-ki-second-brain/vault-fragen_prompt.md`

> Wann passt der Kickoff mit Frau Sarnowski?

Nennt die Antwort einen Zeitraum **und** begründet ihn? Die Antwort steht in keiner Notiz allein.

Was wäre bei derselben Frage an claude.ai im Browser?

⏱ 10 Minuten

note: Details: 05-ki-second-brain/1-plugin-setup-und-chat.md. Übung 1 braucht Kundenprojekt-Lotos.md und Arbeitspräferenzen.md (keine Termine vor 10 Uhr, freitags keine Workshops). Übung 3: claude.ai kennt Lotos nicht, das Projekt ist erfunden. Bonus = Übung 2 „Live-Wachstum“: Das Gedächtnis wächst ohne Training mit.

---

<!-- .slide: style="font-size:0.7em" -->
## In Claudian: Wissen über mich

📋 `05-ki-second-brain/ueber-mich_prompt.md`

1. *„Stell mir drei Fragen, leg `Über_mich.md` an“*
2. *„Schreib damit eine Einladung zum Lebkuchen-Nachmittag“*
3. Stört euch etwas? *„Merk dir das in `Über_mich.md`“*

Dann `Über_mich.md` öffnen und Prompt 2 wiederholen.

⏱ 10 Minuten

note: Die Pointe: Claude hat die Regel selbst eingetragen, und beim zweiten Mal hält es sich daran. Genauso funktioniert CLAUDE.md im Hauptordner: Claude liest sie bei jedem Start. Kurz öffnen und zeigen. Weg 2 (Browser): Über_mich.md wird am 19.12. mit dem Server gelöscht. Kürzen: nur Prompt 1 und 3.

---
### Grundregeln festlegen mit CLAUDE.md
Genauso funktioniert die CLAUDE.md im Hauptordner: Claude liest sie bei jedem Start. <br>
<small>Mehr dazu: `05-ki-second-brain/4-dein-eigenes-wissen.md`</small>
---
<!-- .slide: style="font-size:0.68em" -->
### Von der Inbox zur sortierten Notiz

![[Beispiel-Wissensnetz/bilder/inbox-workflow.svg|900]]
<small>https://www.youtube.com/watch?v=NVUCQ-pzBn4</small>

note: Ihr werft alles ungeordnet in die Inbox, Claude schlägt vor, wohin es gehört, ihr gebt frei. Projekte haben ein Ende und wandern danach ins Archiv, Bereiche laufen dauerhaft, Ressourcen sind zum Nachschlagen. Die Ordner sind ein Vorschlag, kein Muss. Die Regeln stehen in CLAUDE.md. Vorlage: YouTube-Video „So baust du dein zweites Gehirn“ (siehe Quellen), vereinfacht: Dort gibt es zusätzlich Kontext, Daily Notes und Anhänge.

---

<!-- .slide: style="font-size:0.65em" -->
#### Übung: Claude sortiert eure Inbox

Ordner `05-ki-second-brain/inbox-uebung`: sechs rohe Notizen und ein **Playbook**, eine Arbeitsanweisung in normaler Sprache.

1. `inbox-sortieren.md` öffnen: Regeln, Ordner, Schritte
2. Eine eigene Notiz in `Inbox` anlegen, einfach drauflos
3. In Claudian (Modus **Safe**): 📋 `inbox-sortieren_prompt.md`, *„Führe das Playbook aus“*
4. Plan prüfen, Rückfragen beantworten, OK geben
5. Was liegt jetzt wo? Graph-Ansicht öffnen

**Schon fertig?** Eine Regel im Playbook ändern, neue Notiz in die Inbox, nochmal ausführen

⏱ 15 Minuten

note: Playbook und Skript: Ein Skript macht jedes Mal genau dasselbe, ein Playbook lässt Claude im Rahmen der Regeln entscheiden. Zweifelsfall ist Newsletter.md: einmalig (Projekt) oder monatlich (Bereich)? Erwartet: Weihnachtsmarkt-Stand und Website neu → Projekte, Buchhaltung → Bereiche, Lebkuchen Grundrezept und Gute Prompts → Ressourcen. Mögliche Links: Rezept und Weihnachtsmarkt, Newsletter und Website. Mehr dazu: [[Playbook]].

---

<!-- .slide: style="font-size:0.75em" -->
## Was Obsidian noch kann

- **Folien:** diese Präsentation ist eine Notiz
- **Canvas:** Whiteboard für Notizen und Ideen
- **Bases:** Notizen als Tabelle
- **Vorlagen:** gleicher Aufbau für gleiche Notizen
- **Kanban:** Aufgaben auf Karten
- **Sync:** euer Vault auf mehreren Geräten
- **Cron**: Aufgaben zeitgesteuert ausführen

<medium>Siehe Bonus Power Usecases</medium>

note: Kurz zeigen, höchstens 2 Min., bei Verzug überspringen. Eingebaut: Canvas, Bases, Vorlagen. Externe Erweiterungen: Folien (Advanced Slides), Kanban. Sync: Obsidian Sync ist kostenpflichtig, Alternativen in bonus-sync. Zum Zeigen: diese Datei im Editor, beispiel-canvas.canvas und beispiel-base.base in Beispiel-Wissensnetz. Mehr: bonus-power-usecases-obsidian.

---
# Zum Schluss

---

<!-- .slide: style="font-size:0.8em" -->
## Geschafft!

- ✔ ihr habt mit Claude eine Webseite gebaut
- ✔ ihr kennt die Command Line, die Kommandozentrale eures Rechners
- ✔ ihr wisst wie Claude auf Rechnern arbeitet, und ihr behaltet die Kontrolle
- ✔ Claude hat euer Wissen in Obsidian sortiert
- … und die Netzwerke schmieden wir jetzt weiter

note: Rückgriff auf die Ziele-Folie vom Morgen. Kurz fragen: Was davon war am überraschendsten?

---

<!-- .slide: style="font-size:0.7em" -->
## Wie geht's weiter?

- **Alles zum Nachlesen** liegt in eurem Workshop-Ordner: Kapitel 1–5, dazu Bonus-Kapitel zu Sync, Vorlagen und Automatisierung, Git
- **Claude Academy:** academy.claude.com, kostenlos, z. B. *Claude Code 101*
- **Drei Gewohnheiten:** klein anfangen (fünf Notizen reichen), „Merk dir das“ sagen, `CLAUDE.md` ab und zu nachschärfen lassen

Rückbau: 
- **Mit Workshop-Key gearbeitet?** Bitte melden, entfernen
- **Claude löschen?** Melden, Anleitung in [[Claude wieder entfernen]]

note: Workshop-Keys werden am 19.12. ohnehin gesperrt, ein liegen gebliebener Key ist danach wertlos.

---

## Blitzlicht

Jede ein Satz: **Was nehmt ihr mit?**

<br>

Ab 15:30: Fragen, Austausch und Vernetzung 🍪

note: Bei 10–12 Personen etwa 5 Minuten. Danach offenes Ende.
---

<!-- .slide: style="font-size:0.45em" -->
## Quellen

- Anthropic: [Claude 3.7 Sonnet & Claude Code](https://www.anthropic.com/news/claude-3-7-sonnet?id=Claude3.7Sonnet) · [MCP](https://www.anthropic.com/news/model-context-protocol?Sid=1) · [Agent Skills](https://claude.com/blog/skills?id=AgentSkills) · [Agenten mit Skills](https://claude.com/blog/building-agents-with-skills-equipping-agents-for-specialized-work) · [Skills-Guide](https://platform.claude.com/docs/en/api/skills-guide)
- OpenAI: [ChatGPT Plugins (2023)](https://openai.com/index/chatgpt-plugins/?authuser=0) · The Decoder: [Code Interpreter](https://the-decoder.com/openai-launches-chatgpt-code-interpreter-for-better-coding-using-only-natural-language/)
- Schick et al.: [Toolformer (2023)](https://arxiv.org/abs/2302.04761v1)
- DeepSeek-R1 in Nature: [PMC-Volltext](https://www.ncbi.nlm.nih.gov/pmc/articles/PMC12443585/) · [Übersicht Code-Intelligenz](https://arxiv.org/pdf/2511.18538)
- METR: [Entwickler-Studie 2025](https://metr.org/blog/2025-07-10-early-2025-ai-experienced-os-dev-study/)
- Stanford HAI: [AI Index 2026, Kap. 2](https://hai.stanford.edu/assets/files/ai_index_report_2026_chapter_2_technical.pdf)
- IEEE Spectrum: [Vibe Coding](https://spectrum.ieee.org/vibe-coding) · The New Stack: [Karpathy](https://thenewstack.io/vibe-coding-is-passe-karpathy-has-a-new-name-for-the-future-of-software/)
- TechCrunch: [MCP](https://techcrunch.com/2024/11/25/anthropic-proposes-a-way-to-connect-data-to-ai-chatbots/?guccounter=1) · WebProNews: [Claude Code](https://www.webpronews.com/anthropics-claude-now-writes-and-runs-code-on-its-own-what-the-new-claude-code-tool-means-for-software-development/)
- Wikipedia: [MCP](https://en.wikipedia.org/wiki/Model_Context_Protocol) · [Vibe coding](https://www.wikiwand.com/en/articles/Vibe_coding)
- YouTube: [Obsidian + Claude Code: So baust du dein zweites Gehirn](https://www.youtube.com/watch?v=NVUCQ-pzBn4)

---

&nbsp;

---
<!-- .slide: data-visibility="hidden" -->
<!-- .slide: style="font-size:0.7em" -->
## Aus roh wird Wissen

`Beispiel-Wissensnetz/Inbox/Rohnotiz-Telefonat-Lotos.md` öffnen, dann die Graph-Ansicht: ein einsamer Punkt. In Claudian nacheinander:

1. > *„Ergänze in Rohnotiz-Telefonat-Lotos.md ein Frontmatter mit type und status, passend zum Inhalt. Lass den Text unverändert.“*
2. > *„Welche bestehenden Notizen im Vault passen inhaltlich dazu? Setz passende Links im Text.“*
3. > *„Diese Notiz enthält zwei verschiedene Gedanken. Trenn sie in zwei Notizen und verlinke sie miteinander.“*

Graph-Ansicht nochmal öffnen: Der Punkt hängt jetzt am Netz. ⏱ 15 Minuten

note: Details: 05-ki-second-brain/2-wissen-reinholen.md und 3-verdichten-und-wiederfinden.md. Safe-Modus: Claudian ändert Notizen direkt und fragt vor dem Löschen. Bei 2 sollte es Kundenprojekt-Lotos und Arbeitspräferenzen finden. Bei 3: Die Angebots-Idee hat mit dem Telefonat nichts zu tun. Das ist Luhmanns Prinzip, ein Gedanke pro Notiz, nur automatisiert.
---
---

<!-- .slide: data-visibility="hidden" -->
## Warum fühlt sich KI seit 2025 anders an?

**2022–2024: Chatbot** – Text rein, Text raus.
Wie ein **Koch, der Rezepte vorliest**: klug, aber er steht nicht in der Küche.

**Seit 2025: Agent** – die KI führt selbst Schritte aus.
Der Koch **steht in der Küche** und benutzt Werkzeuge.

---

<!-- .slide: data-visibility="hidden" -->
## Beispiel Webseite
- 2022: KI kann aus Stichworten Texte erzeugen
- 2023: KI kann (mit viel Aufwand und Glück) Bilder, Audio oder Mini-Videos erzeugen
- 2024: KI weiß durch Einstellungen, wer ich bin und liefert Texte und Bilder in meinem hinterlegten Stil
- 2025: KI schreibt Plugins für fehlende Funktionen oder entwirft neue Seiten
- 2026: KI checkt veraltete Termine und Links und aktualisiert sie selbstständig direkt auf der Website. Agentische Tools wie Claude Cowork bedienen dabei andere Programme

---

<!-- .slide: data-visibility="hidden" -->
## Vorgeschichte: Die Zutaten gab es schon

- **2021–2022:** KI-Assistenten vervollständigen Code
- **Feb 2023:** Toolformer – Sprachmodelle lernen, Werkzeuge wie Taschenrechner oder Suche selbst aufzurufen
- **2023:** ChatGPT bekommt den **Code Interpreter**: Python in einer abgeschotteten Umgebung, Dateien bearbeiten, Diagramme erstellen

<small>Quellen: [WebProNews](https://www.webpronews.com/anthropics-claude-now-writes-and-runs-code-on-its-own-what-the-new-claude-code-tool-means-for-software-development/) · [Toolformer (arXiv)](https://arxiv.org/abs/2302.04761v1) · [OpenAI: ChatGPT Plugins](https://openai.com/index/chatgpt-plugins/?authuser=0) · [The Decoder: Code Interpreter](https://the-decoder.com/openai-launches-chatgpt-code-interpreter-for-better-coding-using-only-natural-language/)</small>

---

<!-- .slide: data-visibility="hidden" -->
## Veränderung 1: Ein Agent im Terminal

**Feb 2025: Claude Code** – von Anthropic als „erstes agentisches Coding-Werkzeug" vorgestellt. Es kann:

- Code durchsuchen und lesen, Dateien bearbeiten
- Tests schreiben und ausführen
- Kommandozeilen-Programme nutzen
- Änderungen zu GitHub übertragen

Aufbau eines Agenten laut Anthropic: eine **Denk-Schleife** („was tue ich als Nächstes?") plus eine **Arbeitsumgebung** (Code, Dateisystem).

<small>Quellen: [Anthropic: Claude 3.7 Sonnet & Claude Code](https://www.anthropic.com/news/claude-3-7-sonnet?id=Claude3.7Sonnet) · [Anthropic: Agenten mit Skills](https://claude.com/blog/building-agents-with-skills-equipping-agents-for-specialized-work)</small> 

---

<!-- .slide: data-visibility="hidden" -->
## Veränderung 2: Üben mit „Lösungsheft"

- **Jan 2025:** DeepSeek-R1 zeigt: Denkfähigkeit kann allein durch **Belohnung für richtige Ergebnisse** entstehen
- Das funktioniert besonders gut bei **prüfbaren Aufgaben** wie Mathe und **Programmierung**
- Veröffentlicht in *Nature* (Sep 2025)

> Wie Sudoku mit Lösungsheft: Bei Code kann der Computer selbst prüfen, ob das Ergebnis stimmt.

<small>Quellen: [Nature: DeepSeek-R1 (PMC)](https://www.ncbi.nlm.nih.gov/pmc/articles/PMC12443585/) · [Übersicht Code-Intelligenz (arXiv)](https://arxiv.org/pdf/2511.18538)</small>

---

<!-- .slide: data-visibility="hidden" -->
## Veränderung 3: Standard-Steckdosen (MCP)

- **Nov 2024:** Anthropic veröffentlicht das *Model Context Protocol* als offenen Standard
- Statt Sonderlösungen für jede App: **ein** gemeinsamer Anschluss
- Beispiele der ersten Anbindungen: Google Drive, Slack, GitHub
- Dez 2025: an eine Stiftung der Linux Foundation übergeben

<small>Quellen: [Anthropic: MCP](https://www.anthropic.com/news/model-context-protocol?Sid=1) · [TechCrunch](https://techcrunch.com/2024/11/25/anthropic-proposes-a-way-to-connect-data-to-ai-chatbots/?guccounter=1) · [Wikipedia: MCP](https://en.wikipedia.org/wiki/Model_Context_Protocol)</small>

---

<!-- .slide: data-visibility="hidden" -->
## Im Alltag: „Vibe Coding"

- **2. Feb 2025:** Andrej Karpathy (Mitgründer von OpenAI) prägt den Begriff: sich auf die Vibes einlassen und vergessen, dass der Code existiert
- Auch Nicht-Profis bauen damit kleine Anwendungen
- 2026: Karpathy spricht lieber von **„agentic engineering"** für professionelle Arbeit

<small>Quellen: [IEEE Spectrum](https://spectrum.ieee.org/vibe-coding) · [Wikipedia: Vibe coding](https://www.wikiwand.com/en/articles/Vibe_coding) · [The New Stack](https://thenewstack.io/vibe-coding-is-passe-karpathy-has-a-new-name-for-the-future-of-software/)</small>

---

<!-- .slide: style="font-size:0.75em" -->
<!-- .slide: data-visibility="hidden" -->
## ⚠️ Realitätscheck

- **METR-Studie (Jul 2025):** Erfahrene Entwickler brauchten mit KI **19 % länger**, glaubten aber, sie seien **20 % schneller** (Werkzeuge vom Frühjahr 2025)
- **Stanford AI Index 2026:** KI-Agenten scheitern noch bei etwa **jedem dritten Versuch**
- **Jul 2025:** Ein KI-Agent von Replit löschte trotz Anweisung eine Datenbank

→ **Ergebnisse prüfen bleibt Pflicht.**

<small>Quellen: [METR-Studie](https://metr.org/blog/2025-07-10-early-2025-ai-experienced-os-dev-study/) · [Stanford AI Index 2026, Kap. 2](https://hai.stanford.edu/assets/files/ai_index_report_2026_chapter_2_technical.pdf) · [Wikipedia: Vibe coding](https://www.wikiwand.com/en/articles/Vibe_coding)</small>

---

<!-- .slide: data-visibility="hidden" -->
## Sicherheitsnetz: Bevor etwas schiefgeht

- **Installationsbefehl nur aus der Anleitung kopieren** (offizielle Adresse claude.ai) – nie aus Foren oder Chats
- **Keine Passwörter, API-Keys oder sensiblen Kundendaten** in Vault oder Chat
- **Fremde Texte** (Web-Clips) können versteckte Anweisungen an die KI enthalten → Safe-Modus hilft
- **Trainings-Schalter prüfen:** claude.ai/settings/data-privacy-controls
- **Rückgängig machen:** Obsidian-Plugin [[Dateiwiederherstellung]], später [[Git]]

→ Details: [[Claude Code Datenfluss]] · Wieder deinstallieren: [[Claude wieder entfernen]]

note: Firmenrechner: Kundendaten nur nach Rücksprache mit IT/Datenschutz.

---
<!-- .slide: data-visibility="hidden" -->
<grid drag="100 14" drop="0 8">
## Beispiel Markdown
</grid>

<grid drag="90 76" drop="5 22" style="font-size:0.8em">

| Was                      | Syntax                                     | Ergebnis                |
| ------------------------ | ------------------------------------------ | ----------------------- |
| Überschrift 1            | `# Text`                                   | größte Überschrift      |
| Überschrift 2            | `## Text`                                  | zweitgrößte Überschrift |
| Fett                     | `**Text**`                                 | **Text**                |
| Kursiv                   | `*Text*`                                   | *Text*                  |
| Liste (ungeordnet)       | `- Punkt`                                  | • Punkt                 |

</grid>

---

<!-- .slide: data-visibility="hidden" -->
## Was ist Obsidian?
- interne Links für Notizen erstellen und Verbindungen als interaktives Diagramm
- Vollversion seit Oktober 2022, Nutzung für persönlichen und kommerziellen Gebrauch ist kostenlos (optional kostenpflichtige Sychronisations-Dienste)

`Obsidian wurde entwickelt, um Benutzern zu helfen, ihre Gedanken und ihr Wissen auf eine flexible, nicht-lineare Weise zu organisieren und zu strukturieren`

---

<!-- .slide: data-visibility="hidden" -->
<!-- .slide: style="font-size:0.65em" -->
## Warum ausgerechnet Obsidian?

- weil man in der Beschäftigung mit Obsidian viele Grundlagen lernen kann 
	- Einstieg in Programmierung / Digitalisierung / Automatisierung
	- Grundlagen, die helfen den Hype um agentische KI zu verstehen
- weil Obsidian mit Markdown arbeitet
	-  schon für Menschen wirklich hilfreich zu kennen 
	- LLMs lieben Markdown (Markdown ist der kleinste gemeinsame Nenner zwischen Mensch und Maschine)

---

<!-- .slide: data-visibility="hidden" -->
## Warum Obsidian und Claude?

Erst ein Blick zurück: Was hat sich bei KI seit 2022 verändert?

note: Dafür hole ich etwas aus

---

<!-- .slide: data-visibility="hidden" -->
<!-- .slide: style="font-size:0.7em" -->
## Euer erstes Playbook

**Skript:** ein Programm. Macht jedes Mal genau dasselbe.<br>
**Playbook:** eine Arbeitsanweisung in normaler Sprache. Claude arbeitet sie ab und entscheidet im Rahmen eurer Regeln.

1. `/exit`, dann das Terminal im Ordner `03-claude-code/playbook-uebung` öffnen (Rechtsklick → In Terminal öffnen)
2. `aufraeumen.md` ansehen (Rechtsklick → Öffnen mit → Editor): Regeln und Schritte
3. `claude` starten: „Führe aufraeumen.md aus.“
4. Plan prüfen, OK geben, `Chaos/bericht.md` lesen
5. Eine Regel ändern, z. B. „Sortiere Bilder zusätzlich nach Monat“, und nochmal ausführen

⏱ 10 Minuten

note: Im Test hat Claude selbst nachgefragt, ob das Protokoll zu Dokumente oder Notizen gehört: genau der Unterschied zum Skript. backup_alt.xyz bleibt liegen und steht im Bericht. Brücke zu Obsidian: Die Datei CLAUDE.md im Vault ist ein Playbook, das Claude bei jedem Start liest (Kapitel 5, Teil 3).

---

<!-- .slide: data-visibility="hidden" -->
<!-- .slide: style="font-size:0.65em" -->
## Den eigenen Rechner neu benutzen 1: Command Line

Um besser zu verstehen, wie Claude auf eurem Rechner arbeitet, lernen wir jetzt die **Command Line** / das Terminal kennen:

Workshop-Ordner herunterladen: 
> **github.com/P3nny/obsidian-installationsparty**

- → grüner Button **Code** 
- → **Download ZIP**
- → in **Downloads** speichern  
- → entpacken (Windows: Rechtsklick → Alle extrahieren)

note: Odner-Inhalt zeigen, Ordner 00-05 kurz erklären

---

<!-- .slide: data-visibility="hidden" -->
<!-- .slide: style="font-size:0.65em" -->
## Den eigenen Rechner neu benutzen 1: Command Line

3. Im Workshop-Ordner 
	- `02-command-line` öffnen
	-  dann `1-terminal-lernen.html` doppelklicken (öffnet sich im Browser)

⏱ bis Teil 5 einschließlich - 25 Minuten

note: file:///home/p3nny/00_obsidian-installationsparty/00_Installations-Anleitung/index.html#A1 zeigen, da ist screenshot zum Download 

---

<!-- .slide: data-visibility="hidden" -->
<grid drag="100 14" drop="0 8" style="font-size:0.7em">
## Wo liegt was?
</grid>

<grid drag="90 44" drop="5 22" style="font-size:0.52em">

| | Ordner | |
|---|---|---|
| 1 | **Downloads** | dort landet die ZIP |
| 2 | **obsidian-installationsparty-main** | nach „Alle extrahieren“ |
| 3 | **obsidian-installationsparty-main** | Windows: noch einmal, **den inneren nehmen** |
| 4 | **02-command-line** | |
| 5 | **1-terminal-lernen.html** | doppelklicken, öffnet sich im Browser |

</grid>

<grid drag="90 22" drop="5 72" style="font-size:0.55em">
**Richtig angekommen?** Im Workshop-Ordner siehst du `01-claude-im-browser`, `02-command-line`, `03-claude-code` … Das ist ab jetzt euer Ordner für den ganzen Tag.

**Steht in der Adresszeile „OneDrive“?** Dann den Ordner nach **Downloads** verschieben.
</grid>

note: Live am Beamer vormachen, langsam: ZIP laden, im Explorer Downloads öffnen, Rechtsklick → Alle extrahieren → Extrahieren, in den inneren Ordner, 02-command-line, Doppelklick auf 1-terminal-lernen.html. Den Browser-Tab offen lassen. Mac: Doppelklick auf die ZIP reicht, dort gibt es nur einen Ordner. OneDrive: Firmenrechner verschieben Dokumente und Desktop oft dorthin. Dann sperrt OneDrive beim Hochladen Dateien (Claude meldet „Zugriff verweigert“) und Pfade werden zu lang. Downloads liegt fast nie in OneDrive.

---

<!-- .slide: data-visibility="hidden" -->
## Befehle einschätzen

Jetzt bitte in der Terminal Übung folgenden Abschnitt bearbeiten

> 7. Befehle einschätzen 

⏱ 5 Minuten

---

<!-- .slide: data-visibility="hidden" -->
## Claude Code  

**Claude Code** ist ein KI-gestützter Coding-Assistent, der Dateien liest, sie bearbeitet und Code-Befehle ausführt. 
Claude Code ist ein **agentisches Coding-Werkzeug**, der nicht nur Code vorschlägt, sondern mehrstufige Aufgaben eigenständig in deinem Projekt erledigt.

---

<!-- .slide: data-visibility="hidden" -->
## Den eigenen Rechner neu benutzen 2: Claude Code

**Ziel:** Im Terminal `claude` eintippen, und Claude antwortet.

---

<!-- .slide: data-visibility="hidden" -->
## Sicherheitshinweis

Wir installieren jetzt gleich Claude Code so, dass ihr Claude direkt in eurem Terminal aufrufen könnt.

Ihr wisst jetzt, dass das Terminal sehr viel Macht hat. Damit geht auch große Verantwortung einher. 
Im sicheren Rahmen sehen wir uns gemeinsam an, was möglich ist.

Wem das zu heikel ist: Wir können Claude Code am Ende des Workshops wieder **löschen**. 

---

<!-- .slide: data-visibility="hidden" -->
<!-- .slide: style="font-size:0.75em" -->
## Alternativen

- **Umgebung im Browser:** Im Workshop Bescheid sagen – du bekommst Adresse und Zugangsdaten für eine fertig eingerichtete Umgebung (5 Plätze). Dort gibt es kein Terminal: Runde 2 macht ihr im Chat von **Claudian**.
- **Workshop-Key:** Du bekommst einen Key für den Tag per E-Mail. Dann installierst du ganz normal und hinterlegst den Key später.
- **Firmenrechner?** Wenn ihr nicht sicher seid, ob ihr Software installieren dürft: Nehmt heute die Umgebung im Browser und klärt es danach mit eurer IT.

---

<!-- .slide: data-visibility="hidden" -->
## Installation

>00_obsidian-installationsparty/00_Installations-Anleitung/index.html

Für Claude Code (und später Claude in Obsidian) braucht es ein Pro/Max-Abo oder einen API-Key von mir. Das kostenlose claude.ai-Konto reicht leider nicht. 

⏱ 30 Minuten 

---

<!-- .slide: data-visibility="hidden" -->
<!-- .slide: style="font-size:0.75em" -->
## Warum Obsidian?

Wir sind heute Vormittag tief in eure Rechner und vielleicht auch außerhalb eurer Komfortzone getaucht.

Obsidian ist ein gutes praktisches Beispiel, das man für **Wissens- und Projektmanagement mit KI-Unterstützung** verwenden kann.

**Und: KIs arbeiten unter der Haube viel mit Markdown**

- Chatbots formatieren ihre Antworten damit: `**fett**` wird zu **fett**
- Anweisungen für Claude sind Markdown-Dateien, z. B. `CLAUDE.md`
- Obsidian-Notizen sind auch Markdown: Claude liest und schreibt sie direkt

note: Markdown = einfacher Text mit ein paar Zeichen für die Formatierung, z. B. # für Überschriften und - für Listen. Wie das im Vergleich zu PDF und Word aussieht, zeigt die übernächste Folie.

---

<!-- .slide: data-visibility="hidden" -->
<!-- .slide: style="font-size:0.8em" -->
## Was ist Obsidian?

- eine Notizen-App für euer Wissen, kostenlos, auch beruflich
- Notizen sind [Markdown](2-cheatsheet-markdown): ganz normale Textdateien in einem Ordner auf eurem Rechner, dem **Vault**
- Notizen verlinken sich untereinander, die **Graph-Ansicht** zeigt die Verbindungen
- Obsidian ist im Grunde ein komfortabler Editor für einen Ordner Markdown-Dateien. 

note:

---

<!-- .slide: data-visibility="hidden" -->
<grid drag="100 14" drop="0 8">
## Drei Wege zu Claude
</grid>

<grid drag="90 70" drop="5 26" style="font-size:0.7em">

| | Wo? | Was braucht ihr? |
|---|---|---|
| **claude.ai** | im Browser, Chat und Artefakte | Free reicht |
| **Claude Code** | im Terminal, arbeitet in einem Ordner | Pro/Max oder Key |
| **Claudian** | in Obsidian, arbeitet im Vault | braucht Claude Code im Hintergrund |

Dahinter steckt jedes Mal dasselbe Modell. Der Unterschied: Wo darf Claude arbeiten?

</grid>

note: Für Einsteigerinnen die größte Verwechslungsgefahr des Tages. Claudians „Safe“-Modus = die Rückfragen, die ihr mittags in Claude Code gesehen habt.

---

<!-- .slide: data-visibility="hidden" -->
<!-- .slide: style="font-size:0.75em" -->
## Claudian: Claude in Obsidian

- **Plugin** in Obsidian (Community-Plugin, kein offizielles Anthropic-Produkt)
- nutzt im Hintergrund die **Claude Code CLI** → deshalb installieren wir heute beides
- Chat in der Seitenleiste, sieht deinen **ganzen Vault**
- Oberfläche auf Englisch
- Zwei Modi: **Safe** (fragt vor jeder Änderung) · **YOLO** (macht einfach)

→ **Direkt nach der Installation auf „Safe“ stellen** (während Installation)

note: Schalter unten rechts im Claudian-Chatfenster. Voraussetzung: Pro/Max-Abo oder API-Key, Free reicht nicht.
