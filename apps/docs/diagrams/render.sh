#!/bin/sh
# Renders each scene to public/diagrams/es and public/diagrams/en as mp4 plus a poster of the last frame.
# Pass a name (one-person, system, sign-in) to render only that one.
# DOCS_LANG=es (or en) renders only that language.
# MANIM overrides the command, for example: MANIM=/path/to/.venv/bin/manim pnpm diagrams
set -eu
cd "$(dirname "$0")"
MANIM="${MANIM:-uvx --python 3.14 manim}"
OUT="$(mktemp -d)"; trap 'rm -rf "$OUT"' EXIT
for lang in ${DOCS_LANG:-es en}; do
export DOCS_LANG="$lang"; mkdir -p "../public/diagrams/$lang"
for pair in OnePerson:one-person System:system SignIn:sign-in; do
  scene="${pair%%:*}"; name="${pair##*:}"
  [ $# -eq 0 ] || [ "$1" = "$name" ] || continue
  $MANIM render -v WARNING --progress_bar none -r 1280,720 --fps 30 --media_dir "$OUT/$lang" -o "$name" scenes.py "$scene"
  mp4="$(find "$OUT/$lang/videos" -name "$name.mp4" | head -1)"
  ffmpeg -v error -y -i "$mp4" -c:v libx264 -crf 24 -pix_fmt yuv420p -movflags +faststart "../public/diagrams/$lang/$name.mp4"
  ffmpeg -v error -y -sseof -0.2 -i "$mp4" -update 1 "../public/diagrams/$lang/$name.png"
done
done
