# Kicked Out — enter.system animated series

A small guy drops a dumbbell on the biggest guy in the gym's foot, gets a restraining order (500 ft), and since the big guy goes to every gym in town, he trains in Grandma's garage. Running gags: Grandma (deadpan, lawn chair, loud lemonade slurps), the rivalry, "Day N" signs. Ep. 2 cliffhanger: Tank is Grandma's other grandson. Ep. 3 cliffhanger: Grandma's sign, WINNER KEEPS THE GARAGE. Ep. 4 cliffhanger: a tie, and Grandma's arm-wrestling trophy. Every episode ends with "FOLLOW FOR DAY N+1".

- Look: Lemo-Opuscar "Sci-Fi Sitcom Toon" (no sci-fi), vertical 1080x1920, 24 fps, ~28 s.
- Cast: Dez (small, oversized BEAST tee, huge red headband), Tank (huge, tiny head, tiny pink fanny pack), Grandma.
- Voice: Nahum will record his own voice lines (one file per line, named l1, l2… in the Drive folder "enter.system voice"). Until he does, Kokoro am_puck (offline TTS) stands in.
- Build: clone github.com/lemomo-ai/lemo-opuscar, copy an episode folder to films/<name>/ in it, run `sh plugin/skills/lemo-opuscar/scripts/setup.sh deps voice`, put the TTS or his recordings in out/raw/<id>.wav, then `sh films/<name>/build.sh`.

| Ep | Posted | File | Story |
|---|---|---|---|
| 1 | 2026-12-21 19:30 ET | posts/2026-12-21/kicked-out-ep1.mp4 | Day 1: dumbbell on Tank's foot, restraining order, Grandma's garage. |
| 2 | 2026-12-22 19:30 ET | posts/2026-12-22/kicked-out-ep2.mp4 | Day 2: paint cans → tire → Grandma's lawnmower (it starts). Doorbell: it's Tank. "Hi, Grandma." |
| 3 | 2026-12-23 19:30 ET | posts/2026-12-23/kicked-out-ep3.mp4 | Day 3: Tank is Dez's cousin. 500 ft order, 20 ft garage, so Grandma chalks a line. Push-up war: 10 vs 20, then 50 vs 50 with Grandma (and her lawn chair) on Tank's back. Her sign: WINNER KEEPS THE GARAGE. |
| 4 | 2026-12-24 19:30 ET | posts/2026-12-24/kicked-out-ep4-anime.mp4 (first episode in the new anime-style look; replaced the old cartoon cut, which never posted) | Day 4 (Christmas Eve): the contest for the garage. Groceries (Tank carries the whole store), snow (he clears the whole street), the tree (wedged in the garage door). Grandma calls a tie, then pulls out her arm-wrestling trophy. |

Build note (cloud runs with Ubuntu ffmpeg 6.1): mux.sh's version gate and decoded-length check fail on 6.1, so Ep. 2 and Ep. 3 converted out/mix.wav to 16-bit and muxed with ffmpeg directly (loudnorm I=-14, TP=-1.5, libx264 crf 19, AAC 192k).

Ep. 4 note: imageio-ffmpeg's "7.0.2" binary is the same 6.1 shim here, so the direct ffmpeg mux is the dependable route.

## Art style from Ep. 4 on (Nahum, Dec 24 2026): anime-style adult TV comedy look, made in Canva
For the rest of the series, every episode uses this look, made with Canva (create-video, engine h3max, style "anime"), never the old coded cartoon look.
- Look: early-2000s American adult animated comedy in a Japanese anime style: thin even black outlines, flat cel colors with one hard-edged shadow tone, thick black upper eyelids angled toward the nose, big brown irises, low pinched scowl brows, nostrils only, small flat mouths, muted earthy palette, painted backgrounds, golden-hour or dusk light. Our own characters only; never copy any existing show's characters, and never name a show in prompts.
- Character sheets (Canva media ids, pass as canva_asset references): Dez MAHep8IGAXA, Tank MAHep8nyGTI, Grandma Pearl MAHep6f7vis.
- Format (like the reference channel): 1080x1920, 24 fps, a bold white hook bar at the top on a dark crumpled-paper background, the scene in a middle band, one-word white captions, "FOLLOW FOR DAY N+1" at the end, an original lo-fi hip-hop bed that cuts to silence before punchlines.
- Shooting: one Canva clip per camera setup (each character's close-ups with their own lines, plus a silent wide/over-the-shoulder clip), then cut shot/reverse-shot on the dialogue, about every 2 seconds. Characters never look into the lens.
- Limit: this workspace can't download from media.canva.com, so Nahum downloads the clips and attaches them in chat (or allows media.canva.com in Settings > Capabilities).
