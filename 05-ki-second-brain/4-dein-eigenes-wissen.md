# Dein eigenes Wissen

## Worum geht's

Bisher lief alles an vorgegebenem Material — praktisch, weil alle mit demselben starten, aber auch unverbindlich. Ein Second Brain überzeugt erst, wenn das eigene Wissen drinsteht. Deshalb jetzt derselbe Kreislauf, einmal komplett, mit deinem Thema.

Nimm etwas, das du wirklich mit dir herumträgst: ein Projekt, ein Hobby, ein Fachgebiet, deine Arbeitsvorlieben. Faustregel für die Auswahl: **etwas, das du in drei Monaten tatsächlich mal fragen würdest.**

## Übung 1: Claude lernt dich kennen

Ohne Wissen über dich schreibt Claude allgemein. Gib ihm eine Notiz über dich, und es schreibt in deinem Ton. Drei Prompts in Claudian, nacheinander:

1. „Stell mir drei kurze Fragen zu mir und meiner Arbeit. Leg aus meinen Antworten die Notiz Über_mich.md an.“
2. „Schreib mir mit Hilfe von Über_mich.md eine kurze Einladung an Kolleginnen zu einem Lebkuchen-Nachmittag.“
3. Stört dich etwas an der Einladung? Sag es und lass es festhalten, z. B.: „Ich mag keine Ausrufezeichen. Merk dir das in Über_mich.md.“ Öffne danach `Über_mich.md` und stell Prompt 2 noch einmal.

**Worauf du achten kannst:** Die Regel steht jetzt in der Datei, eingetragen von Claude, nicht von dir. Beim zweiten Mal hält es sich daran. Das ist der Motor eines Second Brains: Du sagst „merk dir das“, und der Vault wächst.[^1]

Genauso arbeitet `CLAUDE.md` im Hauptordner: Claude liest sie bei jedem Start, ohne dass du sie erwähnst (mehr in [[3-verdichten-und-wiederfinden#Bonus: Die Konventionen nicht bei jeder Frage neu erklären|Teil 3, Bonus]]).

*Schreib nur hinein, was du teilen willst. Was Claude liest, wird zur Verarbeitung übertragen: [[Claude Code Datenfluss]].*

## Übung 2: einmal durch den Kreislauf

1. **Roh reinwerfen.** Schreib 3–5 Sätze zu deinem Thema — ausdrücklich unstrukturiert, so wie es dir in den Sinn kommt. Kein Frontmatter, keine Links, nicht schön machen. Wenn du den Web Clipper installiert hast: clipp zusätzlich eine Seite dazu.
2. **Verdichten lassen.** Lass Claudian Frontmatter vergeben und passende Verlinkungen vorschlagen. Wenn zwei Gedanken drinstecken: trennen lassen.
3. **Fragen.** Stell eine Frage, die **nur** mit deiner Notiz beantwortbar ist — nichts, was auch im Internet stünde.
4. **Bewerten.** Trifft die Antwort zu? Hat die KI etwas übersehen, oder eine Verbindung behauptet, die so nicht stimmt?
5. **Zurücklegen.** Falls die Antwort brauchbar war: als neue Notiz ablegen und verlinken lassen.

## Reflexion — in der Breakout-Gruppe besprechen

- War die Antwort wirklich hilfreich, oder eher oberflächlich?
- An welcher Stelle hat die KI dein Thema *nicht* verstanden — und woran lag das?
- Was fehlt dir noch, damit sich das im Alltag lohnt: mehr Notizen, mehr Übung, eine feste Gewohnheit?
- Ehrliche Frage zum Schluss: Bei welchen Notizen willst du gar nicht, dass eine KI mitliest?

*Der letzte Punkt ist kein Einwand gegen das Setup, sondern ein Argument dafür: Dein Vault liegt lokal auf deiner Platte. Du entscheidest pro Ordner, was du der KI zeigst — anders als bei einem Dienst, bei dem alles hochgeladen wird. „Lokal" heißt aber nicht „verlässt nie den Rechner": Was Claude tatsächlich liest, wird zur Verarbeitung übertragen. Details dazu, und was das für Trainingsdaten bedeutet: [[Claude Code Datenfluss]].*

## Ausblick: Wenn dein Vault wächst

Fang klein an, fünf Notizen reichen. Struktur entsteht unterwegs. Bewährt hat sich zum Beispiel:

| Ordner | Was hineinkommt |
|---|---|
| Kontext | über dich: Arbeit, Schreibstil, Vorlieben |
| Inbox | alles Rohe, unsortiert; Claude sortiert später ein |
| Projekte | was ein Ende hat |
| Bereiche | was dauerhaft läuft |
| Ressourcen | Wissen ohne Ablaufdatum: Anleitungen, Recherchen, Clips |
| Archiv | fertige Projekte |
| Tagesnotizen | am Ende einer Sitzung: „Fass zusammen, was wir heute geschafft haben, als Tagesnotiz.“ |

Zum Ausdrucken: [Der Inbox-Workflow](cheat-sheet-inbox-a4.pdf) und [Obsidian und Claudian zu Hause](../04-obsidian/cheat-sheet-obsidian-a4.pdf).

Schreib die Ordner und ihren Zweck in deine `CLAUDE.md`. Dann weiß Claude, wo was liegt, ohne jedes Mal alles durchsuchen zu müssen. Und legt Claude etwas falsch ab: „Merk dir in CLAUDE.md, dass …“

## Und wenn du nur eine Sache mitnimmst

Notizen zu machen war nie das Problem. Das Problem war immer, sie wiederzufinden und zu verknüpfen — und genau diese Arbeit kannst du ab heute abgeben.

---

**Weiter geht's in Teil [[5-okf-format]]:** Du hast jetzt mehrfach `type` und `status` vergeben. Dafür gibt es eine ausformulierte Konvention — das OKF. Reine Vertiefung, kein Muss.

[^1]: Idee nach dem YouTube-Video [„Obsidian + Claude Code: So baust du dein zweites Gehirn“](https://www.youtube.com/watch?v=NVUCQ-pzBn4), sinngemäß zusammengefasst.
