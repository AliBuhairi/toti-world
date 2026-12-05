# TOTI WORLD – عالم توتي

A bilingual (Arabic RTL / English LTR) educational web app for a toddler girl (2 years 8 months).
Plain HTML/CSS/JS: **no build step, no dependencies, and no calls to anything except its own files** (the only request it makes is checking its own `version.json` for updates). Works on phones, tablets and big TVs.

> **Status: MVP v0.2.** Tested in desktop Chrome (headless, automated) at 1920×1080, 1280×720 and 390×844.
> **It has NOT been tested on a physical LG TV and must not be described as LG-compatible until it has.**
> **It has NO human-recorded audio yet.** See "Audio" below.


## الدليل بالعربية – ما الجديد في الإصدار 0.2

**قصص توتي:** قصتا «ألبوم توتي» و«عيد ميلاد توتي» برسوم متحركة. صور العائلة خاصة ولا تُنشر في هذا المستودع العام.

**تشغيل القصص تلقائيًا:** عند فتح قصة تُقرأ الصفحة بصوت عالٍ ثم تنتقل الصفحة التالية وحدها بعد 4 ثوانٍ تقريبًا، وتنتهي القصة بنجمة ثم يعود التطبيق لقائمة القصص (قصة واحدة محدودة، لا تشغيل متواصل بلا نهاية). زر ⏸ يوقف ويستأنف. يمكن للأهل إيقاف الميزة من لوحة الأهل («تشغيل القصص تلقائيًا»).

**صوت طفلة مصرية:** التطبيق لا يستطيع صنع صوت طفلة حقيقي بنفسه. الحالة الآن: إن وُجد على الجهاز صوت `ar-EG` استخدمه بنبرة عالية وبطيئة كصوت مؤقت (يبقى وسم «صوت مؤقت»). لصوت حقيقي: شغّلي `node tools/record-server.js` وافتحي http://localhost:8090 على كمبيوتر به ميكروفون، وسجّلي كل جملة بصوت طفلة أو أم مصرية هادئة؛ تُحفظ الملفات في `audio/` ويتحدّث `audio/manifest.js` تلقائيًا ويختفي وسم «مؤقت» لكل جملة مسجّلة.

**التلفزيون والتحديث التلقائي:**
1. انشري المشروع على GitHub (فرع `main`) وفعّلي Pages: Settings ← Pages ← Source: GitHub Actions. ملف `.github/workflows/pages.yml` ينشر النسخة تلقائيًا عند كل تعديل ويختم رقم إصدار جديد.
2. على التلفزيون: افتحي عنوان Pages في متصفح LG، أو ثبّتي حزمة التطبيق: ضعي عنوان Pages في `webos/config.js`، ثم `node tools/package-webos.js` ثم `ares-package webos-build` وثبّتيها بوضع المطوّر (LG Developer Mode). الحزمة تفتح النسخة المستضافة (فتصلها كل التحديثات) وتعود لنسخة داخلية إن انقطع الإنترنت.
3. كل تعديل جديد (مثلاً من Claude Code ثم `git push`) يصل التلفزيون وحده: التطبيق يفحص `version.json` عند التشغيل وكل نصف ساعة ويعيد تحميل نفسه وهو في الشاشة الرئيسية فقط.
> لم يُختبر شيء من هذا على تلفزيون LG حقيقي بعد، فلا يُعتبر متوافقًا قبل إتمام `docs/TV-TEST-CHECKLIST.md`.

## What's inside

| # | Section | What the child does |
|---|---------|---------------------|
| 1 | Animal World (عالم الحيوانات) | Cat, dog, rabbit, lion, elephant, bird – one big card at a time, Arabic + English |
| 2 | Colors World (عالم الألوان) | Six colors on cards, plus the *Find the Color* game |
| 3 | Toti's Garden (حديقة توتي) | Tap flowers to make them bloom and release butterflies; word cards for 11 garden things |
| 4 | Arabic Letters (الحروف العربية) | 28 letters, each with a picture word, name, sound hint and a tip for hard letters |
| 5 | English ABC | 26 letters with picture word, letter name, phonic sound and Arabic translation |
| 6 | Everyday Words (كلمات يومية) | Food, family, toys, body, my things (28 words) |
| 7 | Cartoon Stories (قصص كرتونية) | 5 short stories: 2 starring Toti's own photos + 3 animated cartoons; they read aloud and turn pages by themselves (pause button) |
| 8 | Learning Games (ألعاب التعلم) | Find the Color / Shape / Animal, Let's Count (1–5), Match Pairs |

Also: Toti (original cartoon girl) and Mimi (original kitten) mascots, stars + 12 collectable stickers,
a PIN-protected **Parent Area** (section on/off, daily screen-time limit, progress, safety summary), and a rest screen when the daily limit is reached.

## Run it

```bash
# Option A – just open index.html in a browser (works from file://)
# Option B – local server (needed to test on a TV or phone over Wi-Fi)
node tools/serve.js          # prints http://<your-LAN-ip>:8080
# Option C – any static server:  python3 -m http.server 8080
```

Dev checks (optional):

```bash
node tools/check.js                      # validates content: texts, art names, unique ids
node tools/audio-checklist.js            # lists all 232 clips that can be recorded
npm i -D playwright && npx playwright install chromium
NODE_PATH=$(npm root) node tools/smoke-test.js [/path/to/chrome]   # full click-through test, screenshots in /tmp/talia-shots
```

## Controls

* **Touch / mouse / LG Magic Remote pointer:** tap.
* **Keyboard & TV remote:** arrow keys move a big pink focus ring (spatial navigation, `js/core/nav.js`), **Enter/OK** selects,
  **Back** (webOS `461`, Esc, Backspace) goes up one screen. On the PIN screen number keys type digits and Backspace deletes.
