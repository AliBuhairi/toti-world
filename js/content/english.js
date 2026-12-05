/* English ABC. `say.en` = "<Letter>. <word>". `roman` = how the letter NAME sounds, `sound` = the phonic sound. */
(function () {
  function A(l, nameSound, sound, word, ar, art) {
    return {
      id: l.toLowerCase(), letter: l, small: l.toLowerCase(), roman: nameSound, en: word, ar: ar, art: art,
      say: { en: l + '. ' + word },
      guide: {
        en: 'Letter name "' + nameSound + '". Sound "' + sound + '" as in ' + word.toLowerCase(),
        ar: 'اسم الحرف «' + nameSound + '». صوته «' + sound + '» كما في ' + word
      }
    };
  }
  TALIA.content.add({
    id: 'english', order: 5, theme: 'cream', tileArt: null, tileText: 'ABC', kind: 'letters', only: 'en',
    title: { ar: 'الحروف الإنجليزية', en: 'English ABC' },
    items: [
      A('A', 'ay', 'a', 'Apple', 'تُفَّاحَة', 'apple'), A('B', 'bee', 'b', 'Ball', 'كُرَة', 'ball'),
      A('C', 'see', 'k', 'Cat', 'قِطَّة', 'cat'), A('D', 'dee', 'd', 'Dog', 'كَلْب', 'dog'),
      A('E', 'ee', 'e', 'Egg', 'بَيْضَة', 'egg'), A('F', 'eff', 'f', 'Fish', 'سَمَكَة', 'fish'),
      A('G', 'jee', 'g', 'Grapes', 'عِنَب', 'grapes'), A('H', 'aitch', 'h', 'Hat', 'قُبَّعَة', 'hat'),
      A('I', 'eye', 'i', 'Ice cream', 'بُوظَة', 'icecream'), A('J', 'jay', 'j', 'Juice', 'عَصِير', 'juice'),
      A('K', 'kay', 'k', 'Kite', 'طَائِرَة وَرَقِيَّة', 'kite'), A('L', 'el', 'l', 'Lion', 'أَسَد', 'lion'),
      A('M', 'em', 'm', 'Moon', 'قَمَر', 'moon'), A('N', 'en', 'n', 'Nest', 'عُشّ', 'nest'),
      A('O', 'oh', 'o', 'Orange', 'بُرْتُقَالَة', 'orange'), A('P', 'pee', 'p', 'Pig', 'خِنْزِير', 'pig'),
      A('Q', 'cue', 'kw', 'Queen', 'مَلِكَة', 'crown'), A('R', 'ar', 'r', 'Rabbit', 'أَرْنَب', 'rabbit'),
      A('S', 'ess', 's', 'Sun', 'شَمْس', 'sun'), A('T', 'tee', 't', 'Tree', 'شَجَرَة', 'tree'),
      A('U', 'you', 'u', 'Umbrella', 'مِظَلَّة', 'umbrella'), A('V', 'vee', 'v', 'Vase', 'مِزْهَرِيَّة', 'vase'),
      A('W', 'double-you', 'w', 'Watermelon', 'بِطِّيخ', 'watermelon'), A('X', 'ex', 'ks', 'Xylophone', 'زِيلُوفُون', 'xylophone'),
      A('Y', 'why', 'y', 'Yo-yo', 'يُويُو', 'yoyo'), A('Z', 'zed', 'z', 'Zebra', 'حِمَارٌ وَحْشِيّ', 'zebra')
    ]
  });
})();
