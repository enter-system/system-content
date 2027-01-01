#!/bin/sh
# One-command build: voice post -> events -> picture -> mix -> master.  LIB = the Lemo-Opuscar library folder.
# Ep. 11: lines voiced with core/tts/tts.py (Kokoro am_puck) into out/raw/<id>.wav first (or Nahum's recordings, same names).
set -e
HERE=$(cd "$(dirname "$0")" && pwd)
LIB=${LIB:-$(cd "$HERE/../.." && pwd)}
export LIB
[ -f "$LIB/core/render/video.mjs" ] || { echo "set LIB to the library folder"; exit 1; }
cd "$LIB"
[ -f "$HERE/out/raw/ep11-l1.wav" ] || "$LIB/.venv/bin/python" core/tts/tts.py "$HERE/lines.json" "$HERE/out/raw"
"$LIB/.venv/bin/python" "$HERE/voice.py"
node core/render/events.mjs "$HERE" --size 1080x1920
node core/render/video.mjs "$HERE" --fps 24 --size 1080x1920 --workers 2 --out "$HERE/out/video.mp4"
"$LIB/.venv/bin/python" "$HERE/mix.py"
# mux.sh needs ffmpeg 7; on ffmpeg 6.1 mux directly (README build note)
if sh core/render/mux.sh "$HERE/out/video.mp4" "$HERE/out/mix.wav" "$HERE/kicked-out-ep11.mp4" 24 0; then :; else
  ffmpeg -y -loglevel error -i "$HERE/out/mix.wav" -c:a pcm_s16le "$HERE/out/mix16.wav"
  ffmpeg -y -loglevel error -i "$HERE/out/video.mp4" -i "$HERE/out/mix16.wav" -map 0:v -map 1:a -c:v libx264 -crf 19 -preset medium -pix_fmt yuv420p \
    -af loudnorm=I=-14:TP=-1.5:LRA=11 -c:a aac -b:a 192k -ar 48000 -shortest -movflags +faststart "$HERE/kicked-out-ep11.mp4"
fi
