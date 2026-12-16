// Installations-Kurs: Profil abfragen, dann nur passende Schritte zeigen.
// Inhalte stehen ausschließlich hier (00-installation.md verlinkt nur noch).

const REPO = "https://github.com/P3nny/obsidian-installationsparty";
const IMG = "../Beispiel-Wissensnetz/bilder/";
const note = (name) => `<a href="${REPO}/blob/main/Beispiel-Wissensnetz/Ressourcen/${encodeURIComponent(name)}.md" target="_blank" rel="noopener">${name}</a>`;
const KEY = "installationsparty-kurs";

// ---------- Profil ----------
const LABELS = {
  os: { win: "Windows", mac: "macOS", linux: "Linux" },
  admin: { ja: "Ja", nein: "Nein", unklar: "Weiß ich nicht" },
  ki: { abo: "Claude Pro/Max", api: "Eigener API-Key", anders: "Andere KI (z. B. Langdock)", keiner: "Keinen" },
  shell: { ps: "PowerShell", cmd: "cmd" },
};

let state = { profile: {}, done: {}, current: null };
try { Object.assign(state, JSON.parse(localStorage.getItem(KEY)) || {}); } catch (e) {}
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) {} };

// URL-Vorbelegung, z. B. ?os=win&shell=cmd#B5
const params = new URLSearchParams(location.search);
for (const k of Object.keys(LABELS)) {
  const v = params.get(k);
  if (v && LABELS[k][v]) state.profile[k] = v;
}

const p = () => state.profile;
const win = () => p().os === "win";
const noAdmin = () => p().admin && p().admin !== "ja";
const hasAccess = () => p().ki === "abo" || p().ki === "api";

// ---------- Bausteine ----------
const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const code = (cmd) => `<div class="code"><pre><code>${esc(cmd)}</code></pre><button class="copy" type="button">Kopieren</button></div>`;
const hint = (title, body, pink) => `<div class="hint${pink ? " pink" : ""}"><p class="hint-title">${title}</p>${body}</div>`;
const adminHint = (body) => (noAdmin() ? hint("Firmenrechner / keine Adminrechte", body, true) : "");
const fold = (summary, body) => `<details><summary>${summary}</summary><div>${body}</div></details>`;
const goto = (id, label) => `<button class="btn" type="button" data-goto="${id}">${label}</button>`;

const CMD = {
  install: {
    unix: "curl -fsSL https://claude.ai/install.sh | bash",
    ps: "irm https://claude.ai/install.ps1 | iex",
    cmd: "curl -fsSL https://claude.ai/install.cmd -o install.cmd && install.cmd && del install.cmd",
  },
  fullpath: {
    unix: "~/.local/bin/claude --version",
    ps: String.raw`& "$env:USERPROFILE\.local\bin\claude.exe" --version`,
    cmd: String.raw`"%USERPROFILE%\.local\bin\claude.exe" --version`,
  },
  winPath: String.raw`%USERPROFILE%\.local\bin`,
  unixPath: [
    `echo 'export PATH="$HOME/.local/bin:$PATH"' >> ~/.zshrc`,
    `echo 'export PATH="$HOME/.local/bin:$PATH"' >> ~/.bash_profile`,
    `echo 'export PATH="$HOME/.local/bin:$PATH"' >> ~/.bashrc`,
  ].join("\n"),
  version: "claude --version",
};
const variant = () => (win() ? p().shell || "ps" : "unix");
const shellName = () => (win() ? LABELS.shell[variant()] : "Terminal");

