---
theme: night
transition: slide
slideNumber: true
controls: true
progress: true
---

# Schön, dass ihr dabei seid

![[notizen/bilder/me_twinkle.gif|600]]

---
## Was machen wir heute?

- 10:00 Uhr: Ankommen, kurzes Kennenlernen
- 10:15 Uhr: Input Penny zu Obsidian und Claude
- ca 11:00 Uhr: Start in Gruppen
- Zeit bis 13:00 Uhr 

---

Der Workshop ist kostenlos. 

Wer trotzdem etwas da lassen möchte: 
https://www.paypal.com/paypalme/moneyp3nny

---

## Wie arbeiten wir?

- Wertschätzend
- Fragen stellen, miteinander austauschen
- Voraussetzungslos: Es ist ok, kein Grundwissen zu haben

![[notizen/bilder/keine_panik.png|400]]

---

## Kennenlernen

- Wie heißt Du?
- grober Arbeitsbereich
- wie arbeitest Du bisher mit KI?

---

## Was ist Obsidian?

- eine Wissensdatenbank für persönliches Wissensmanagement
- Notizen als [Markdown](2-cheatsheet-markdown)

`Markdown ist  eine maschinenlesbare Sprache für die Gliederung und Formatierung von Texten und anderen Daten`

---

## Beispiel Markdown

| Was                      | Syntax                                     | Ergebnis                |
| ------------------------ | ------------------------------------------ | ----------------------- |
| Überschrift 1            | `# Text`                                   | größte Überschrift      |
| Überschrift 2            | `## Text`                                  | zweitgrößte Überschrift |
| Fett                     | `**Text**`                                 | **Text**                |
| Kursiv                   | `*Text*`                                   | *Text*                  |
| Liste (ungeordnet)       | `- Punkt`                                  | • Punkt                 |

---

## Was ist Obsidian?
- interne Links für Notizen erstellen und Verbindungen als interaktives Diagramm
- Vollversion seit Oktober 2022, Nutzung für persönlichen und kommerziellen Gebrauch ist kostenlos (optional kostenpflichtige Sychronisations-Dienste)

`Obsidian wurde entwickelt, um Benutzern zu helfen, ihre Gedanken und ihr Wissen auf eine flexible, nicht-lineare Weise zu organisieren und zu strukturieren`

---
## Warum ausgerechnet Obsidian?

- weil man in der Beschäftigung mit Obsidian viele Grundlagen lernen kann 
	- Einstieg in Programmierung / Digitalisierung / Automatisierung
	- Grundlagen, die helfen den Hype um agentische KI zu verstehen
- weil Obsidian mit Markdown arbeitet
	-  schon für Menschen wirklich hilfreich zu kennen 
	- LLMs lieben Markdown (Markdown ist der kleinste gemeinsame Nenner zwischen Mensch und Maschine)

---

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

note: PDF beschreibt nur Positionen und Schriftgrößen. Dass „Einkaufsliste“ eine Überschrift ist, muss die KI aus der Schriftgröße 18 erraten. Meist ist der Teil zusätzlich komprimiert, dann ist es reiner Zeichensalat. Eine .docx-Datei ist ein ZIP-Archiv; der Text steckt in word/document.xml, umgeben von Formatierungs-Tags (vereinfacht dargestellt). Markdown: die Datei *ist* der Text. Weniger Ballast heißt weniger Tokens und weniger Fehler. Ausführlicher Vergleich: Kapitel 4, Teil 1.

---

## Warum Obsidian und Claude?

Erst ein Blick zurück: Was hat sich bei KI seit 2022 verändert?

note: Dafür hole ich etwas aus

---

## Beispiel Webseite
- 2022: KI kann aus Stichworten Texte erzeugen
- 2023: KI kann (mit viel Aufwand und Glück) Bilder, Audio oder Mini-Videos erzeugen
- 2024: KI weiß durch Einstellungen, wer ich bin und liefert Texte und Bilder in meinem hinterlegten Stil
- 2025: KI schreibt Plugins für fehlende Funktionen oder entwirft neue Seiten
- 2026: KI checkt veraltete Termine und Links und aktualisiert sie selbstständig direkt auf der Website. Agentische Tools wie Claude Cowork bedienen dabei andere Programme

