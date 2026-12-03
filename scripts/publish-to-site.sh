#!/usr/bin/env bash
# Copy the metro page's runtime files into the akshithbellare.com repo,
# where Netlify serves them at https://akshithbellare.com/bengalurumetro/.
# Usage: scripts/publish-to-site.sh [path-to-akshithbellare.com-repo]
set -euo pipefail

root="$(cd "$(dirname "$0")/.." && pwd)"
site="${1:-$root/../akshithbellare.com}"
dest="$site/client/public/bengalurumetro"

if [ ! -d "$site/client/public" ]; then
  echo "Website repo not found at $site" >&2
  exit 1
fi

python3 "$root/scripts/stamp-assets.py"

rm -rf "$dest"
mkdir -p "$dest"
for f in index.html metro.css metro.js network.js timetable.js timetable-data.js exits-data.js metro-icon.png; do
  cp "$root/$f" "$dest/$f"
done

echo "Copied to $dest"
