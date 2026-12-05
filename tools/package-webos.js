#!/usr/bin/env node
/* Builds the LG webOS package folder: webos-build/ = launcher + icons + a bundled copy of the app in app/.
 *   node tools/release.js && node tools/package-webos.js
 *   npm i -g @webos-tools/cli && ares-package webos-build        -> com.toti.world_0.3.0_all.ipk
 *   ares-setup-device / ares-install / ares-launch   (see README, needs LG Developer Mode on the TV)
 * Set the hosted address first in webos/config.js to get automatic updates. */
const fs = require('fs'), path = require('path'), cp = require('child_process');
const root = path.resolve(__dirname, '..'), out = path.join(root, 'webos-build');
cp.execFileSync('node', [path.join(__dirname, 'release.js'), '--out', path.join(out, 'app')], { stdio: 'inherit' });
['appinfo.json', 'index.html', 'config.js', 'icon.png', 'largeIcon.png', 'splash.png'].forEach(f => fs.copyFileSync(path.join(root, 'webos', f), path.join(out, f)));
console.log('\nwebos-build/ ready. Next: ares-package webos-build');
