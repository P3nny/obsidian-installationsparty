#!/bin/bash
# Laeuft als root auf einem frischen Ubuntu-Server, gestartet von aufbauen.sh.
# Erwartet in ~/workshop: vault.tar, realclaudian/, claudian-settings.json, keys-eintragen.sh, zettel.py
# Aufruf: einrichten.sh DOMAIN ANZAHL DATUM
set -euo pipefail
DOMAIN=$1; N=$2; DATUM=$3
cd ~/workshop

echo "== System, Docker, SSH nur mit Schluessel"
export DEBIAN_FRONTEND=noninteractive
apt-get update -qq && apt-get upgrade -y -qq >/dev/null
command -v docker >/dev/null || curl -fsSL https://get.docker.com | sh >/dev/null
printf 'PasswordAuthentication no\nKbdInteractiveAuthentication no\n' > /etc/ssh/sshd_config.d/00-nur-schluessel.conf
sshd -t && systemctl reload ssh

echo "== Passwoerter, Keys, compose.yml, Caddyfile"
umask 077; mkdir -p keys
pw() { tr -dc 'abcdefghjkmnpqrstuvwxyz23456789' </dev/urandom | head -c 12 | sed 's/..../&-/g; s/-$//'; }
[ -f passwoerter.txt ] || for i in $(seq "$N"); do echo "u$i teilnehmerin$i $(pw)"; done > passwoerter.txt
for i in $(seq "$N"); do [ -e keys/u$i.env ] || : > keys/u$i.env; done
{
  echo 'services:'
  echo '  caddy:'
  echo '    image: caddy:2'
  echo '    restart: unless-stopped'
  echo '    ports: ["80:80", "443:443"]'
  echo '    volumes: ["./Caddyfile:/etc/caddy/Caddyfile:ro", "caddy_data:/data"]'
  while read -r sub user pass; do i=${sub#u}
    echo "  obsidian$i:"
    echo '    image: lscr.io/linuxserver/obsidian:latest'
    echo "    container_name: obsidian$i"
    echo "    env_file: [\"./keys/u$i.env\"]"
    echo '    restart: unless-stopped'
    echo '    shm_size: 1gb'
    echo "    environment: [PUID=1000, PGID=1000, TZ=Europe/Berlin, LC_ALL=de_DE.UTF-8, CUSTOM_USER=$user, PASSWORD=$pass]"
    echo "    volumes: [\"./config$i:/config\", \"./custom-cont-init.d:/custom-cont-init.d:ro\"]"
  done < passwoerter.txt
  echo 'volumes:'
  echo '  caddy_data:'
} > compose.yml
umask 022
for i in $(seq "$N"); do printf 'u%s.%s {\n  reverse_proxy obsidian%s:3000\n}\n' "$i" "$DOMAIN" "$i"; done > Caddyfile
# claude liegt in /config/.local/bin; der Link in den PATH muss bei jedem Containerstart neu gesetzt werden
mkdir -p custom-cont-init.d
printf '#!/bin/bash\nln -sf /config/.local/bin/claude /usr/local/bin/claude\n' > custom-cont-init.d/10-claude-path.sh
chmod 755 custom-cont-init.d/10-claude-path.sh

echo "== Vault, Claudian (Safe), Vault vorab geoeffnet"
for i in $(seq "$N"); do
  V=config$i/vault; mkdir -p "$V/.obsidian/plugins" "$V/.claudian" "config$i/.config/obsidian"
  tar xf vault.tar -C "$V"
  cp -r realclaudian "$V/.obsidian/plugins/"
  echo '["realclaudian"]' > "$V/.obsidian/community-plugins.json"
  cp claudian-settings.json "$V/.claudian/"
  echo '{"vaults":{"workshopvault'"$i"'":{"path":"/config/vault","ts":1797185060160,"open":true}}}' > "config$i/.config/obsidian/obsidian.json"
  chown -R 1000:1000 "config$i"
done

echo "== Container starten, Claude Code installieren"
docker compose up -d --quiet-pull
sleep 30
for i in $(seq "$N"); do
  docker exec -u abc -e HOME=/config "obsidian$i" bash -c 'curl -fsSL https://claude.ai/install.sh | bash >/tmp/cc.log 2>&1'
done
docker compose restart >/dev/null; sleep 20

echo "== Zettel"
python3 zettel.py passwoerter.txt zettel.html "$DATUM"; chmod 600 zettel.html
chmod 700 keys-eintragen.sh

echo "== Pruefen"
for i in $(seq "$N"); do
  echo "u$i: claude $(docker exec "obsidian$i" claude --version 2>/dev/null | cut -d' ' -f1 || echo FEHLT), https $(curl -s -m 10 -o /dev/null -w '%{http_code}' "https://u$i.$DOMAIN")"
done
echo "https 401 = laeuft (Passwort noetig). 000 = DNS oder Zertifikat noch nicht da, in ein paar Minuten nochmal pruefen."
