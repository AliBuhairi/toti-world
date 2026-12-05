/* Arabic alphabet. `ar` = example word (with vowel marks for correct reading), `say.ar` = what is spoken / recorded:
 * the letter name, then the word. `roman` + `guide` are pronunciation hints for the parent (and a small chip for the child).
 * NOTE: the device text-to-speech voice may not pronounce these perfectly. Human recordings are strongly recommended. */
(function () {
  function L(id, letter, name, roman, ar, en, art, tipEn, tipAr) {
    return {
      id: id, letter: letter, name: name, roman: roman, ar: ar, en: en, art: art,
      say: { ar: name + '. ' + ar },
      guide: tipEn ? { en: tipEn, ar: tipAr } : null
    };
  }
  TALIA.content.add({
    id: 'arabic', order: 4, theme: 'lav', tileArt: null, tileText: 'أ', kind: 'letters', only: 'ar',
    title: { ar: 'الحروف العربية', en: 'Arabic Letters' },
    items: [
      L('alif', 'أ', 'أَلِف', 'alif', 'أَرْنَب', 'Rabbit', 'rabbit'),
      L('baa', 'ب', 'بَاء', 'baa', 'بَطَّة', 'Duck', 'duck'),
      L('taa', 'ت', 'تَاء', 'taa', 'تُفَّاحَة', 'Apple', 'apple'),
      L('thaa', 'ث', 'ثَاء', 'thaa', 'ثَعْلَب', 'Fox', 'fox', 'Tongue tip between the teeth, like "th" in "think"', 'طرف اللسان بين الأسنان'),
      L('jeem', 'ج', 'جِيم', 'jeem', 'جَمَل', 'Camel', 'camel'),
      L('haa', 'ح', 'حَاء', 'haa', 'حِصَان', 'Horse', 'horse', 'A soft breathy "h" from the throat', 'هاء خفيفة من الحلق'),
      L('khaa', 'خ', 'خَاء', 'khaa', 'خَرُوف', 'Sheep', 'sheep', 'Rough, like "ch" in Scottish "loch"', 'صوت خشن من أقصى الفم'),
      L('dal', 'د', 'دَال', 'daal', 'دُبّ', 'Bear', 'bear'),
      L('dhal', 'ذ', 'ذَال', 'dhaal', 'ذُرَة', 'Corn', 'corn', 'Like "th" in "this"', 'طرف اللسان بين الأسنان'),
      L('raa', 'ر', 'رَاء', 'raa', 'رُمَّان', 'Pomegranate', 'pomegranate', 'A quick rolled "r"', 'راء مُكرَّرة خفيفة'),
      L('zay', 'ز', 'زَاي', 'zaay', 'زَهْرَة', 'Flower', 'flower'),
      L('seen', 'س', 'سِين', 'seen', 'سَمَكَة', 'Fish', 'fish'),
      L('sheen', 'ش', 'شِين', 'sheen', 'شَمْس', 'Sun', 'sun'),
      L('saad', 'ص', 'صَاد', 'saad', 'صَقْر', 'Falcon', 'falcon', 'A heavy, full "s"', 'سين مُفخَّمة'),
      L('daad', 'ض', 'ضَاد', 'daad', 'ضِفْدَع', 'Frog', 'frog', 'A heavy, full "d"', 'دال مُفخَّمة'),
      L('taa2', 'ط', 'طَاء', 'taa', 'طَائِرَة', 'Plane', 'plane', 'A heavy, full "t"', 'تاء مُفخَّمة'),
      L('dhaa', 'ظ', 'ظَاء', 'dhaa', 'ظَرْف', 'Envelope', 'envelope', 'A heavy "th" as in "this"', 'ذال مُفخَّمة'),
      L('ayn', 'ع', 'عَيْن', 'ayn', 'عِنَب', 'Grapes', 'grapes', 'A deep sound from the throat', 'صوت عميق من الحلق'),
      L('ghayn', 'غ', 'غَيْن', 'ghayn', 'غَيْمَة', 'Cloud', 'cloud', 'Like a soft gargle, similar to French "r"', 'مثل الغرغرة الخفيفة'),
      L('faa', 'ف', 'فَاء', 'faa', 'فِيل', 'Elephant', 'elephant'),
      L('qaaf', 'ق', 'قَاف', 'qaaf', 'قَمَر', 'Moon', 'moon', 'A deep "k" from the back of the throat', 'كاف عميقة من أقصى الحلق'),
      L('kaaf', 'ك', 'كَاف', 'kaaf', 'كِتَاب', 'Book', 'book'),
      L('laam', 'ل', 'لَام', 'laam', 'لَيْمُون', 'Lemon', 'lemon'),
      L('meem', 'م', 'مِيم', 'meem', 'مَوْزَة', 'Banana', 'banana'),
      L('noon', 'ن', 'نُون', 'noon', 'نَجْمَة', 'Star', 'star'),
      L('haa2', 'ه', 'هَاء', 'haa', 'هَدِيَّة', 'Gift', 'gift', 'A light breath, like "h" in "hat"', 'نَفَس خفيف'),
      L('waaw', 'و', 'وَاو', 'waaw', 'وَرْدَة', 'Rose', 'rose'),
      L('yaa', 'ي', 'يَاء', 'yaa', 'يَد', 'Hand', 'hand')
    ]
  });
})();
