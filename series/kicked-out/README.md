# Kicked Out — enter.system animated series

A small guy drops a dumbbell on the biggest guy in the gym's foot, gets a restraining order (500 ft), and since the big guy goes to every gym in town, he trains in Grandma's garage. Running gags: Grandma (deadpan, lawn chair, loud lemonade slurps), the rivalry, "Day N" signs. Ep. 2 cliffhanger: Tank is Grandma's other grandson. Ep. 3 cliffhanger: Grandma's sign, WINNER KEEPS THE GARAGE. Ep. 4 cliffhanger: a tie, and Grandma's arm-wrestling trophy. Ep. 5 cliffhanger: Grandma keeps the garage and drafts both boys as training partners for her senior championship, 5 a.m. Ep. 6 cliffhanger: the championship flyer; Grandma's first-round opponent is the only woman who ever beat her, Nana, Tank's other grandma. Ep. 7 cliffhanger: Grandma and Nana tie (they swap drinks, both say "Too sweet," and book a rematch), then the referee wakes up and reads the rule: in a tie, the corner men wrestle, Dez vs. Tank. Every episode ends with "FOLLOW FOR DAY N+1".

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
| 5 | 2026-12-26 19:30 ET | posts/2026-12-26/kicked-out-ep5.mp4 | Day 5 (Christmas Day): arm-wrestling tiebreaker. Dez uses both hands, then his feet; Tank wins with his pinky while eating a candy cane. Grandma beats Tank without putting her lemonade down, keeps the garage and drafts them both as training partners for the senior championship, 5 a.m. |
| 6 | 2026-12-27 19:30 ET | posts/2026-12-27/kicked-out-ep6.mp4 | Day 6 (5 a.m.): Grandma's training. She punches the bag Dez is holding (he lands in the neighbor's yard), lifts the bench with Tank (in pajamas, still bandaged) on it, whistles with a lemonade slurp, then reads the flyer: first round vs. Nana, the only woman who ever beat her, Tank's other grandma. |
| 7 | 2026-12-28 19:30 ET | posts/2026-12-28/kicked-out-ep7.mp4 | Day 7: the championship in the church-hall gym. Nana arrives in a matching lawn chair with her own sunglasses; Dez fans Grandma with a paper plate, Tank hides behind the snacks. A ten-minute standstill (the referee falls asleep), they swap drinks, "Too sweet," tie, handshake, rematch. The referee wakes up: in a tie, the corner men wrestle. |

Build note (cloud runs with Ubuntu ffmpeg 6.1): mux.sh's version gate and decoded-length check fail on 6.1, so Ep. 2 and Ep. 3 converted out/mix.wav to 16-bit and muxed with ffmpeg directly (loudnorm I=-14, TP=-1.5, libx264 crf 19, AAC 192k).

Ep. 4 note: imageio-ffmpeg's "7.0.2" binary is the same 6.1 shim here, so the direct ffmpeg mux is the dependable route.

## Look: back to the original style (Nahum, Dec 25 2026)
The series continues in its ORIGINAL look (Lemo-Opuscar Sci-Fi Sitcom Toon, coded, same cast.js/toon.js), built in this repo's episode folders. The Canva anime-style test (Ep. 4 alternate cut, which is what posted Dec 24) lives in series/kicked-out-extras/ and is not part of the episode chain; ignore it when looking for the newest episode. The anime look is reserved for a separate new series on its own channel.
Order of work (Nahum, Dec 24): script first, picture built to match the script, music added LAST once the whole cut is locked, so nothing is off.