// ---------- Schritte ----------
// part: Gruppe in der Seitenleiste · show: Bedingung · body: HTML · pick: Profil-Frage
const STEPS = [
  { id: "V1", part: "Vormittag", title: "Claude im Browser", body: () => `
    <p>Konto auf <a href="https://claude.ai/new" target="_blank" rel="noopener">claude.ai</a> anlegen. Der kostenlose Tarif reicht für den Vormittag.</p>
    <p>Übungen: eine Steckbrief-Webseite und eine Excel-Tabelle bauen lassen. Anleitung: <a href="${REPO}/blob/main/01-claude-im-browser/1-claude-im-browser.md" target="_blank" rel="noopener">Kapitel 1</a>.</p>
    ${hint("Im Workshop dabei?", "<p>Dann hast du das heute Vormittag gemacht. Klick dich mit <b>Erledigt – weiter</b> durch bis zu den Fragen zu deinem Rechner.</p>")}` },
  { id: "A1", part: "Vormittag", title: "Workshop-Ordner herunterladen", body: () => `
    <ol>
      <li>Öffne <a href="${REPO}" target="_blank" rel="noopener">das Workshop-Repo auf GitHub</a>.</li>
      <li>Klicke auf den grünen Button <b>Code</b> → <b>Download ZIP</b>.</li>
      <li>Entpacke die ZIP-Datei an einen Ort, an dem du damit arbeiten möchtest (z. B. <i>Dokumente</i>).</li>
      <li>Merk dir den Ordner, in dem <code>01-claude-im-browser</code> liegt. Das ist ab jetzt dein <b>Workshop-Ordner</b>.</li>
    </ol>
    <img src="${IMG}github_code_zip.png" alt="GitHub: grüner Code-Button, darunter Download ZIP">
    ${win() ? hint("Wichtig unter Windows", "<p>Rechtsklick auf die ZIP → <b>Alle extrahieren</b>. Nicht direkt aus der ZIP heraus arbeiten. Windows legt oft einen Ordner im gleichnamigen Ordner an: Nimm den inneren.</p>") : ""}
    <p><small>Wer Git kennt, darf auch <code>git clone</code> nehmen.</small></p>` },
  { id: "V2", part: "Vormittag", title: "Das Terminal kennenlernen", body: () => `
    <p>Claude arbeitet auf deinem Rechner im Terminal. Darum schaust du dort erst selbst hinein, in einem sicheren Übungsordner.</p>
    <p>Öffne <a href="../02-command-line/1-terminal-lernen.html" target="_blank" rel="noopener">Terminal lernen</a> und mach die Abschnitte 1–3: System wählen, Terminal öffnen, Spielplatz.</p>` },
  { id: "V3", part: "Vormittag", title: "Skript-Übung Runde 1", body: () => `
    <p>Aus 12 Foto-Ordnern sollen ZIP-Dateien werden. Claude schreibt im Browser das Skript, du startest es im Terminal.</p>
    <p>Aufgabe: <a href="${REPO}/blob/main/02-command-line/skript-uebung/Aufgabe.md" target="_blank" rel="noopener">skript-uebung/Aufgabe.md</a>, Runde 1. Zähl mit, wie oft du zwischen Browser und Terminal wechselst.</p>` },
  { id: "P1", part: "Profil", title: "Welches Betriebssystem hast du?", pick: "os",
    intro: "Danach zeigt dir der Kurs nur die Befehle, die auf deinem Rechner funktionieren." },
  { id: "P2", part: "Profil", title: "Hast du Adminrechte auf diesem Rechner?", pick: "admin",
    intro: "Kein Problem, wenn nicht – alles hier geht auch ohne. Du bekommst dann an den kniffligen Stellen Zusatzhinweise.",
    sub: { nein: "z. B. Firmenrechner mit eingeschränkten Rechten" } },
  { id: "P3", part: "Profil", title: "Welchen KI-Zugang hast du?", pick: "ki",
    intro: "Für Claude in Obsidian brauchst du ein Claude-Pro/Max-Abo oder einen API-Key. Der kostenlose Tarif reicht nicht.",
    sub: { abo: "Abo auf claude.ai", api: "von console.anthropic.com", anders: "Langdock, ChatGPT, Firmen-KI …", keiner: "oder nur den kostenlosen Tarif" } },

  { id: "B0", part: "Claude Code", title: "Ohne Claude-Zugang mitmachen", show: () => !hasAccess(), body: () => `
    <p>Für Claude Code (und später Claude in Obsidian) braucht es ein Pro/Max-Abo oder einen API-Key. Das kostenlose claude.ai-Konto reicht nicht. Ohne geht es trotzdem:</p>
    <ul>
      <li><b>Obsidian im Browser:</b> Im Workshop Bescheid sagen – du bekommst Adresse und Zugangsdaten für eine fertig eingerichtete Umgebung (wenige Plätze).</li>
      <li><b>Workshop-Key:</b> Du bekommst einen Key für den Tag per E-Mail. Dann installierst du jetzt ganz normal weiter und hinterlegst ihn in Schritt B6.</li>
    </ul>
    ${p().ki === "anders" ? "<p>Langdock, ChatGPT &amp; Co. lassen sich mit Claudian nicht verbinden.</p>" : ""}
    <p>Installieren kannst du auch ohne Zugang – nur die Anmeldung (B6) bleibt dann offen.</p>` },
  { id: "B4", part: "Claude Code", title: () => (win() ? "Terminal finden" : "Terminal öffnen"), body: () => win() ? `
    <ol>
      <li>Windows-Taste drücken, <b>Terminal</b> eintippen. Gefunden? → öffnen.</li>
      <li>Sonst: <b>PowerShell</b> eintippen und öffnen.</li>
      <li>Sonst: Windows-Taste + R, <code>cmd</code> eintippen, Enter.</li>
    </ol>
    <h3>Was steht am Zeilenanfang?</h3>
    <div class="shells">
      <button class="choice" type="button" data-set="shell" data-val="ps" aria-pressed="${p().shell === "ps"}"><b>PowerShell</b><pre>PS C:\\Users\\Anna&gt;</pre></button>
      <button class="choice" type="button" data-set="shell" data-val="cmd" aria-pressed="${p().shell === "cmd"}"><b>cmd</b><pre>C:\\Users\\Anna&gt;</pre></button>
    </div>
    <p><small>Mit <code>PS</code> vorne = PowerShell, ohne = cmd. Davon hängt ab, welchen Befehl du gleich kopierst.</small></p>
    ${hint("Tipp: Fenster nebeneinander", `<p>${win() ? "Diese Anleitung anklicken, dann <b>Windows-Taste + Pfeil links</b>. Das Terminal anklicken, <b>Windows-Taste + Pfeil rechts</b>." : p().os === "mac" ? "Maus auf den <b>grünen Punkt</b> oben links im Browserfenster → <b>Fenster links anordnen</b>. Das Terminal kommt nach rechts." : "Diese Anleitung anklicken, dann <b>Super-Taste + Pfeil links</b>, das Terminal mit <b>Super-Taste + Pfeil rechts</b>."} Links lesen, rechts tippen.</p>`)}
    ${adminHint("<p>Blockt die IT jedes Terminal? Dann gibt es den Notausgang <a href=\"https://claude.com/download\" target=\"_blank\" rel=\"noopener\">Claude Desktop App</a> (nur mit Pro/Max, läuft außerhalb von Obsidian) – oder Obsidian im Browser. Sag im Workshop Bescheid.</p>")}`
    : `<p>${p().os === "mac" ? "<b>Cmd + Leertaste</b>, <code>Terminal</code> eintippen, Enter." : "<b>Strg + Alt + T</b> oder im Anwendungsmenü nach <i>Terminal</i> suchen."}</p>
    <p>Ein Fenster mit blinkendem Cursor – mehr braucht es nicht. Lass es offen.</p>
    ${hint("Tipp: Fenster nebeneinander", `<p>${win() ? "Diese Anleitung anklicken, dann <b>Windows-Taste + Pfeil links</b>. Das Terminal anklicken, <b>Windows-Taste + Pfeil rechts</b>." : p().os === "mac" ? "Maus auf den <b>grünen Punkt</b> oben links im Browserfenster → <b>Fenster links anordnen</b>. Das Terminal kommt nach rechts." : "Diese Anleitung anklicken, dann <b>Super-Taste + Pfeil links</b>, das Terminal mit <b>Super-Taste + Pfeil rechts</b>."} Links lesen, rechts tippen.</p>`)}` },
  { id: "B5", part: "Claude Code", title: "Claude Code installieren", body: () => `
    <p>Das Programm, mit dem Claude auf deinem Rechner arbeitet: erst direkt im Terminal, später über Claudian auch in Obsidian. Kopiere diesen Befehl in dein <b>${shellName()}</b> und drücke Enter:</p>
    ${code(CMD.install[variant()])}
    <p>Warten, bis der Installer fertig ist. Kein Adminrecht nötig.</p>
    <h3>Fehlermeldung?</h3>
    ${win() ? fold("„'irm' wird nicht als Befehl erkannt“", `<p>Du bist in cmd, hast aber den PowerShell-Befehl genommen. Dein Terminal ist also cmd:</p>${goto("set-cmd", "Auf cmd umstellen")}`)
      + fold("„Das Token &amp;&amp; ist kein gültiges Anweisungstrennzeichen“", `<p>Umgekehrt: Du bist in PowerShell und hast den cmd-Befehl genommen.</p>${goto("set-ps", "Auf PowerShell umstellen")}`)
      + fold("Irgendwas mit „Execution Policy“ / „Ausführungsrichtlinie“", `<p>Sicherheitseinstellung vieler Firmenrechner. Öffne <b>cmd</b> (Windows-Taste + R, <code>cmd</code>, Enter) und nimm den cmd-Befehl:</p>${goto("set-cmd", "Auf cmd umstellen")}<p>Klappt das auch nicht: IT oder Mentorin fragen.</p>`)
      : fold("Andere Fehlermeldung", "<p>Meldung kopieren und der Mentorin zeigen – oder in Teil B6 Claude selbst fragen, sobald es läuft.</p>")}
    ${fold("Muss ich dem Befehl trauen?", `<p>Nur diesen Befehl von dieser Seite kopieren, keine aus Foren oder Chats. Mehr dazu: ${note("Claude Code Sicherheit")}.</p>`)}` },
  { id: "B5b", part: "Claude Code", title: "Claude im PATH eintragen", body: () => {
    const v = variant();
    return `
    <p><b>Dieser Schritt ist fast immer nötig.</b> Claude ist jetzt installiert, aber dein Terminal weiß noch nicht, wo es liegt. Das trägst du einmal von Hand ein. Das Warum: ${note("PATH")}.</p>
    <h3>1. Kurz prüfen</h3>
    <p><b>Terminal komplett schließen und neu öffnen</b>, dann:</p>
    ${code(CMD.version)}
    <p>Erscheint eine Versionsnummer (z. B. <code>2.1.0 (Claude Code)</code>)? Glück gehabt – ${goto("next", "Schritt überspringen")}</p>
    <p>Kommt <code>command not found</code> / <code>wird nicht erkannt</code>: ganz normal, weiter mit 2.</p>
    <h3>2. Ist das Programm da?</h3>
    ${code(CMD.fullpath[v])}
    <p>Versionsnummer da? Dann fehlt wirklich nur der PATH-Eintrag → 3.</p>
    ${fold("Auch hier kommt nichts", `<p>Dann ist die Installation selbst schiefgegangen. Nochmal installieren und diesmal auf Fehlermeldungen achten.</p>${goto("B5", "Zurück zu B5")}`)}
    <h3>3. PATH eintragen</h3>
    ${win() ? `
    <ol>
      <li>Windows-Taste, <b>Umgebungsvariablen</b> eintippen → <b>„Umgebungsvariablen für dieses Konto bearbeiten“</b> (nicht die Systemvariante – die bräuchte Adminrechte).</li>
      <li>Oben bei <b>Path</b> → <b>Bearbeiten</b> → <b>Neu</b> → das hier einfügen:</li>
    </ol>
    ${code(CMD.winPath)}
    <ol start="3"><li>Alle Fenster mit <b>OK</b> schließen.</li></ol>`
    : `<p>Diese drei Zeilen auf einmal einfügen – dann ist egal, welche Shell bei dir läuft:</p>${code(CMD.unixPath)}`}
    <h3>4. Testen</h3>
    <p>Terminal <b>komplett schließen und neu öffnen</b>, dann:</p>
    ${code(CMD.version)}
    <p>Versionsnummer da? Geschafft!</p>`; } },
  { id: "B6", part: "Claude Code", title: "Bei Claude anmelden", body: () => {
    const abo = `
      <p>Im Terminal tippen und Enter:</p>${code("claude")}
      <p>Es öffnet sich der Browser – dort mit deinem Claude-Konto anmelden und bestätigen.</p>
      ${hint("Datenschutz", `<p>Sollen deine Vault-Inhalte nicht fürs KI-Training genutzt werden? Schalter prüfen unter <a href="https://claude.ai/settings/data-privacy-controls" target="_blank" rel="noopener">claude.ai → Datenschutz</a>. Was überhaupt deinen Rechner verlässt: ${note("Claude Code Datenfluss")}.</p>`)}`;
    const api = `
      <ol>
        <li><a href="https://console.anthropic.com" target="_blank" rel="noopener">console.anthropic.com</a> öffnen, registrieren.</li>
        <li>Unter <b>Billing</b> Zahlungsmethode hinterlegen, Guthaben aufladen (5 $ reichen).</li>
        <li>Im Terminal starten:</li>
      </ol>${code("claude")}
      <p>Bei der Anmeldung <b>Anthropic Console account</b> wählen und im Browser bestätigen. Den Key legt Claude dabei selbst an.</p>`;
    const keyCmd = {
      ps: '[Environment]::SetEnvironmentVariable("ANTHROPIC_API_KEY", (Read-Host "Key einfügen"), "User")',
      cmd: 'set /p K=Key einfuegen: \nsetx ANTHROPIC_API_KEY "%K%"',
      unix: p().os === "mac" ? `read "K?Key einfügen: " && echo "export ANTHROPIC_API_KEY=\\"$K\\"" >> ~/.zshrc` : `read -p "Key einfügen: " K && echo "export ANTHROPIC_API_KEY=\\"$K\\"" >> ~/.bashrc`,
    }[variant()];
    const workshopKey = `
      <p>Du bekommst deinen Key per E-Mail. Einmal hinterlegen, dann gilt er in jedem neuen Terminal${win() ? " und in Claudian" : ""}. Befehl einfügen, Enter. Bei „Key einfügen“ deinen Key einfügen, Enter:</p>
      ${code(keyCmd)}
      ${variant() === "cmd" ? "<p><small>In cmd sind es zwei Zeilen: erst die erste, Key einfügen, dann die zweite.</small></p>" : ""}
      <ol>
        <li><b>Alle</b> Terminal-Fenster schließen und eines neu öffnen.</li>
        <li><code>claude</code> eintippen, Enter.</li>
        <li>Claude fragt, ob es den gefundenen Key benutzen soll. Mit den Pfeiltasten <b>Yes</b> wählen (vorausgewählt ist No), Enter.</li>
      </ol>
      ${hint("Stattdessen ein Anmeldemenü?", "<p>Dann hat Claude den Key nicht gefunden: mit <b>Esc</b> abbrechen, wirklich alle Terminal-Fenster schließen, neu öffnen, nochmal <code>claude</code>.</p>")}
      <p><small>Den Key nirgends sonst speichern oder weitergeben. Wieder entfernen: ${note("Claude wieder entfernen")}.</small></p>`;
    if (p().ki === "abo") return abo;
    if (p().ki === "api") return api;
    return `<p>Ohne eigenen Zugang bleibt dieser Schritt offen, bis du im Workshop einen Key bekommst.</p>
      ${fold("Workshop-Key bekommen", workshopKey)}${fold("Doch ein Pro/Max-Abo?", abo)}${fold("Eigenen API-Key anlegen", api)}`; } },
  { id: "A2", part: "Obsidian", title: "Obsidian installieren", body: () => `
    <p><small>Was Obsidian ist und warum es gut zu Claude passt: <a href="${REPO}/blob/main/04-obsidian/1-obsidian-grundlagen.md" target="_blank" rel="noopener">Kapitel 4</a>.</small></p>
    <ol>
      <li>Auf <a href="https://obsidian.md/download" target="_blank" rel="noopener">obsidian.md/download</a> die Version für <b>${LABELS.os[p().os] || "dein System"}</b> laden.</li>
      <li>Installieren wie andere Programme auch.</li>
      <li>Obsidian startet mit einem Startdialog – <b>noch nichts anklicken</b>. Du kannst das Fenster schließen, den Vault öffnest du in Schritt A3.</li>
    </ol>
    ${adminHint(win()
      ? "<p>Der Windows-Installer fragt nach „Für alle Benutzer“ oder „Nur für mich“: <b>Nur für mich</b> wählen – dann braucht es keine Adminrechte.</p><p>Blockt die IT trotzdem: Mentorin fragen, im Workshop gibt es Obsidian im Browser.</p>"
      : "<p>Klappt die Installation nicht: Mentorin fragen, im Workshop gibt es Obsidian im Browser.</p>")}` },
  { id: "B6b", part: "Übung", title: "Übung: Claude macht's selbst", body: () => `
    <p>Jetzt arbeitet Claude direkt auf deinem Rechner und fragt vor jedem Befehl nach.</p>
    <ol>
      <li><b>Runde 2</b> der <a href="${REPO}/blob/main/02-command-line/skript-uebung/Aufgabe.md" target="_blank" rel="noopener">Skript-Übung</a>: Terminal im Ordner <code>skript-uebung</code> öffnen, <code>claude</code> starten, dieselbe Aufgabe stellen.</li>
      <li><b>Freiwillig, erstes Playbook:</b> im Ordner <code>03-claude-code/playbook-uebung</code> <code>claude</code> starten und eintippen: „Führe aufraeumen.md aus.“ Mehr dazu in <a href="${REPO}/blob/main/03-claude-code/1-claude-code.md" target="_blank" rel="noopener">Kapitel 3</a>.</li>
      <li><small>Optional:</small> im Ordner <code>02-command-line/ausblick-uebung</code> <code>claude</code> starten: „Wie viele Notizen liegen hier? Benenne alle .txt-Dateien in .md um. Mach dann eine Sicherung des Ordners mit Datum im Namen, eine Ebene höher.“</li>
    </ol>
    ${hint("Rückfragen", "<p>Lies, was Claude ausführen will. Unsicher? <b>Nein</b> sagen und Claude fragen, was der Befehl tut.</p>")}` },
  { id: "A3", part: "Obsidian", title: "Vault in Obsidian öffnen", body: () => `
    <ol>
      <li>Im Startdialog <b>nicht</b> auf „Schnellstart“, sondern auf <b>„Ordner als Vault öffnen“</b>.</li>
      <li>Den Workshop-Ordner aus Schritt A1 auswählen: den, in dem <code>01-claude-im-browser</code> liegt. Unter Windows steckt er oft noch einmal in einem gleichnamigen Ordner.</li>
      <li>Links siehst du jetzt die Kapitel-Ordner.</li>
    </ol>
    <img src="${IMG}vault.png" alt="Obsidian mit geöffnetem Workshop-Vault">
    ${fold("Schon auf „Schnellstart“ geklickt?", "<p>Unten links aufs Vault-Symbol → <b>Vaults verwalten</b> → <b>Ordner als Vault öffnen</b>.</p>")}
    ${hint("Teil A geschafft!", "<p>Weiter geht es mit Teil B – Claude in Obsidian. Pause nötig? Seite einfach schließen, dein Fortschritt bleibt gespeichert.</p>")}` },

  { id: "B7", part: "Obsidian", title: "Claudian in Obsidian installieren", body: () => `
    <ol>
      <li>In Obsidian: <b>Einstellungen</b> (Zahnrad unten links) → <b>Externe Erweiterungen</b>.</li>
      <li>Falls <b>eingeschränkter Modus</b> aktiv: <b>Eingeschränkten Modus verlassen</b>.</li>
      <li><b>Durchsuchen</b> → <b>Claudian</b> (von Yishen Tu) → <b>Installieren</b> → <b>Aktivieren</b>.</li>
    </ol>
    <img src="${IMG}erweiterungen.png" alt="Obsidian-Einstellungen: Externe Erweiterungen">
    <p><small>Claudian selbst ist englisch, auch in deutschem Obsidian.</small></p>
    ${fold("Claudian findet Claude nicht", `
      <ol>
        <li>Obsidian komplett schließen und neu starten.</li>
        <li>Sonst Pfad von Hand eintragen. Im Terminal:</li>
      </ol>${code(win() ? "where claude" : "which claude")}
      <p>Ausgabe kopieren → Obsidian: <b>Einstellungen → Claudian</b> → Anbieter <b>Claude</b> → Feld <b>CLI path</b> einfügen.</p>`)}
    ${!hasAccess() ? fold("Mit Workshop-Key", win()
      ? "<p>Hast du den Key in Schritt B6 hinterlegt, ist nichts zu tun. Obsidian nur einmal <b>komplett schließen und neu öffnen</b>, damit es den Key sieht.</p>"
      : `<p>Programme aus dem Dock lesen den Key aus dem Terminal nicht. Darum hier noch einmal: <b>Einstellungen → Claudian → Providers → Claude Code → Environment → Custom variables</b>, eintragen (Key statt Platzhalter):</p>${code("ANTHROPIC_API_KEY=HIER-DEN-KEY-EINFÜGEN")}<p><small>Der Key liegt dann in deinem Vault. Entfernen: ${note("Claude wieder entfernen")}.</small></p>`) : ""}
    <h3>Gleich danach: auf „Safe“ stellen</h3>
    <p>Claudian startet im <b>YOLO-Modus</b> und führt alles ohne Nachfrage aus. Schalter <b>unten rechts im Claudian-Chat</b> auf <b>Safe</b> stellen – dann fragt Claude vor dem Löschen und vor vielen Befehlen. Notizen legt es ohne Rückfrage an und ändert sie auch so.</p>
    <h3>Sicherheitsnetz</h3>
    <p><b>Einstellungen → Obsidian-Erweiterungen → Dateiwiederherstellung</b> einschalten. Wie du damit eine alte Fassung zurückholst: ${note("Dateiwiederherstellung")}.</p>
    ${fold("Antworten wirken schwach?", "<p>In Claudian <code>/model</code> eintippen und <b>Sonnet</b> mit Effort <b>Medium</b> wählen – läuft sehr zuverlässig.</p>")}` },
  { id: "B7b", part: "Obsidian", title: "Web Clipper (optional)", body: () => `
    <p>Damit speicherst du Webseiten direkt als Notiz. Brauchst du erst in Kapitel 5, Teil 2 – und auch dort nicht zwingend: Zwei fertige Beispiel-Clips liegen schon im Ordner <code>Clippings/</code>.</p>
    <ol>
      <li><a href="https://obsidian.md/clipper" target="_blank" rel="noopener">obsidian.md/clipper</a> → Version für deinen Browser installieren.</li>
      <li>Clipper-Symbol im Browser klicken, Workshop-Vault als Ziel wählen.</li>
      <li>Test: Artikel öffnen, Clipper klicken, speichern – die Notiz landet in <code>Clippings/</code>.</li>
    </ol>
    ${adminHint(`<p>Firmenbrowser erlauben oft nur freigegebene Erweiterungen. Dann einfach überspringen – die Beispiel-Clips reichen. Mehr: ${note("Ohne Adminrechte")}.</p>`)}` },
  { id: "END", part: "Fertig", title: "Geschafft! 🎉", body: () => `
    <p>Alles eingerichtet. So geht es weiter, in Obsidian links im Dateibaum:</p>
    <ul>
      <li><b>Workshop-Weg:</b> <code>05-ki-second-brain</code> → <code>1-plugin-setup-und-chat</code>: Fragt euren Vault, aus roh wird Wissen</li>
      <li><b>Obsidian-Grundlagen:</b> <code>04-obsidian</code></li>
      <li><b>Später:</b> Bonus-Kapitel – Installation dafür in <a href="${REPO}/blob/main/00-installation-bonus.md" target="_blank" rel="noopener">00-installation-bonus</a></li>
    </ul>
    <p><small>Claude wieder loswerden? ${note("Claude wieder entfernen")}.</small></p>
    <img src="${IMG}keine_panik.png" alt="Keine Panik">` },
];

