# Browser-Plätze („Weg 2“) auf- und abbauen

Fünf Plätze mit Obsidian und Claudian im Browser für alle, deren eigener Rechner nicht mitspielt. Je Platz ein Container `linuxserver/obsidian`, davor Caddy für HTTPS. Im Browser gibt es kein Terminal, deshalb läuft dort alles über Claudian.

Dieser Ordner kommt nicht in die ZIP-Datei und nicht in die Vaults (`.gitattributes`).

## Aufbau (etwa eine Woche vorher)

1. **Hetzner Cloud:** Projekt anlegen, Server mit Ubuntu LTS, Typ cpx42 (8 vCPU, 16 GB, reicht für 5 Plätze). Dabei den SSH-Key dieses Rechners hinterlegen. Firewall: eingehend 22, 80, 443 und ICMP.
2. **INWX:** A-Einträge `u1` bis `u5.workshop.datenhandlung.de` auf die Server-IP. Erst danach weiter, sonst bekommt Caddy keine Zertifikate.
3. Vom Repo aus: `.claude/server/aufbauen.sh IP 18.12.2027`. Das dauert etwa 10 Minuten.
4. Jeden Platz einmal im Browser öffnen: einloggen, Obsidian fragt, ob du dem Vault vertraust, „Vertrauen“ klicken. Claudian muss **Safe** zeigen.
5. Keys eintragen, je Platz einer (Anthropic Console, eigener Workspace mit Ausgabenlimit): `ssh -t root@IP workshop/keys-eintragen.sh`
6. Zettel mit Adressen und Passwörtern holen und drucken: `scp root@IP:workshop/zettel.html .`

Vault vor dem Workshop auf den neuesten Commit bringen: `.claude/server/aufbauen.sh IP vault`. Das überschreibt alles, was in den Vaults geändert wurde.

Vorher Claudian in diesem Repo aktualisieren: Das Skript kopiert `.obsidian/plugins/realclaudian` auf den Server.

## Abbau (nach dem Workshop)

1. **Zuerst die DNS-Einträge bei INWX löschen** und mit `dig +short u1.workshop.datenhandlung.de` prüfen. Sonst zeigen die Subdomains auf eine IP, die Hetzner an Fremde weitergibt.
2. Workshop-Keys in der Anthropic Console löschen.
3. Bei Hetzner Server, Primary IP, Firewall und Snapshots löschen, am einfachsten das ganze Projekt. Löschschutz vorher ausschalten.
4. Hier: `ssh-keygen -R IP`

Die Daten der Teilnehmerinnen nicht aufheben. Einen Snapshot erst löschen, wenn `aufbauen.sh` einmal auf einem frischen Server durchgelaufen ist.
