#!/bin/sh
# Renders each scene to public/diagrams as mp4 plus a poster of the last frame.
# Pass a name (one-person, system, sign-in) to render only that one.
# MANIM overrides the command, for example: MANIM=/path/to/.venv/bin/manim pnpm diagrams
set -eu
cd "$(dirname "$0")"
MANIM="${MANIM:-uvx --python 3.12 manim}"
OUT="$(mktemp -d)"; trap 'rm -rf "$OUT"' EXIT
for pair in OnePerson:one-person System:system SignIn:sign-in; do
  scene="${pair%%:*}"; name="${pair##*:}"
  [ $# -eq 0 ] || [ "$1" = "$name" ] || continue
  $MANIM render -v WARNING --progress_bar none -r 1280,720 --fps 30 --media_dir "$OUT" -o "$name" scenes.py "$scene"
  mp4="$(find "$OUT/videos" -name "$name.mp4" | head -1)"
  ffmpeg -v error -y -i "$mp4" -c:v libx264 -crf 24 -pix_fmt yuv420p -movflags +faststart "../public/diagrams/$name.mp4"
  ffmpeg -v error -y -sseof -0.2 -i "$mp4" -update 1 "../public/diagrams/$name.png"
done
