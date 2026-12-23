#!/usr/bin/env bash
# Builds the vault into a static site with Quartz.
# Run from anywhere: bash .publish/build.sh
# Output: .publish/public
set -euo pipefail

QUARTZ_VERSION="${QUARTZ_VERSION:-5.6.0}"
QUARTZ_REPO="https://github.com/jackyzha0/quartz.git"

site="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd -P)"
vault="$(cd "$site/.." && pwd -P)"
quartz="$site/.cache/quartz-$QUARTZ_VERSION"
output="$site/public"

# Quartz needs Node 22.22 or later
node -e '
  const [maj, min] = process.versions.node.split(".").map(Number)
  if (maj < 22 || (maj === 22 && min < 22)) {
    console.error(`Node ${process.versions.node} is too old: Quartz needs 22.22 or later`)
    process.exit(1)
  }
'

# Created and modified dates come from git history
if [ "$(git -C "$vault" rev-parse --is-shallow-repository 2>/dev/null || echo false)" = "true" ]; then
  git -C "$vault" fetch --quiet --unshallow || echo "Could not fetch full history: page dates may be off"
fi

if [ ! -f "$quartz/package.json" ]; then
  rm -rf "$quartz"
  git clone --quiet --depth 1 --branch "v$QUARTZ_VERSION" "$QUARTZ_REPO" "$quartz"
fi
(cd "$quartz" && npm ci --no-audit --no-fund)

# Home page listing the maps, written at build time so the vault itself stays unchanged
home="$vault/index.md"
if [ ! -e "$home" ]; then
  trap 'rm -f "$home"' EXIT
  {
    printf -- '---\ntitle: Notes\n---\n\n'
    printf 'Concept notes, grouped into maps by subject.\n\n## Maps\n\n'
    for map in "$vault"/maps/*.md; do
      name="$(basename "$map" .md)"
      [ "$name" = "Writing Guide" ] && continue
      printf -- '- [%s](maps/%s.md)\n' "$name" "${name// /%20}"
    done
  } > "$home"
fi

cd "$quartz"
npx quartz plugin install --config "$site/quartz.config.yaml"
rm -rf "$output"
npx quartz build --config "$site/quartz.config.yaml" --directory "$vault" --output "$output"

echo "Built $(find "$output" -type f | wc -l | tr -d ' ') files into $output"
