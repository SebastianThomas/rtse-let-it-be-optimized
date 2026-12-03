#!/usr/bin/env bash
set -euo pipefail

repository=${1#ghcr.io/}
digest=${2:-}
response=$(mktemp)
trap 'rm -f "$response"' EXIT

status=$(curl -q -sS --retry 2 --max-time 10 --get -o "$response" -w '%{http_code}' \
  --data-urlencode 'service=ghcr.io' \
  --data-urlencode "scope=repository:$repository:pull" \
  https://ghcr.io/token)

case "$status" in
  401|403|404) exit 0 ;;
  200) token=$(jq -er '.token | select(type == "string" and length > 0)' "$response") ;;
  *)
    echo "::error::Could not check ghcr.io/$repository. The token endpoint returned HTTP $status."
    exit 1
    ;;
esac

# Before publishing, check the package. After publishing, check the exact digest.
resource='tags/list?n=1'
if [ -n "$digest" ]; then
  resource="manifests/$digest"
fi
status=$(curl -q -sS --retry 2 --max-time 10 -o /dev/null -w '%{http_code}' \
  --header "Authorization: Bearer $token" \
  --header 'Accept: application/vnd.oci.image.index.v1+json, application/vnd.docker.distribution.manifest.list.v2+json, application/vnd.oci.image.manifest.v1+json, application/vnd.docker.distribution.manifest.v2+json' \
  "https://ghcr.io/v2/$repository/$resource")

case "$status" in
  401|403|404) ;;
  200)
    echo "::error::GHCR served $resource for ghcr.io/$repository without credentials. Use a fresh private package for presenter releases."
    exit 1
    ;;
  *)
    echo "::error::Could not check ghcr.io/$repository/$resource. GHCR returned HTTP $status."
    exit 1
    ;;
esac
