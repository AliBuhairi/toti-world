# Recorded audio

Currently **no recordings** exist. Until they do, the app uses the device's synthetic voice and labels it "Placeholder voice".

## Recording guide

* `node tools/audio-checklist.js` lists every clip with its exact text (214 today). `--csv` exports a spreadsheet.
* One file per clip, named by its key: `audio/ar/animals_cat.mp3`, `audio/en/animals_cat.mp3`, `audio/ar/story_carrot_p2.mp3`, `audio/ar/praise_1.mp3`.
* Formats: `.mp3` (best support), `.ogg`, `.m4a`, `.wav`. Mono, 44.1 kHz, ~64–96 kbps is plenty. Short clips, no long silence at the ends.
* **Arabic:** record in clear Modern Standard Arabic following the vowel marks shown in the checklist; letters are "letter name, then word" (e.g. «أَلِف. أَرْنَب»).
  Please have a native speaker review the text first.
* **English:** clear, slow, friendly voice; letters are "Letter. Word" (e.g. "A. Apple").
* Then run `node tools/make-manifest.js`. It lists only files that exist and warns about misspelled names.

Recorded clips lose the "placeholder voice" tag automatically.

## Easiest way to record (Egyptian child-friendly voice)

Run `node tools/record-server.js`, open http://localhost:8090 on a computer with a microphone, and record each line (a gentle Egyptian girl's or mother's voice). Each saved clip goes to `audio/<lang>/…wav` and `audio/manifest.js` is rebuilt automatically. The recorder is a parent tool only: the child's app never uses the microphone.
Until clips are recorded, the app uses the device's synthetic voice (Egyptian Arabic `ar-EG` if the device has one, pitched up) and keeps the "Placeholder voice" tag.
