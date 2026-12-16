---
type: Konzept
sources: https://obsidian.md/help/plugins/file-recovery
---

Ein eingebautes Kern-Plugin von Obsidian – kein Download nötig. Es macht regelmäßig **Schnappschüsse** deiner Notizen, damit du zu einer früheren Fassung zurückkehren kannst. Praktisch, wenn Claude (oder du selbst) eine Notiz verändert hat und du das rückgängig machen willst.

## Wie es funktioniert

| | Standard |
|---|---|
| Was wird gesichert? | der **komplette Inhalt** von `.md`- und `.canvas`-Dateien (keine Bilder, PDFs usw.) |
| Wie oft? | höchstens alle **5 Minuten** ein Schnappschuss pro Notiz |
| Wie lange? | **7 Tage**, danach löscht Obsidian ältere Schnappschüsse |
| Wo? | **außerhalb** des Vaults, nur auf **diesem Gerät** – wird nicht mit anderen Geräten synchronisiert |

Beide Zeiten lassen sich unter **Einstellungen** → **Dateiwiederherstellung** ändern.

## Einschalten prüfen

**Einstellungen** → **Obsidian-Erweiterungen** → **Dateiwiederherstellung** muss aktiviert sein.

## Eine frühere Fassung zurückholen

1. **Einstellungen** → **Dateiwiederherstellung** → bei **Schnappschüsse** auf **Anzeigen** (engl. *View*)
2. Namen der Notiz eintippen, auswählen, Enter
3. Links einen Schnappschuss (Zeitpunkt) wählen
4. **Änderungen anzeigen** zeigt, was sich seitdem verändert hat
5. **Wiederherstellen** ersetzt die Notiz durch diese Fassung – oder **Kopieren**, um nur einen Teil in eine neue Notiz einzufügen

## Übung: Einmal ausprobieren, bevor du es brauchst

1. Neue Notiz `Test-Wiederherstellung` anlegen, ein paar Sätze schreiben
2. 5 Minuten warten (oder in der Zwischenzeit etwas anderes machen)
3. Den Text komplett löschen
4. Wie oben beschrieben die alte Fassung zurückholen

**Erwartung:** Deine Sätze sind wieder da. Wenn nicht: prüfen, ob das Plugin aktiviert ist.

*Zusatzversuch: Lösch die ganze Notiz und schau, ob du sie unter **Anzeigen** noch findest. So weißt du vorher, was auf deinem Rechner geht.*

## Grenzen

- **Kein vollständiges Backup** – das sagt Obsidian selbst. Nach 7 Tagen ist ein Schnappschuss weg, und Notizen, die länger nicht bearbeitet wurden, haben eventuell gar keinen.
- **Nur dieses Gerät:** Auf dem Laptop gesicherte Fassungen sind auf dem Handy nicht da.
- **Vault verschieben** (ohne Obsidians Vault-Wechsler) kann alte Schnappschüsse unerreichbar machen.
- Wer mehr Sicherheit will: [[Git]] – jede gespeicherte Fassung bleibt dauerhaft erhalten.
