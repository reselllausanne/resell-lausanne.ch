#!/usr/bin/env bash
# Vérification 3 « zéro site » : DNS + HTTP sur les variantes évidentes du nom de domaine.
# Usage : bash scripts/verify-dns.sh > verification/dns-$(date -u +%F).txt
# Lecture seule : aucune réservation de domaine, aucun contact.
set -u
ROOTS="cubalibre cuba-libre cubalibrelausanne cuba-libre-lausanne cubalibre-lausanne barcubalibre bar-cuba-libre cubalibrebar cuba-libre-bar cubalibrerestaurant cuba-libre-restaurant restaurantcubalibre restaurant-cuba-libre cubalibrerestolausanne cubalibre-resto cafecubalibre lausannecubalibre cubalibre1005 cubalibreflon cubalibretunnel cubalibre-tunnel cubalibreresto"
echo "# verify-dns.sh  $(date -u +%FT%TZ)  resolveur 8.8.8.8"
for r in $ROOTS; do
  for tld in ch com swiss; do
    d="$r.$tld"
    rawa=$(dig +short +time=4 +tries=2 @8.8.8.8 A "$d")
    rawns=$(dig +short +time=4 +tries=2 @8.8.8.8 NS "$d")
    if printf '%s%s' "$rawa" "$rawns" | grep -q '^;;'; then echo "$d | timeout du résolveur (à rejouer)"; continue; fi
    a=$(printf '%s' "$rawa" | tr '\n' ' ')
    ns=$(printf '%s' "$rawns" | tr '\n' ' ')
    if [ -z "$a" ] && [ -z "$ns" ]; then echo "$d | libre (ni A ni NS)"; continue; fi
    code=$(curl -s -o /dev/null -m 8 -L -A 'Mozilla/5.0 (verif-zero-site)' -w '%{http_code} -> %{url_effective}' "http://$d/" 2>/dev/null || echo "curl KO")
    title=$(curl -s -m 8 -L -A 'Mozilla/5.0 (verif-zero-site)' "http://$d/" 2>/dev/null | tr '\n' ' ' | grep -oi '<title>[^<]*' | head -1 | cut -c8-90)
    echo "$d | A=[${a}] NS=[${ns}] | HTTP $code | titre: ${title:-n/a}"
  done
done
