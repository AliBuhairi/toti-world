# CLAUDE.md – notes for continuing TOTI WORLD

Educational web app for a toddler girl (2y8m). Arabic RTL + English LTR. Static site, no build, no deps. Read `README.md` first.

## Hard rules (from the project brief – never break these)
* Never present synthetic/placeholder audio as human audio. Every speaker button without a recording keeps the "Placeholder voice" tag.
* Never claim LG TV compatibility until tested on a physical TV (`docs/TV-TEST-CHECKLIST.md`).
* No ads, no external links/video/YouTube, no social, chat, purchases, camera or microphone, no autoplay video. Keep the CSP in `index.html` (`connect-src 'self'` only for its own `version.json` update check; no external hosts). Stories auto-advance but each story is finite and ends; no endless autoplay. Before deploying run `node tools/release.js` (stamps `version.json` + `sw.js`); `.github/workflows/pages.yml` does it on push. Family photos are private and are not part of this public repository.
* Child screens: large buttons, minimal text, short activities, gentle feedback (never punish wrong answers).
* Keep old-browser compatibility (LG webOS 4+/Chromium 53+): ES6 only (no async/await, optional chaining, object spread), flexbox only (no CSS grid, `gap`, `clamp`, `inset`, `aspect-ratio`), sizes in `rem`.

## Conventions
* Namespace `window.TALIA`; scripts are loaded in order from `index.html` (no modules).
* Screens: `TALIA.screens.<name> = { render(params, ctl) → element }`; navigate with `TALIA.router.go(name, params)`. `ctl.later()` / `ctl.on()` are auto-cleaned on leave; `ctl.onBack` can intercept Back.
* Content lives in `js/content/<section>.js`; schema in `js/content/registry.js`. Audio clip key = `<lang>/<sectionId>_<itemId>`.
* All focusable things are real `<button>`s (or `tabindex=0`) so spatial navigation in `js/core/nav.js` finds them. Mark the first target with `data-autofocus`.
* UI strings go in `js/core/strings.js` as `{ar, en}`.
* Icons are code-drawn SVG in `js/art/`; register with `TALIA.art.register(name, fn[, viewBox])`.

## Commands
`node tools/check.js` (content), `node tools/smoke-test.js` (needs playwright; full click-through + screenshots), `node tools/serve.js`, `node tools/audio-checklist.js`, `node tools/make-manifest.js`.
Run check + smoke test after every change.

## Next steps (priority order)
1. Human audio recordings + native-speaker review of Arabic. 2. Real LG webOS test. 3. Service worker/PWA. 4. More content and polish (see README roadmap).
