#!/usr/bin/env bash
# Recorta as miniaturas das capas fotográficas:
#   public/img/blog/<slug>.jpg      1200x630 (hero do artigo + og:image)
#   public/img/blog/<slug>-sm.jpg    600x315 (cards do índice)
#
# As capas cheias são fotografias. Este script só regenera as -sm a partir das masters.
#
# Requer: sips (macOS).
# Uso: bash scripts/generate_blog_covers.sh
set -euo pipefail

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
OUT="$ROOT/public/img/blog"

shopt -s nullglob
found=0
for master in "$OUT"/*.jpg; do
  base="$(basename "$master")"
  case "$base" in
    *-sm.jpg) continue ;;
  esac
  slug="${base%.jpg}"
  sips -z 315 600 "$master" --out "$OUT/${slug}-sm.jpg" >/dev/null
  printf "  %-42s %sKB (+sm)\n" "$base" "$(( $(wc -c < "$master") / 1024 ))"
  found=1
done

if [[ "$found" -eq 0 ]]; then
  echo "nenhuma capa em $OUT" >&2
  exit 1
fi

echo "→ miniaturas em public/img/blog"
