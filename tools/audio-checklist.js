#!/usr/bin/env node
/* Prints every clip the app can speak, so it can be recorded by a human.
 *   node tools/audio-checklist.js            -> table
 *   node tools/audio-checklist.js --csv > clips.csv
 * Record each line as audio/<key>.mp3 (e.g. audio/ar/animals_cat.mp3), then run: node tools/make-manifest.js */
const { T } = require('./_load')();
const fs = require('fs'), path = require('path');
const csv = process.argv.includes('--csv');
const clips = T.content.clips();
if (csv) console.log('key,lang,text,file,recorded');
clips.forEach(c => {
  const f = 'audio/' + c.key + '.mp3';
  const have = ['mp3', 'ogg', 'm4a', 'wav'].some(e => fs.existsSync(path.join(__dirname, '..', 'audio', c.key + '.' + e)));
  if (csv) console.log([c.key, c.lang, '"' + c.text.replace(/"/g, '""') + '"', f, have ? 'yes' : 'no'].join(','));
  else console.log((have ? '[x] ' : '[ ] ') + c.key.padEnd(34) + ' ' + c.text);
});
if (!csv) console.log('\n' + clips.length + ' clips. Recorded: ' + clips.filter(c => ['mp3', 'ogg', 'm4a', 'wav'].some(e => fs.existsSync(path.join(__dirname, '..', 'audio', c.key + '.' + e)))).length);