* Language: button on the home screen (or Parent Area). Direction switches RTL/LTR automatically.

## Parent Area

Lock icon on the home screen → PIN. First use asks you to create a 4-digit PIN (stored only on this device, salted + hashed;
this is a *parent gate*, not strong security). Inside: progress & 7-day screen time, section switches, daily limit
(none/15/20/30/45/60 min, default 30) with "+10 min today", language, voice/effects switches, audio status, change PIN, reset progress.

Safety is built in and **cannot be switched off**: no ads, no external links (a Content-Security-Policy in `index.html` blocks every
outside request and any link click is cancelled), no YouTube/video, no purchases, chat or social media, no camera or microphone access,
no autoplay video (stories are finite: they auto-read and auto-turn pages, then stop). Progress stays in the browser's `localStorage`.

## Audio – read this

The app never pretends. Every spoken word follows this order (`js/core/voice.js`):

1. **Human recording** listed in `audio/manifest.js` → plays it.
2. Otherwise the **device's text-to-speech voice** (browser `speechSynthesis`). This is a *placeholder*: its Arabic may not be correct
   Modern Standard Arabic, and many TV browsers (including, likely, LG webOS) have no TTS voice at all.
3. Otherwise **silence** (speaker shows a muted icon).

Every speaker button without a recording carries a small yellow dashed **"Placeholder voice / صوت مؤقت"** tag
(or "No sound" when the device has nothing). The Parent Area shows "recordings: 0 / 232" and which TTS voices exist.
The tag can be hidden by a parent once recordings are in place.

**To add real voices:** 1) `node tools/audio-checklist.js` → 232 clips with exact text.
2) Record each as `audio/<lang>/<id>.mp3` (e.g. `audio/ar/animals_cat.mp3`). 3) `node tools/make-manifest.js`. 4) Reload.
Recorded clips automatically lose the placeholder tag. Details: `audio/README.md`.
Pronunciation hints on the cards (e.g. "haa", "like th in think") are guidance for the parent; they are not audio.

## Deploy

It is a static folder; deploy the folder as-is (exclude `tools/`, `docs/` if you like).

* **GitHub Pages / Netlify / Cloudflare Pages / Firebase Hosting:** point to the repo root, no build command.
* **Home network:** `node tools/serve.js` on a laptop/Raspberry Pi; open the printed LAN URL on the TV.
* Serve over **HTTPS** if you can (speech synthesis and audio autoplay behave better), but plain HTTP on a LAN works.
* **Automatic updates + offline copy:** `sw.js` + `js/core/update.js` (network first, cache fallback). Run `node tools/release.js` before deploying (the GitHub workflow in `.github/workflows/pages.yml` does it on every push). Needs http(s), not file://.

## LG webOS TV testing (not done yet)

The code is written for older Chromium (no CSS grid/gap/clamp, no optional chaining or async/await, `rem`-scaled layout, focus ring
and spatial navigation built in). That is *preparation*, not proof. To test:

1. **Quickest:** host on your LAN (`node tools/serve.js`), open the **Web Browser** app on the TV, type the URL.
2. **Better:** enable the TV's **Developer Mode** (LG Developer app + key server), install the `ares-*` CLI from LG webOS TV
   developer site, wrap this folder as a *hosted web app* (`appinfo.json` + `index.html`, `ares-package`, `ares-install`, `ares-launch`).
   A packaged app also gives you the real Back key (`461`) and Magic Remote behaviour.
3. Walk through `docs/TV-TEST-CHECKLIST.md` and record results (model, webOS version, pass/fail).
4. Only after it passes on a real TV, update this README's status line.

Known unknowns on TV: Arabic font availability, speechSynthesis presence, `localStorage` persistence, performance of the animations.

## Project map (for future work / Claude Code)

```
index.html            entry, CSP, script order
css/style.css         all styles (rem-based, flexbox only)
js/core/              util, store, progress (stars, screen-time), strings (UI text), i18n, voice (audio + sfx), nav (remote), router
js/art/               icons.js (~90 SVG icons), people.js, mascot.js (Toti, Mimi)
js/content/           ONE FILE PER SECTION – add/edit learning content here (see registry.js header for the schema)
js/ui/components.js   buttons, speaker button (placeholder tag), tiles, topbar, celebration, rewards
js/screens/           home, cards (word viewer), menus (grids, garden, lists, stickers), stories, games, pin, parent, rest
audio/                manifest.js + ar/ en/ folders for recordings
tools/                serve, check, audio-checklist, make-manifest, smoke-test, release (version stamp), record-server (voice recorder), package-webos
webos/                LG webOS launcher package files (appinfo.json, config.js = hosted address)
(family photos stay private and are not published)
docs/                 TV test checklist
```

Add a word: append an item to the section file in `js/content/` (needs `id`, `ar`, `en`, `art`). Add a picture: add a function to
`js/art/icons.js`. Add a story: add an entry with pages/scenes in `js/content/stories.js`. Run `node tools/check.js`.

## Roadmap / not done

* Human-recorded audio for all 232 clips (**highest priority**); native-speaker review of Arabic text and diacritics.
* Real-device LG webOS test and fixes; test on other TVs/tablets.
* Installable PWA manifest (offline support + auto-update already exist).
* More content: more animals/words, number & shape cards, more stories, daily goals, sticker album screen polish.
* Optional: drag-and-drop games for older toddlers, parent-selectable "learning language" separate from UI language.
* Accessibility review (focus order on Parent Area, reduced-motion toggle in settings, bigger touch targets audit).
* Illustrations are simple original vector art; commissioning a professional illustrator would raise quality.
