/* Content registry. Every learning section lives in its own file in js/content/ and calls TALIA.content.add({...}).
 *
 * Section shape:
 *   { id, order, theme:'pink|lav|mint|sky|cream', tileArt:'cat', title:{ar,en}, kind:'cards'|'letters'|'groups'|'garden'|'stories'|'games',
 *     only:'ar'|'en' (optional: speak/record only this language), items:[...] | groups:[...] | stories:[...] }
 * Item shape (cards):
 *   { id, ar, en, art, hex?, say?:{ar,en}, roman?, guide?:{ar,en} }
 * Recorded audio clip key = <lang>/<sectionId>_<itemId>   (see audio/README.md)
 */
(function () {
  var T = window.TALIA;
  var secs = [];

  T.content = {
    sections: secs,
    add: function (s) { secs.push(s); secs.sort(function (a, b) { return a.order - b.order; }); },
    get: function (id) { for (var i = 0; i < secs.length; i++) if (secs[i].id === id) return secs[i]; return null; },

    /** All learning items of a section as one flat list. */
    items: function (sec) {
      if (sec.items) return sec.items;
      var out = [];
      if (sec.groups) sec.groups.forEach(function (g) { out = out.concat(g.items); });
      return out;
    },

    textFor: function (item, lang) { return (item.say && item.say[lang]) || item[lang] || ''; },
    clipKey: function (secId, itemId, lang) { return lang + '/' + secId + '_' + itemId; },
    spec: function (secId, item, lang) {
      return { key: this.clipKey(secId, item.id, lang), text: this.textFor(item, lang), lang: lang };
    },
    speak: function (secId, item, lang, done) { return T.voice.play(this.spec(secId, item, lang), done); },
    langs: function (sec) { return sec.only ? [sec.only] : ['ar', 'en']; },

    /** Every audio clip the app can ask for: used by the parent dashboard and tools/audio-checklist.js */
    clips: function () {
      var out = [], self = this;
      secs.forEach(function (sec) {
        var langs = self.langs(sec);
        var list = self.items(sec);
        if (sec.extraItems) list = list.concat(sec.extraItems);
        list.forEach(function (it) {
          langs.forEach(function (l) { out.push({ key: self.clipKey(sec.id, it.id, l), lang: l, text: self.textFor(it, l) }); });
        });
        if (sec.stories) sec.stories.forEach(function (st) {
          st.pages.forEach(function (pg, i) {
            ['ar', 'en'].forEach(function (l) { out.push({ key: l + '/story_' + st.id + '_p' + (i + 1), lang: l, text: pg[l] }); });
          });
        });
      });
      T.praise.forEach(function (p, i) { ['ar', 'en'].forEach(function (l) { out.push({ key: l + '/praise_' + (i + 1), lang: l, text: p[l] }); }); });
      ['ar', 'en'].forEach(function (l) {
        out.push({ key: l + '/retry', lang: l, text: T.strings.retry[l] });
        out.push({ key: l + '/q_count', lang: l, text: T.strings.q_count[l] });
        out.push({ key: l + '/rest', lang: l, text: T.strings.rest_title[l] });
      });
      return out;
    }
  };
})();