---

## Warum fühlt sich KI seit 2025 anders an?

**2022–2024: Chatbot** – Text rein, Text raus.
Wie ein **Koch, der Rezepte vorliest**: klug, aber er steht nicht in der Küche.

**Seit 2025: Agent** – die KI führt selbst Schritte aus.
Der Koch **steht in der Küche** und benutzt Werkzeuge.

---

## Vorgeschichte: Die Zutaten gab es schon

- **2021–2022:** KI-Assistenten vervollständigen Code
- **Feb 2023:** Toolformer – Sprachmodelle lernen, Werkzeuge wie Taschenrechner oder Suche selbst aufzurufen
- **2023:** ChatGPT bekommt den **Code Interpreter**: Python in einer abgeschotteten Umgebung, Dateien bearbeiten, Diagramme erstellen

<small>Quellen: [WebProNews](https://www.webpronews.com/anthropics-claude-now-writes-and-runs-code-on-its-own-what-the-new-claude-code-tool-means-for-software-development/) · [Toolformer (arXiv)](https://arxiv.org/abs/2302.04761v1) · [OpenAI: ChatGPT Plugins](https://openai.com/index/chatgpt-plugins/?authuser=0) · [The Decoder: Code Interpreter](https://the-decoder.com/openai-launches-chatgpt-code-interpreter-for-better-coding-using-only-natural-language/)</small>

---

## Veränderung 1: Ein Agent im Terminal

**Feb 2025: Claude Code** – von Anthropic als „erstes agentisches Coding-Werkzeug" vorgestellt. Es kann:

- Code durchsuchen und lesen, Dateien bearbeiten
- Tests schreiben und ausführen
- Kommandozeilen-Programme nutzen
- Änderungen zu GitHub übertragen

Aufbau eines Agenten laut Anthropic: eine **Denk-Schleife** („was tue ich als Nächstes?") plus eine **Arbeitsumgebung** (Code, Dateisystem).

<small>Quellen: [Anthropic: Claude 3.7 Sonnet & Claude Code](https://www.anthropic.com/news/claude-3-7-sonnet?id=Claude3.7Sonnet) · [Anthropic: Agenten mit Skills](https://claude.com/blog/building-agents-with-skills-equipping-agents-for-specialized-work)</small> 

---
## Besondere Empfehlung 
Claude Code lief zunächst in der Kommandozeile, also der Textkonsole, die Entwickler benutzen. Wir installieren heute Claude in deinem Terminal.

Im Bonus-Kapitel zu "Command Line" lernst Du, wie dieses schwarze Hacker-Fenster funktioniert.

Das hilft zu verstehen, wie Claude damit arbeitet. Da lernst du auch, wie man das Mariechen zum Tanzen bringt:

![[marie_9.png|200]]

---

## Code als Universalwerkzeug

KI muss nicht jede Anwendung einzeln beherrschen. Sie schreibt sich das passende Programm.

Beispiel: Claude erstellt **Excel-, PowerPoint-, Word- und PDF-Dateien**. Dafür führt es Code in einer geschützten Umgebung aus (Code-Execution-Tool).

<small>Quellen: [Anthropic: Agent Skills](https://claude.com/blog/skills?id=AgentSkills) · [Claude Docs: Skills-Guide](https://platform.claude.com/docs/en/api/skills-guide)</small>

---

## Veränderung 2: Üben mit „Lösungsheft"

- **Jan 2025:** DeepSeek-R1 zeigt: Denkfähigkeit kann allein durch **Belohnung für richtige Ergebnisse** entstehen
- Das funktioniert besonders gut bei **prüfbaren Aufgaben** wie Mathe und **Programmierung**
- Veröffentlicht in *Nature* (Sep 2025)

> Wie Sudoku mit Lösungsheft: Bei Code kann der Computer selbst prüfen, ob das Ergebnis stimmt.

<small>Quellen: [Nature: DeepSeek-R1 (PMC)](https://www.ncbi.nlm.nih.gov/pmc/articles/PMC12443585/) · [Übersicht Code-Intelligenz (arXiv)](https://arxiv.org/pdf/2511.18538)</small>

---

## Veränderung 3: Standard-Steckdosen (MCP)

- **Nov 2024:** Anthropic veröffentlicht das *Model Context Protocol* als offenen Standard
- Statt Sonderlösungen für jede App: **ein** gemeinsamer Anschluss
- Beispiele der ersten Anbindungen: Google Drive, Slack, GitHub
- Dez 2025: an eine Stiftung der Linux Foundation übergeben

<small>Quellen: [Anthropic: MCP](https://www.anthropic.com/news/model-context-protocol?Sid=1) · [TechCrunch](https://techcrunch.com/2024/11/25/anthropic-proposes-a-way-to-connect-data-to-ai-chatbots/?guccounter=1) · [Wikipedia: MCP](https://en.wikipedia.org/wiki/Model_Context_Protocol)</small>

---

## Im Alltag: „Vibe Coding"

- **2. Feb 2025:** Andrej Karpathy (Mitgründer von OpenAI) prägt den Begriff: sich auf die Vibes einlassen und vergessen, dass der Code existiert
- Auch Nicht-Profis bauen damit kleine Anwendungen
- 2026: Karpathy spricht lieber von **„agentic engineering"** für professionelle Arbeit

<small>Quellen: [IEEE Spectrum](https://spectrum.ieee.org/vibe-coding) · [Wikipedia: Vibe coding](https://www.wikiwand.com/en/articles/Vibe_coding) · [The New Stack](https://thenewstack.io/vibe-coding-is-passe-karpathy-has-a-new-name-for-the-future-of-software/)</small>

---

## Kleine Übung: Vibe Coding 
Im Browser: https://claude.ai/new 

Beispiel-Prompt: Ich möchte eine HTML, CSS, JavaScript Seite, auf der ich Zutaten eingebe und mir ein weihnachtliches Kochrezept vorgeschlagen wird

note: Auf den Pfeil draufklicken und sehen, wie Claude arbeitet 

---

## ⚠️ Realitätscheck

- **METR-Studie (Jul 2025):** Erfahrene Entwickler brauchten mit KI **19 % länger**, glaubten aber, sie seien **20 % schneller** (Werkzeuge vom Frühjahr 2025)
- **Stanford AI Index 2026:** KI-Agenten scheitern noch bei etwa **jedem dritten Versuch**
- **Jul 2025:** Ein KI-Agent von Replit löschte trotz Anweisung eine Datenbank

→ **Ergebnisse prüfen bleibt Pflicht.**

<small>Quellen: [METR-Studie](https://metr.org/blog/2025-07-10-early-2025-ai-experienced-os-dev-study/) · [Stanford AI Index 2026, Kap. 2](https://hai.stanford.edu/assets/files/ai_index_report_2026_chapter_2_technical.pdf) · [Wikipedia: Vibe coding](https://www.wikiwand.com/en/articles/Vibe_coding)</small>

---

## Warum Obsidian + Claude?

Ein Agent braucht eine **Arbeitsumgebung**. Ein Vault ist genau das:

<split left="3" right="1" gap="2">

- **ein normaler Ordner** mit Textdateien → Claude Code kann ihn lesen und bearbeiten, ohne Schnittstelle
- **Markdown** → Mensch und KI lesen dieselbe Datei, ohne Umwandlung
- **Links, Frontmatter, Ordner** → Struktur, an der sich die KI orientiert
- **lokal und offen** → kein Anbieter-Lock-in, Claude ist austauschbar, die Notizen bleiben

![[notizen/bilder/vault.png|220]]

</split>

note: Rückgriff auf die Folie „Veränderung 1“: Denk-Schleife + Arbeitsumgebung. Obsidian liefert die Arbeitsumgebung, Claude die Denk-Schleife.

---

## Was das praktisch bringt

**Der Engpass ist nicht das Lesen, sondern die Fleißarbeit danach** (Tom Liu)

| Schritt (Karpathy) | Wer macht's? |
|---|---|
| Material sammeln (Web Clipper) | du |
| Zusammenfassen, verlinken, einsortieren | Claude |
| Fragen ans eigene Wissen | du fragst, Claude sucht im Vault |
| Antwort als neue Notiz ablegen | Claude, du prüfst |

Heute im Vault: *„Wann mache ich mit Frau Sarnowski den Kickoff?“* – die Antwort steht in **keiner** Notiz allein.

<small>Quellen: Beiträge von Andrej Karpathy und Tom Liu, im Vault unter `Clippings/`</small>

note: Lotos-Beispiel = Kapitel 4, Teil 1, Übung 1. Ohne Vault: generische Antwort. Mit Vault: konkreter Termin + Begründung.

---

## Claudian: Claude in Obsidian

- **Plugin** in Obsidian (Community-Plugin, kein offizielles Anthropic-Produkt)
- nutzt im Hintergrund die **Claude Code CLI** → deshalb installieren wir heute beides
- Chat in der Seitenleiste, sieht deinen **ganzen Vault**
- Oberfläche auf Englisch
- Zwei Modi: **Safe** (fragt vor jeder Änderung) · **YOLO** (macht einfach)

→ **Direkt nach der Installation auf „Safe“ stellen** (Installation Teil B, Schritt B7)

note: Schalter unten rechts im Claudian-Chatfenster. Voraussetzung: Pro/Max-Abo oder API-Key, Free reicht nicht.

---

## Sicherheitsnetz: Was Claude Code darf

Claude Code läuft **auf deinem Rechner, mit deinen Rechten**. Es kann Dateien lesen, ändern, löschen und Befehle ausführen.

Darum gilt:

- **Nur im Vault-Ordner starten** – nie im ganzen Benutzerordner. Die Frage „Trust this folder?“ nur dort mit Ja beantworten
- **Rückfragen lesen**, nicht wegklicken. Im Zweifel **Nein**
- **„Don't ask again“ vermeiden**, solange du nicht weißt, was der Befehl tut
- **Esc** bricht eine laufende Aktion ab

→ Häufige Sorgen (Hacker, Löschen, USA): [[Claude Code Sicherheit]]

note: Bezug Realitätscheck: Replit-Agent hat trotz Anweisung eine Datenbank gelöscht. Rückfragen sind die Bremse.

---

## Sicherheitsnetz: Bevor etwas schiefgeht

- **Installationsbefehl nur aus der Anleitung kopieren** (offizielle Adresse claude.ai) – nie aus Foren oder Chats
- **Keine Passwörter, API-Keys oder sensiblen Kundendaten** in Vault oder Chat
- **Fremde Texte** (Web-Clips) können versteckte Anweisungen an die KI enthalten → Safe-Modus hilft
- **Trainings-Schalter prüfen:** claude.ai/settings/data-privacy-controls
- **Rückgängig machen:** Obsidian-Plugin [[Dateiwiederherstellung]], später [[Git]]

→ Details: [[Claude Code Datenfluss]] · Wieder deinstallieren: [[Claude wieder entfernen]]

note: Firmenrechner: Kundendaten nur nach Rücksprache mit IT/Datenschutz.

---

## Heute

**Ziel:** Du stellst Claude eine Frage an deinen Vault – und prüfst die Antwort.

<split even gap="3">

<div>

**Weg 1: Auf deinem Rechner**

Anleitung: **[obsidian-installationsparty.netlify.app](https://obsidian-installationsparty.netlify.app)**

1. Installation Teil A: Obsidian + Vault
2. Installation Teil B: Claude Code + Claudian (gleich auf **Safe**)
3. Kapitel 4, Teil 1: Übung 1 und 3

</div>

<div>

**Weg 2: Obsidian im Browser**

Kein Abo, Firmenrechner oder die Installation klemmt?

1. Sag Bescheid – du bekommst Adresse und Zugangsdaten
2. Direkt mit Kapitel 4, Teil 1 loslegen

*Nur 2 Plätze*

</div>

</split>

Wartezeit bei der Installation? Kapitel 1 nebenbei. Alles andere: zu Hause oder im Nachfolgetermin.

note: Überleitung in den praktischen Teil. Weg 2 = Server-Instanzen u1/u2. Adressen und Befehl für die Zugangsdaten: ~/workshop-morgen-erinnerung.md. Zugangsdaten nur per privatem Chat. Jede Adresse nur eine Person.

---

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
