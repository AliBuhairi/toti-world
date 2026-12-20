#!/usr/bin/env node
/* End-to-end smoke test with Playwright (dev-only, not needed to run the app).
 *   NODE_PATH=$(npm root -g) node tools/smoke-test.js [chrome-path]
 * Walks every section by pointer AND by keyboard, plays the games, creates a PIN, uses the parent area,
 * and fails on any console error. Screenshots go to /tmp/talia-shots. */
const path = require('path');
const fs = require('fs');
const { chromium } = require('playwright');
const url = 'file://' + path.resolve(__dirname, '..', 'index.html');
const out = '/tmp/talia-shots';
fs.mkdirSync(out, { recursive: true });
let failures = 0;
const ok = (c, m) => { if (!c) { failures++; console.log('  FAIL: ' + m); } else console.log('  ok:   ' + m); };

(async () => {
  const browser = await chromium.launch({ executablePath: process.argv[2] || undefined, args: ['--no-sandbox'] });
  const errors = [];
  async function open(w, h, lang) {
    const ctx = await browser.newContext({ viewport: { width: w, height: h } });
    const page = await ctx.newPage();
    page.on('pageerror', e => errors.push('pageerror: ' + e.message));
    page.on('console', m => { if (m.type() === 'error') errors.push('console: ' + m.text()); });
    await page.addInitScript(l => { try { localStorage.setItem('talia.settings', JSON.stringify({ lang: l, limitMin: 0 })); } catch (e) {} }, lang);
    await page.goto(url);
    await page.waitForSelector('.home-scr');
    return page;
  }
  const title = p => p.$eval('.topbar-title', e => e.textContent).catch(() => '');
  const snap = (p, n) => p.screenshot({ path: path.join(out, n + '.png') });

  console.log('# Landscape TV 1920x1080, Arabic RTL');
  let p = await open(1920, 1080, 'ar');
  ok(await p.$eval('html', e => e.dir) === 'rtl', 'html dir=rtl');
  ok((await p.$$('.home-tiles .tile')).length === 8, '8 section tiles on home');
  await snap(p, 'tv-home-ar');

  // every section via pointer
  const tileCount = 8;
  for (let i = 0; i < tileCount; i++) {
    await p.click('.home-tiles .tile:nth-child(' + (i + 1) + ')');
    await p.waitForTimeout(450);
    const t = await title(p);
    ok(t.length > 0, 'section ' + (i + 1) + ' opens: ' + t);
    await snap(p, 'tv-sec' + (i + 1));
    await p.click('.back-btn'); await p.waitForTimeout(250);
    ok(await p.$('.home-scr') !== null, '  back to home');
  }

  // cards: animals, walk to end
  await p.click('.home-tiles .tile:nth-child(1)'); await p.waitForTimeout(400);
  for (let i = 0; i < 5; i++) { await p.click('.card-controls > .btn:last-child'); await p.waitForTimeout(150); }
  ok(await p.$('.card-art') !== null, 'animals: next x5 stays on cards');
  await p.click('.card-controls > .btn:last-child'); await p.waitForTimeout(2300);
  ok(await p.$('.home-scr') !== null, 'finishing animals celebrates and returns home');

  // keyboard navigation on home
  await p.keyboard.press('ArrowRight'); await p.waitForTimeout(100);
  const f1 = await p.evaluate(() => document.activeElement.getAttribute('aria-label'));
  await p.keyboard.press('ArrowDown'); await p.waitForTimeout(100);
  const f2 = await p.evaluate(() => document.activeElement.getAttribute('aria-label'));
  ok(f1 && f2 && f1 !== f2, 'arrow keys move focus (' + f1 + ' -> ' + f2 + ')');
  await snap(p, 'tv-home-focus');
  await p.keyboard.press('Enter'); await p.waitForTimeout(400);
  ok(await p.$('.home-scr') === null, 'Enter opens focused section');
  await p.keyboard.press('Escape'); await p.waitForTimeout(300);
  ok(await p.$('.home-scr') !== null, 'Escape (Back) returns home');
  await p.keyboard.press('Escape'); await p.waitForTimeout(150);
  ok(await p.$('.home-scr') !== null, 'Back on home stays home');

  // Arabic letters grid -> card
  await p.click('.home-tiles .tile:nth-child(4)'); await p.waitForTimeout(300);
  ok((await p.$$('.lbtn')).length === 28, 'Arabic grid has 28 letters');
  await p.click('.lbtn:nth-child(6)'); await p.waitForTimeout(400);
  ok((await p.$eval('.big-letter', e => e.textContent)) === 'ح', 'letter 6 is ح');
  // The placeholder/silent markers must match reality: with recordings the card's speaker
  // plays real audio and shows no placeholder tag.
  const rec = await p.evaluate(() => Object.keys(window.TALIA_AUDIO || {}).length);
  const badge = await p.$('.ph-badge') !== null;
  const silent = await p.$('.btn.speaker.silent') !== null;
  ok(rec > 0 ? (!badge && !silent) : (badge && silent), 'speaker marker matches recordings (' + rec + ' recordings, badge ' + badge + ', silent ' + silent + ')');
  await snap(p, 'tv-arabic-card');
  await p.click('.back-btn'); await p.click('.back-btn'); await p.waitForTimeout(250);

  // English ABC
  await p.click('.home-tiles .tile:nth-child(5)'); await p.waitForTimeout(300);
  ok((await p.$$('.lbtn')).length === 26, 'English grid has 26 letters');
  await p.click('.lbtn:nth-child(1)'); await p.waitForTimeout(400);
  await snap(p, 'tv-english-card');
  await p.click('.back-btn'); await p.click('.back-btn'); await p.waitForTimeout(250);

  // Everyday words group
  await p.click('.home-tiles .tile:nth-child(6)'); await p.waitForTimeout(300);
  ok((await p.$$('.tile')).length === 5, 'Everyday Words has 5 groups');
  await p.click('.tile:nth-child(4)'); await p.waitForTimeout(400); await snap(p, 'tv-words-body');
  await p.click('.back-btn'); await p.click('.back-btn'); await p.waitForTimeout(250);

  // garden interaction
  await p.click('.home-tiles .tile:nth-child(3)'); await p.waitForTimeout(400);
  await p.click('.plant:nth-child(2)'); await p.waitForTimeout(500);
  ok(await p.$('.fly') !== null, 'garden: tapping a flower releases a butterfly');
  await snap(p, 'tv-garden');
  await p.click('.back-btn'); await p.waitForTimeout(250);

  // story
  await p.click('.home-tiles .tile:nth-child(7)'); await p.waitForTimeout(300);
  await p.click('.tile:nth-child(2)'); await p.waitForTimeout(500);
  await snap(p, 'tv-story-p1');
  await p.click('.card-controls > .btn:last-child'); await p.waitForTimeout(400);
  await snap(p, 'tv-story-p2');
  for (let i = 0; i < 3; i++) { await p.click('.card-controls > .btn:last-child'); await p.waitForTimeout(250); }
  await p.waitForTimeout(2600);
  ok(await p.$('.tiles') !== null, 'story finishes back to story list');
  await p.click('.back-btn'); await p.waitForTimeout(250);

  // games
  await p.click('.home-tiles .tile:nth-child(8)'); await p.waitForTimeout(300);
  for (const g of ['color', 'shape', 'animal', 'count']) {
    const idx = { color: 1, shape: 2, animal: 3, count: 4 }[g];
    await p.click('.tile:nth-child(' + idx + ')'); await p.waitForTimeout(500);
    if (g === 'shape') await snap(p, 'tv-game-shape');
    if (g === 'count') await snap(p, 'tv-game-count');
    // wrong tap first (should not advance)
    const wrong = await p.$('[data-opt="other"]'); if (wrong) { await wrong.click(); await p.waitForTimeout(200); }
    for (let r = 0; r < 5; r++) { await p.click('[data-opt="right"]'); await p.waitForTimeout(2150); }
    ok(await p.$('.result') !== null, 'game ' + g + ': 5 rounds finish with result screen');
    if (g === 'color') await snap(p, 'tv-game-result');
    await p.click('.result-btns .btn:last-child'); await p.waitForTimeout(300);
  }
  await p.click('.tile:nth-child(5)'); await p.waitForTimeout(500);
  await snap(p, 'tv-game-memory');
  for (let k = 0; k < 6 && !(await p.$('.result')); k++) {
    // flip any unmatched pair we can find by reading faces is not possible; click first two available cards repeatedly
    const cards = await p.$$('.mcard:not(.done):not(.flipped)');
    if (cards.length < 2) break;
    await cards[0].click(); await p.waitForTimeout(120); await cards[1].click(); await p.waitForTimeout(1300);
  }
  ok(await p.$('.mcard') !== null, 'memory game is interactive');
  await p.close();

  console.log('# Parent area (PIN, settings, screen-time lock)');
  p = await open(1280, 720, 'en');
  ok(await p.$eval('html', e => e.dir) === 'ltr', 'English is LTR');
  await p.click('.lock-btn'); await p.waitForTimeout(300);
  ok((await p.$eval('.pin-msg', e => e.textContent)).indexOf('Choose') === 0, 'first use asks to create a PIN');
  for (const d of '1234') await p.click('.key:not(.del):nth-child(' + (d === '1' ? 1 : d === '2' ? 2 : d === '3' ? 3 : 4) + ')');
  await p.waitForTimeout(500);
  for (const d of '1234') await p.click('.key:not(.del):nth-child(' + (d === '1' ? 1 : d === '2' ? 2 : d === '3' ? 3 : 4) + ')');
  await p.waitForTimeout(700);
  ok(await p.$('.parent-scr') !== null, 'PIN created -> parent dashboard');
  await snap(p, 'parent-en');
  // toggle a section off, limit 15, back home
  const sw = await p.$$('.pcard:nth-of-type(2) .switch'); await sw[1].click();
  await p.click('.pcard:nth-of-type(3) .chip-btn:nth-child(2)');
  await p.click('.exit-row .btn'); await p.waitForTimeout(400);
  ok((await p.$$('.home-tiles .tile')).length === 7, 'switching a section off hides it on home');
  // wrong PIN then right PIN
  await p.click('.lock-btn'); await p.waitForTimeout(300);
  for (const d of '9999') await p.keyboard.press(d);
  await p.waitForTimeout(500);
  ok((await p.$eval('.pin-msg', e => e.textContent)) === 'Wrong PIN', 'wrong PIN rejected');
  for (const d of '1234') await p.keyboard.press(d);
  await p.waitForTimeout(500);
  ok(await p.$('.parent-scr') !== null, 'correct PIN (typed on keyboard) opens parent area');
  // simulate limit reached
  await p.evaluate(() => { TALIA.progress.data.usage[TALIA.today()] = 15 * 60; });
  await p.click('.exit-row .btn'); await p.waitForTimeout(500);
  ok(await p.$('.rest-box') !== null, 'screen-time limit reached -> rest screen');
  await snap(p, 'rest');
  await p.close();

  console.log('# Phone portrait 390x844, English');
  p = await open(390, 844, 'en');
  await snap(p, 'phone-home-en');
  await p.click('.home-tiles .tile:nth-child(2)'); await p.waitForTimeout(500);
  await snap(p, 'phone-colors');
  await p.click('.back-btn'); await p.waitForTimeout(250);
  await p.click('.home-tiles .tile:nth-child(8)'); await p.waitForTimeout(300);
  await p.click('.tile:nth-child(2)'); await p.waitForTimeout(600);
  await snap(p, 'phone-game');
  await p.close();

  await browser.close();
  console.log('\n# Console/page errors: ' + errors.length);
  errors.forEach(e => console.log('  ' + e));
  failures += errors.length;
  console.log(failures ? '\nFAILED (' + failures + ')' : '\nALL PASSED');
  process.exit(failures ? 1 : 0);
})();
