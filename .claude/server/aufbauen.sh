#!/bin/bash
# Browser-Plaetze aufbauen (vom Repo aus, nicht auf dem Server starten):
#   .claude/server/aufbauen.sh IP DATUM [ANZAHL]   frischer Server, z. B. aufbauen.sh 1.2.3.4 18.12.2027
#   .claude/server/aufbauen.sh IP vault            nur Vaults auf den aktuellen Commit bringen
# Ablauf drumherum: README.md in diesem Ordner.
set -euo pipefail
IP=$1; ARG=$2; N=${3:-5}
DOMAIN=workshop.datenhandlung.de
cd "$(git rev-parse --show-toplevel)"
git diff --quiet HEAD || echo "Achtung: Nicht committete Aenderungen kommen nicht mit auf den Server."
S=$(mktemp -d); trap 'rm -rf "$S"' EXIT
git archive HEAD > "$S/vault.tar"   # ohne .obsidian, .claudian (gitignore) und .claude/CLAUDE.md, .claude/server (export-ignore)
R="root@$IP"; O="-o StrictHostKeyChecking=accept-new"

if [ "$ARG" = vault ]; then
  # Ersetzt alles im Vault ausser .obsidian und .claudian: Notizen der Teilnehmerinnen gehen verloren. Nur vor dem Workshop.
  scp -q $O "$S/vault.tar" "$R:workshop/vault.tar"
  ssh $O "$R" 'set -e; cd workshop
    P=$(docker compose config --services | grep obsidian | tr "\n" " ")
    docker compose stop $P >/dev/null 2>&1
    for V in config*/vault; do
      find "$V" -mindepth 1 -maxdepth 1 ! -name .obsidian ! -name .claudian -exec rm -rf {} +
      tar xf vault.tar -C "$V"; chown -R 1000:1000 "$V"
    done
    docker compose start $P >/dev/null 2>&1; echo "Vaults aktualisiert"'
  exit
fi

[ -d .obsidian/plugins/realclaudian ] || { echo "Claudian fehlt in .obsidian/plugins/realclaudian"; exit 1; }
ssh $O "$R" 'mkdir -p workshop'
scp -q -r $O "$S/vault.tar" .obsidian/plugins/realclaudian \
  .claude/server/{einrichten.sh,keys-eintragen.sh,zettel.py,claudian-settings.json} "$R:workshop/"
ssh $O "$R" "bash workshop/einrichten.sh $DOMAIN $N '$ARG'"
