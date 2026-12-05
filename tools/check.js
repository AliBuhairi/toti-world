#!/usr/bin/env node
/* Content validation: every item has ar+en text, a drawable icon, and unique ids. Run: node tools/check.js */
const { T } = require('./_load')();
let bad = 0;
const fail = m => { bad++; console.log('FAIL ' + m); };
T.content.sections.forEach(sec => {
  const seen = {};
  const list = T.content.items(sec).concat(sec.extraItems || []);
  list.forEach(it => {
    if (seen[it.id]) fail(sec.id + ': duplicate id ' + it.id); seen[it.id] = 1;
    if (!it.ar || !it.en) fail(sec.id + '/' + it.id + ': missing ar or en text');
    if (it.art && !T.art.has(it.art)) fail(sec.id + '/' + it.id + ': unknown art "' + it.art + '"');
  });
  (sec.stories || []).forEach(st => st.pages.forEach((pg, i) => {
    if (!pg.ar || !pg.en) fail('story ' + st.id + ' p' + (i + 1) + ': missing text');
    if (pg.photo && !require('fs').existsSync(require('path').join(__dirname, '..', pg.photo))) fail('story ' + st.id + ' p' + (i + 1) + ': missing photo ' + pg.photo);
    (pg.scene || []).forEach(e => { if (!T.art.has(e.a)) fail('story ' + st.id + ' p' + (i + 1) + ': unknown art ' + e.a); });
  }));
  if (sec.tileArt && !T.art.has(sec.tileArt)) fail(sec.id + ': unknown tileArt');
});
T.progress = null;
const clips = T.content.clips(), keys = {};
clips.forEach(c => { if (keys[c.key]) fail('duplicate clip key ' + c.key); keys[c.key] = 1; });
console.log(T.content.sections.length + ' sections, ' + clips.length + ' audio clips, ' + T.art.names().length + ' icons');
console.log(bad ? bad + ' problem(s)' : 'content OK');
process.exit(bad ? 1 : 0);
