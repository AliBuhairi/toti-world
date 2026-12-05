# LG webOS TV test checklist

Record: TV model ______ webOS version ______ date ______ tester ______  Method: ☐ Web Browser app  ☐ packaged hosted app

Nothing below has been run on a physical TV yet. Do not claim compatibility until every "must" line passes.

| # | Check | Must | Result / notes |
|---|-------|------|----------------|
| 1 | App loads from LAN URL, home shows 8 tiles, no blank screen | ✔ | ☐ |
| 2 | Layout fills the screen (no cut-off, no scrollbars on home) at the TV's resolution | ✔ | ☐ |
| 3 | Arabic text renders (letters connected, vowel marks visible); Arabic title RTL | ✔ | ☐ |
| 4 | Remote arrows move the pink focus ring in the expected direction on home | ✔ | ☐ |
| 5 | OK/Enter opens a section; **Back** returns one level; Back on home does nothing harmful | ✔ | ☐ |
| 6 | Cards: next/prev/repeat reachable with arrows; focus ring visible from the couch | ✔ | ☐ |
| 7 | Arabic letter grid (28) navigable with arrows, scrolls into view | ✔ | ☐ |
| 8 | Each game playable to the result screen with remote only | ✔ | ☐ |
| 9 | Garden: OK on a flower releases a butterfly | | ☐ |
| 10 | Stories animate smoothly (no stutter) | | ☐ |
| 11 | Magic Remote pointer: hover/click works | | ☐ |
| 12 | PIN: number keys and on-screen keypad work; wrong PIN rejected | ✔ | ☐ |
| 13 | Screen-time limit shows the rest screen; parent can continue with PIN | ✔ | ☐ |
| 14 | Settings survive closing and reopening the browser (localStorage) | | ☐ |
| 15 | Does `speechSynthesis` exist? (Parent Area → audio status) Arabic voice? English voice? | info | ☐ |
| 16 | With a recorded clip in `audio/`, does it play on the TV? Format used: ______ | ✔ before release | ☐ |
| 17 | No request leaves the app (no ads/links) – check with the browser's inspector or router logs | ✔ | ☐ |

Fixes needed:
| 13 | Story autoplay: page reads aloud then turns by itself; Pause button works with the remote; story ends and returns to list | ✔ | ☐ |
| 14 | Photo pages (Toti's Album / Birthday) show the photo sharply, not cropped | | ☐ |
| 15 | Hosted launch: webOS package opens the hosted copy; with Wi-Fi off it opens the bundled copy | ✔ | ☐ |
| 16 | After pushing a new version, the TV shows it within ~30 min (or after relaunch) and only reloads from the home screen | ✔ | ☐ |
| 17 | Which voices exist (Settings > parent area): is there an Egyptian Arabic voice? Does it sound acceptable? | | ☐ |
