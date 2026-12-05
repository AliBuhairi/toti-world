/* Loads the DOM-free parts of the app (strings, art registry, content) into a Node vm so tools can inspect them. */
const fs = require('fs'), path = require('path'), vm = require('vm');
const root = path.resolve(__dirname, '..');
module.exports = function load() {
  const ctx = { console };
  ctx.window = ctx; vm.createContext(ctx);
  const files = ['js/core/util.js', 'js/core/strings.js', 'js/art/icons.js', 'js/art/people.js', 'js/content/registry.js']
    .concat(fs.readdirSync(path.join(root, 'js/content')).filter(f => f.endsWith('.js') && f !== 'registry.js').sort().map(f => 'js/content/' + f));
  // mascot.js only needs the art registry
  files.splice(4, 0, 'js/art/mascot.js');
  files.forEach(f => vm.runInContext(fs.readFileSync(path.join(root, f), 'utf8'), ctx, { filename: f }));
  return { T: ctx.TALIA, root };
};
