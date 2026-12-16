---
type: Konzept
sources: https://code.claude.com/docs/en/security, https://code.claude.com/docs/en/data-usage
---

Häufige Sorgen aus dem Workshop, bevor man Claude Code installiert. Kurz gesagt: Claude Code ist ein Werkzeug mit **deinen** Rechten – es kann so viel, wie du ihm erlaubst. Die Fragen zu Daten und Training beantwortet [[Claude Code Datenfluss]].

## Können Hacker über Claude Code meinen Rechner übernehmen?

**Nicht direkt.** Claude Code ist kein offenes Tor nach außen: Es baut selbst Verbindungen auf (verschlüsselt zu Anthropic), niemand kann sich darüber von außen „einwählen“.

Die echten Risiken liegen woanders – und gegen alle hilft dasselbe:

| Risiko | Was passiert | Was schützt |
|---|---|---|
| **Gefälschter Installationsbefehl** | Ein Befehl aus Forum oder Chat installiert etwas anderes | Nur den Befehl aus [[00-installation#Teil B: Claude Code und Claudian\|Installation, Schritt B5]] kopieren |
| **Versteckte Anweisungen** in Texten, die Claude liest (Webseiten, Web-Clips, fremde Dateien) | Claude versucht, „eingeschmuggelte“ Befehle auszuführen | Rückfragen lesen, im Zweifel **Nein**; Claudian im **Safe-Modus** |
| **Erweiterungen aus unbekannter Quelle** (Plugins, MCP-Server) | Fremder Code bekommt Zugriff | Nur installieren, was du kennst und brauchst |

Eingebaute Bremsen: Claude Code fragt im Terminal vor dem Bearbeiten von Dateien und vor Befehlen nach. Claudian ändert Notizen im Safe-Modus direkt und fragt vor dem Löschen und vor vielen Befehlen. Internet-Befehle wie `curl` brauchen immer deine Zustimmung, und beim ersten Start in einem Ordner fragt es, ob du ihm vertraust. Anthropic sagt aber selbst: Kein System ist komplett immun.

## Kann ich mit Claude Code alle meine Daten löschen?

**Theoretisch ja** – es läuft mit deinen Benutzerrechten und kann alles, was du im Terminal auch könntest. Gelöschtes landet dabei **nicht im Papierkorb**.

**Praktisch passiert das nicht von allein**, solange du:

- Claude nur **im Vault-Ordner** startest – außerhalb davon fragt es vor jedem Lesen und Schreiben nach
- **Rückfragen liest**: Taucht `rm`, `del`, `Remove-Item` oder „delete“ auf, genau hinschauen
- nicht „Don't ask again“ klickst und nicht auf YOLO stellst, solange du unsicher bist
- **Esc** drückst, wenn dir etwas komisch vorkommt

Fürs gute Gefühl: [[Dateiwiederherstellung]] aktivieren und einmal ausprobieren, später [[Git]] – und ein normales Backup deines Rechners schadet sowieso nie.

## Können Dienste aus den USA über Claude Code meine Daten abrufen?

**Niemand kann über Claude Code auf deiner Festplatte stöbern.** Anthropic sieht nur, was Claude für deine Aufgabe liest und mitschickt – nicht deine übrigen Dateien.

Ehrlicherweise aber: Was Claude liest, geht an **Anthropic, ein US-Unternehmen**, und wird dort eine Zeit lang gespeichert (Fristen: [[Claude Code Datenfluss]]). Was dort gespeichert ist, unterliegt US-Recht – Behörden können per rechtlichem Verfahren die Herausgabe verlangen. Das gilt genauso für jeden anderen US-Dienst (Google, Microsoft, Dropbox …).

Daraus folgt:

- **Sensible Daten** (Kundendaten, Gesundheit, Passwörter) **nicht** in den Vault, mit dem Claude arbeitet. Im Zweifel einen zweiten Vault ohne Claude anlegen.
- Firmenrechner/Firmendaten: vorher mit IT oder Datenschutz klären.
- Zusätzlich sendet Claude Code Nutzungsstatistiken und Fehlerberichte – laut Anthropic **ohne** deine Notizinhalte. Abschaltbar über die Einstellungen `DISABLE_TELEMETRY` und `DISABLE_ERROR_REPORTING` (siehe Quelle).

## Werden dann alle meine Daten fürs Training genutzt?

**Nein, nicht automatisch alle.** Nur was Claude tatsächlich liest, verlässt deinen Rechner – und fürs Training genutzt wird es nur, wenn der Trainings-Schalter in deinem Konto an ist. Details und Fristen: [[Claude Code Datenfluss]].

## Und wenn ich es mir anders überlege?

Alles lässt sich wieder entfernen: [[Claude wieder entfernen]].
