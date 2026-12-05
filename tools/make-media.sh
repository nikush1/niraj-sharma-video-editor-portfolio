#!/bin/bash
# Turns source videos into the files the site plays (no YouTube):
#   media/<id>.mp4       the edit people watch in the player (short-form: the whole video; long-form: a highlight)
#   media/<id>-loop.mp4  a 4-second silent clip that loops on the tile while it is on screen
# Usage:  bash tools/make-media.sh "/path/to/source/folder"     (source files are named <id>.mp4)
# Re-running skips files that already exist; delete a file in media/ to rebuild it.
set -u
SRC="${1:-/Users/apple/Niraj AI/portfolio_media_src}"
OUT="$(cd "$(dirname "$0")/.." && pwd)/media"
mkdir -p "$OUT"

# long-form: where the highlight starts and how long it runs (seconds); change these to pick other moments
LONG_IDS="HTPKNvnLcF8 ZvZzvUsiP1o mXu6Hybmy3U qJqqkw1suTk"
hl_start() { case "$1" in HTPKNvnLcF8) echo 0;; ZvZzvUsiP1o) echo 0;; mXu6Hybmy3U) echo 0;; qJqqkw1suTk) echo 0;; *) echo 0;; esac; }
HL_LEN=75
# where each 4-second loop starts (default 1 s in, so it opens on the hook)
loop_start() { case "$1" in HTPKNvnLcF8|ZvZzvUsiP1o|mXu6Hybmy3U) echo 20;; qJqqkw1suTk) echo 30;; *) echo 1;; esac; }

for f in "$SRC"/*.mp4; do
  id="$(basename "$f" .mp4)"
  is_long=0; for l in $LONG_IDS; do [ "$id" = "$l" ] && is_long=1; done
  full="$OUT/$id.mp4"; loop="$OUT/$id-loop.mp4"
  if [ ! -s "$full" ]; then
    if [ $is_long = 1 ]; then
      ffmpeg -nostdin -loglevel error -y -ss "$(hl_start "$id")" -t $HL_LEN -i "$f" \
        -vf "scale='min(1280,iw)':-2,fade=t=out:st=$((HL_LEN-1)):d=1" -af "afade=t=out:st=$((HL_LEN-1)):d=1" \
        -c:v libx264 -preset slow -crf 25 -maxrate 2500k -bufsize 5000k -pix_fmt yuv420p -c:a aac -b:a 112k -movflags +faststart "$full"
    else
      ffmpeg -nostdin -loglevel error -y -i "$f" -vf "scale='min(720,iw)':-2" \
        -c:v libx264 -preset slow -crf 25 -maxrate 1800k -bufsize 3600k -pix_fmt yuv420p -c:a aac -b:a 112k -movflags +faststart "$full"
    fi
  fi
  if [ ! -s "$loop" ]; then
    w=360; [ $is_long = 1 ] && w=640
    ffmpeg -nostdin -loglevel error -y -ss "$(loop_start "$id")" -t 4 -i "$f" -an \
      -vf "scale='min($w,iw)':-2,fps=30" -c:v libx264 -preset slow -crf 29 -pix_fmt yuv420p -movflags +faststart "$loop"
  fi
  printf '%-14s full %6s  loop %6s\n' "$id" "$(du -h "$full" | cut -f1)" "$(du -h "$loop" | cut -f1)"
done
echo "media total: $(du -sh "$OUT" | cut -f1)"
