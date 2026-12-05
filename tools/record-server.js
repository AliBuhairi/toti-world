#!/usr/bin/env node
/* Voice recording helper (a separate parent tool; the child's app never touches the microphone).
 *   node tools/record-server.js     -> open http://localhost:8090 on a computer with a microphone
 * Shows every clip's text; record it, listen, save. Files go to audio/<lang>/<name>.wav and audio/manifest.js is rebuilt. */
const http = require('http'), fs = require('fs'), path = require('path'), cp = require('child_process');
const { T, root } = require('./_load')();
const clips = T.content.clips();
const keys = new Set(clips.map(c => c.key));
const have = k => ['mp3', 'ogg', 'm4a', 'wav'].some(e => fs.existsSync(path.join(root, 'audio', k + '.' + e)));
http.createServer((req, res) => {
  const u = new URL(req.url, 'http://x');
  if (req.method === 'GET' && u.pathname === '/') { res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' }); return res.end(fs.readFileSync(path.join(__dirname, 'recorder.html'))); }
  if (req.method === 'GET' && u.pathname === '/clips') { res.writeHead(200, { 'Content-Type': 'application/json' }); return res.end(JSON.stringify(clips.map(c => ({ key: c.key, lang: c.lang, text: c.text, done: have(c.key) })))); }
  if (req.method === 'POST' && u.pathname === '/save') {
    const key = u.searchParams.get('key');
    if (!keys.has(key)) { res.writeHead(400); return res.end('bad key'); }
    const chunks = []; req.on('data', d => chunks.push(d)); req.on('end', () => {
      const f = path.join(root, 'audio', key + '.wav'); fs.mkdirSync(path.dirname(f), { recursive: true });
      fs.writeFileSync(f, Buffer.concat(chunks));
      try { cp.execFileSync('node', [path.join(__dirname, 'make-manifest.js')], { cwd: root, stdio: 'ignore' }); } catch (e) {}
      res.writeHead(200); res.end('ok');
    }); return;
  }
  res.writeHead(404); res.end('Not found');
}).listen(8090, '127.0.0.1', () => console.log('Recorder: http://localhost:8090  (' + clips.length + ' clips, ' + clips.filter(c => have(c.key)).length + ' recorded)'));