// Profil-Schritte zeigen sich nur, solange etwas fehlt oder man sie anklickt.
const visible = () => STEPS.filter((s) => !s.show || s.show());
const title = (s) => (typeof s.title === "function" ? s.title() : s.title);
const firstOpen = () => visible().find((s) => (s.pick ? !p()[s.pick] : !state.done[s.id])) || STEPS[STEPS.length - 1];

// ---------- Rendern ----------
const nav = document.getElementById("nav");
const main = document.getElementById("main");

function render(focus) {
  const steps = visible();
  let cur = steps.find((s) => s.id === state.current);
  if (!cur) cur = firstOpen();
  state.current = cur.id;
  if (location.hash.slice(1) !== cur.id) history.replaceState(null, "", "#" + cur.id);
  save();

  // Seitenleiste
  let html = "", part = "";
  for (const s of steps) {
    if (s.part !== part) { html += (part ? "</ol>" : "") + `<h2>${s.part}</h2><ol>`; part = s.part; }
    const done = s.pick ? !!p()[s.pick] : state.done[s.id];
    html += `<li><a href="#${s.id}"${s.id === cur.id ? ' aria-current="step"' : ""}><span class="mark">${done ? "✓" : ""}</span><span class="label">${s.id === "END" ? "" : s.id + " · "}${s.pick ? LABELS[s.pick][p()[s.pick]] || title(s) : title(s)}</span></a></li>`;
  }
  html += "</ol>";
  const prof = Object.entries(p()).map(([k, v]) => LABELS[k][v]).join(" · ");
  if (prof) html += `<div class="profil"><b>Dein Profil</b><br>${prof}</div>`;
  nav.innerHTML = html;

  // Karte
  let body;
  if (cur.pick) {
    const sub = cur.sub || {};
    body = `<p>${cur.intro}</p><div class="choices">` +
      Object.entries(LABELS[cur.pick]).map(([v, l]) =>
        `<button class="choice" type="button" data-set="${cur.pick}" data-val="${v}" aria-pressed="${p()[cur.pick] === v}"><b>${l}</b>${sub[v] ? `<small>${sub[v]}</small>` : ""}</button>`).join("") +
      "</div>";
  } else {
    body = cur.body();
  }
  const i = steps.indexOf(cur);
  const back = i > 0 ? `<button class="btn" type="button" data-goto="prev">Zurück</button>` : "";
  const next = cur.pick || cur.id === "END" ? "" : `<button class="btn primary" type="button" data-goto="next">${cur.id === "B7b" ? "Fertig" : "Erledigt – weiter"}</button>`;
  const skip = cur.id === "B7b" ? `<button class="btn" type="button" data-goto="next">Überspringen</button>` : "";
  main.innerHTML = `<article class="card"><div class="id">${cur.pick ? "Profil" : cur.id === "END" ? "" : "Schritt " + cur.id}</div><h2>${title(cur)}</h2>${body}
    <div class="actions">${back}<span class="spacer"></span>${skip}${next}</div></article>`;

  const ratio = steps.filter((s) => (s.pick ? p()[s.pick] : state.done[s.id])).length / (steps.length - 1);
  document.getElementById("bar").style.width = Math.min(100, ratio * 100) + "%";
  if (focus) { main.focus({ preventScroll: true }); window.scrollTo(0, 0); }
}

