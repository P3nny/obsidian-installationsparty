#!/bin/bash
# Fragt die Keys fuer alle Plaetze ab (Eingabe unsichtbar) und startet die Plaetze neu. Leer lassen = nicht aendern.
cd "$(dirname "$0")" || exit 1; umask 077
printf '\e[?2004l'   # Einfuege-Markierungen des Terminals ausschalten
echo "Einfuegen: Strg+Umschalt+V oder Rechtsklick (Mac: Cmd+V), dann Enter. Strg+V allein geht im Terminal nicht."
for i in $(ls keys | sed -n "s/^u\([0-9]*\)\.env$/\1/p" | sort -n); do
  while :; do
    read -rsp "Key fuer u$i: " RAW; echo
    K=$(printf '%s' "$RAW" | sed -E $'s/\x1b\\[[0-9;?]*[A-Za-z~]//g' | LC_ALL=C tr -cd 'A-Za-z0-9_-')
    [ -z "$RAW" ] && { echo "  u$i unveraendert"; break; }
    case "$K" in *sk-ant-*) K="sk-ant-${K##*sk-ant-}";; esac
    case "$K" in
      "") echo "  Angekommen: kein Text. Bitte Strg+Umschalt+V benutzen. Nochmal."; continue;;
      sk-ant-admin*|sk-ant-oat*) echo "  Angekommen: ${K:0:12}..., das ist kein Key fuer Claude-Anfragen. Nochmal."; continue;;
      sk-ant-*) ;;
      *) echo "  Angekommen: ${#K} Zeichen, die nicht mit sk-ant- beginnen. Nochmal."; continue;;
    esac
    DOPPELT=""
    for ((j=1;j<i;j++)); do [ "$(cat keys/u$j.env 2>/dev/null)" = "ANTHROPIC_API_KEY=$K" ] && DOPPELT="u$j"; done
    [ -n "$DOPPELT" ] && { echo "  Das ist derselbe Key wie bei $DOPPELT. Bitte den Key fuer u$i neu kopieren. Nochmal."; continue; }
    # Key direkt bei Anthropic pruefen (Modell-Liste, kostet nichts); Key steht dabei nicht in der Prozessliste
    R=$(printf 'header = "x-api-key: %s"\n' "$K" | curl -s -m 15 -w '\n%{http_code}' -H 'anthropic-version: 2023-06-01' -K - https://api.anthropic.com/v1/models)
    C=${R##*$'\n'}
    if [ "$C" != 200 ]; then
      echo "  Anthropic lehnt den Key ab (Code $C): $(printf '%s' "$R" | grep -oE '"message": ?"[^"]*"' | head -1)"; echo "  Nicht gespeichert. Nochmal."; continue
    fi
    printf 'ANTHROPIC_API_KEY=%s\n' "$K" > keys/u$i.env; echo "  u$i gespeichert, Key funktioniert"
    [[ "$K" == sk-ant-usr* ]] && echo "  Hinweis: persoenlicher Key (${K:0:10}...). Besser einen ohne verknuepftes Konto verwenden."
    break
  done
done
unset K RAW R
[ "$(cat keys/u?.env | grep . | sort | uniq -d | wc -l)" = 0 ] || echo "ACHTUNG: Ein Key ist doppelt eingetragen."
docker compose up -d --pull never
