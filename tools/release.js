#!/usr/bin/env node
/* Stamps a new release: computes a build id from every shipped file, writes version.json and updates sw.js.
 *   node tools/release.js            (run before deploying; the GitHub workflow does it automatically)
 *   node tools/release.js --out dist (also copies only the shipped files into dist/ for hosting) */
const fs = require('fs'), path = require('path'), crypto = require('crypto');
const root = path.resolve(__dirname, '..');
const SKIP = /^(tools|docs|node_modules|webos|webos-build|dist|\.git|\.github)(\/|$)|^(README\.md|CLAUDE\.md|package\.json|package-lock\.json|talia-world\.zip)$|\.DS_Store$/;
function walk(d, base) {
  return fs.readdirSync(d).flatMap(n => {
    const rel = base ? base + '/' + n : n;
    if (SKIP.test(rel)) return [];
    const f = path.join(d, n);
    return fs.statSync(f).isDirectory() ? walk(f, rel) : [rel];
  });
}
const files = walk(root, '').filter(f => f !== 'version.json' && f !== 'sw.js').sort();
const h = crypto.createHash('sha1');
files.forEach(f => { h.update(f); h.update(fs.readFileSync(path.join(root, f))); });
const build = h.digest('hex').slice(0, 10);
const pkg = JSON.parse(fs.readFileSync(path.join(root, 'package.json'), 'utf8'));
fs.writeFileSync(path.join(root, 'version.json'), JSON.stringify({ app: 'TOTI WORLD', version: pkg.version, build: build, date: new Date().toISOString().slice(0, 10) }, null, 2) + '\n');
let sw = fs.readFileSync(path.join(root, 'sw.js'), 'utf8');
const list = ['./', 'index.html', ...files.filter(f => f !== 'index.html'), 'version.json'];
sw = sw.replace(/var BUILD = '.*';/, "var BUILD = '" + build + "';").replace(/var FILES = \[[\s\S]*?\];/, 'var FILES = ' + JSON.stringify(list) + ';');
fs.writeFileSync(path.join(root, 'sw.js'), sw);
console.log('release build ' + build + ' – ' + files.length + ' files');
const oi = process.argv.indexOf('--out');
if (oi > 0) {
  const out = path.resolve(root, process.argv[oi + 1] || 'dist');
  fs.rmSync(out, { recursive: true, force: true });
  [...files, 'sw.js', 'version.json'].forEach(f => { const t = path.join(out, f); fs.mkdirSync(path.dirname(t), { recursive: true }); fs.copyFileSync(path.join(root, f), t); });
  console.log('copied to ' + out);
}