function go(id) { state.current = id; render(true); }

function move(dir) {
  const steps = visible();
  const i = steps.findIndex((s) => s.id === state.current);
  if (dir > 0 && steps[i].id === "B4" && win() && !p().shell) return alert("Bitte erst wählen: PowerShell oder cmd?");
  if (dir > 0 && !steps[i].pick) state.done[steps[i].id] = true;
  const t = steps[Math.max(0, Math.min(steps.length - 1, i + dir))];
  go(t.id);
}

// ---------- Ereignisse ----------
document.addEventListener("click", (e) => {
  const b = e.target.closest("button");
  if (!b) return;
  if (b.classList.contains("copy")) return copy(b);
  if (b.dataset.set) {
    state.profile[b.dataset.set] = b.dataset.val;
    if (b.dataset.set === "os" && b.dataset.val !== "win") delete state.profile.shell;
    if (b.dataset.set === "shell") return render(false); // bleibt auf B4
    return move(1);
  }
  const g = b.dataset.goto;
  if (g === "next") return move(1);
  if (g === "prev") return move(-1);
  if (g === "set-cmd" || g === "set-ps") { state.profile.shell = g.slice(4); return render(false); }
  if (g) return go(g);
});

document.getElementById("reset").addEventListener("click", () => {
  if (!confirm("Profil neu wählen? Deine erledigten Schritte bleiben abgehakt.")) return;
  state.profile = {};
  go("P1");
});

window.addEventListener("hashchange", () => {
  const id = location.hash.slice(1);
  if (id !== state.current && visible().some((s) => s.id === id)) go(id);
});

function copy(btn) {
  const text = btn.previousElementSibling.textContent;
  const ok = () => { btn.textContent = "Kopiert ✓"; setTimeout(() => (btn.textContent = "Kopieren"), 1500); };
  if (navigator.clipboard && window.isSecureContext) return navigator.clipboard.writeText(text).then(ok);
  const t = document.createElement("textarea");
  t.value = text; document.body.appendChild(t); t.select(); document.execCommand("copy"); t.remove(); ok();
}

// Start: Anker aus der URL hat Vorrang, ohne Anker der erste offene Schritt (Vormittag, dann Profil).
const start = location.hash.slice(1);
const missing = STEPS.find((s) => s.pick && !p()[s.pick]);
const target = STEPS.find((s) => s.id === start && (!s.show || s.show()));
// Vormittag geht ohne Profil; alles danach braucht erst die Profilfragen.
state.current = target ? (missing && target.part !== "Vormittag" && !target.pick ? missing.id : target.id) : state.current;
render(false);
