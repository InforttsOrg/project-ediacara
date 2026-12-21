#!/usr/bin/env bash
set -euo pipefail

: "${CLOUDFLARE_API_TOKEN:?CLOUDFLARE_API_TOKEN is required}"
: "${CLOUDFLARE_ACCOUNT_ID:?CLOUDFLARE_ACCOUNT_ID is required}"
: "${CLOUDFLARE_ZONE_ID:?CLOUDFLARE_ZONE_ID for infortts.site is required}"

api() {
  local method="$1" path="$2" body="${3:-}"
  if [[ -n "$body" ]]; then
    curl --fail-with-body --silent --show-error --request "$method" "https://api.cloudflare.com/client/v4${path}" \
      --header "Authorization: Bearer ${CLOUDFLARE_API_TOKEN}" --header "Content-Type: application/json" --data "$body"
  else
    curl --fail-with-body --silent --show-error --request "$method" "https://api.cloudflare.com/client/v4${path}" \
      --header "Authorization: Bearer ${CLOUDFLARE_API_TOKEN}"
  fi
}

ensure_domain() {
  local project="$1" hostname="$2" target="${1}.pages.dev"
  local domains_path="/accounts/${CLOUDFLARE_ACCOUNT_ID}/pages/projects/${project}/domains"
  local domains records ids id
  domains="$(api GET "$domains_path")"
  if ! jq -e --arg hostname "$hostname" 'any(.result[]; .name == $hostname)' <<<"$domains" >/dev/null; then
    api POST "$domains_path" "{\"name\":\"${hostname}\"}" >/dev/null
  fi
  records="$(api GET "/zones/${CLOUDFLARE_ZONE_ID}/dns_records?name=${hostname}")"
  if jq -e --arg target "$target" 'any(.result[]; .type == "CNAME" and .content == $target)' <<<"$records" >/dev/null; then return; fi
  ids="$(jq -r '.result[] | select(.type == "A" or .type == "AAAA" or .type == "CNAME") | .id' <<<"$records")"
  while IFS= read -r id; do [[ -z "$id" ]] || api DELETE "/zones/${CLOUDFLARE_ZONE_ID}/dns_records/${id}" >/dev/null; done <<<"$ids"
  api POST "/zones/${CLOUDFLARE_ZONE_ID}/dns_records" \
    "{\"type\":\"CNAME\",\"name\":\"${hostname}\",\"content\":\"${target}\",\"ttl\":1,\"proxied\":true}" >/dev/null
}

ensure_domain ediacara-public ediacara.infortts.site
ensure_domain ediacara-console console.ediacara.infortts.site
