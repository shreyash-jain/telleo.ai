# Real call recordings (`/call-recordings/`, home page `#real-calls`)

Turns real production AI calls into redacted website recordings with synced transcripts.
Every spoken name, email address and phone number is replaced by a beep; long silences are shortened.

**Privacy first.** The raw MP3s and the `tx/`, `seg/`, `out/*.json` working files contain personal data
(they are git-ignored). Only `public/recordings/*.mp3` and the generated `src/content/realCalls.ts` are committed,
and `emit.py` refuses to write a transcript line that still looks like a name, email or number. Put the names heard on the calls in `pii_terms.txt` next to the scripts, one per line; it is gitignored, so they never reach the repo.

Run from a scratch folder (not inside the repo), with Python 3, `numpy` and `imageio-ffmpeg`. Gemini calls use
`GEMINI_API_KEY` from `Vacademy_Backend/vacademy_platform/ai_service/.env.stage`.

1. Put the source recordings in `src/` as `<id>_*.mp3` (stereo Plivo recordings: left = caller, right = agent).
2. `python -I transcribe.py tx src/*.mp3`: whole-call transcript, summary and a first PII list (context only).
3. `python -I segtx.py <id> ...`: splits each side into utterances and transcribes each clip with tight PII spans.
4. Add the call to `calls.json` (`keep` ranges for excerpts, `mute` for extra windows `[channel, start, end, why]`,
   `textFix`, `dropTurns`, `turnsFrom: "tx"` when the caller line is too noisy to segment), then
   `python -I build.py [slug]`.
5. **Audit, twice, before publishing:** `python -I verify.py out/*.mp3` (lists anything personal still audible),
   then `python -I transcribe.py verify_tx out/*.mp3` and search those transcripts for the known names, emails and
   digits. Widen a `mute` window and rebuild until both are clean. (A transcriber sometimes "hears" invented details
   inside a beep; check the energy in that span is beep-only before dismissing it.)
6. Describe the call in `meta.json` (title, languages, outcome, summary, edits, key moments), then
   `python -I emit.py <path-to-telleo.ai>` to copy the MP3s and write `src/content/realCalls.ts`.

Rules for what may be published are in `docs/PRODUCT_FACTS.md` section 14.
