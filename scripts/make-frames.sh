#!/usr/bin/env bash
set -euo pipefail
if [ "$#" -ne 2 ]; then echo "Usage: bash scripts/make-frames.sh input.mp4 hero-king|cases-pawn|flag-wave"; exit 1; fi
input="$1"; name="$2"
case "$name" in hero-king) count=120;; cases-pawn|flag-wave) count=90;; *) exit 1;; esac
dir="public/frames/$name"; mkdir -p "$dir/mobile"
duration="$(ffprobe -v error -show_entries format=duration -of default=noprint_wrappers=1:nokey=1 "$input")"
for variant in desktop mobile; do
  if [ "$variant" = desktop ]; then n="$count"; width=1280; out="$dir"; else n=60; width=720; out="$dir/mobile"; fi
  rm -f "$out"/[0-9][0-9][0-9][0-9].webp "$out/manifest.json"
  fps="$(awk -v n="$n" -v d="$duration" 'BEGIN { print n/d }')"
  ffmpeg -hide_banner -loglevel error -y -i "$input" -vf "fps=$fps,scale=$width:-2,tpad=stop_mode=clone:stop_duration=1" -frames:v "$n" -c:v libwebp -quality 70 "$out/%04d.webp"
  actual="$(find "$out" -maxdepth 1 -name '[0-9][0-9][0-9][0-9].webp' | wc -l | tr -d ' ')"
  [ "$actual" = "$n" ] || { echo "Expected $n frames, got $actual"; exit 1; }
  printf '{"frames":%s}\n' "$n" > "$out/manifest.json"
done
