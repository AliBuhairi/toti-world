/* Short, safe, animated stories. Each page = a scene (array of drawn elements) + one short sentence per language.
 * Scene element: { a: icon name, x, y, w (width in a 200x120 canvas), an: 'float'|'bob'|'sway'|'spin' (optional animation) }
 * Narration clip key: <lang>/story_<storyId>_p<pageNumber> */
TALIA.content.add({
  id: 'stories', order: 7, theme: 'lav', tileArt: 'book', kind: 'stories',
  title: { ar: 'قصص كرتونية', en: 'Cartoon Stories' },
  stories: [
    /* Stories starring Toti herself. Photo pages were replaced with drawn scenes for the public release (family photos stay private). */
    {
      id: 'album', art: 'talia_cheer', title: { ar: 'ألبوم توتي', en: 'Toti’s Album' },
      pages: [
        { ar: 'هذه تُوتِي. مَرْحَبًا يا تُوتِي!', en: 'This is Toti. Hello, Toti!',
          scene: [{ a: 'talia_wave', x: 72, y: 22, w: 58, an: 'bob' }, { a: 'heart', x: 30, y: 18, w: 16, an: 'float' }, { a: 'flower', x: 142, y: 60, w: 36, an: 'sway' }, { a: 'sun', x: 150, y: 2, w: 36, an: 'spin' }] },
        { ar: 'تُوتِي تُحِبُّ أَنْ تَلْعَب.', en: 'Toti loves to play.',
          scene: [{ a: 'talia', x: 30, y: 26, w: 56, an: 'bob' }, { a: 'ball', x: 116, y: 52, w: 34, an: 'float' }, { a: 'blocks', x: 140, y: 66, w: 34, an: 'sway' }, { a: 'cloud', x: 20, y: 6, w: 40, an: 'float' }] },
        { ar: 'تُوتِي تَنْظُرُ وَتَتَعَلَّم.', en: 'Toti looks and learns.',
          scene: [{ a: 'talia', x: 34, y: 26, w: 56, an: 'bob' }, { a: 'book', x: 116, y: 44, w: 40, an: 'sway' }, { a: 'star', x: 150, y: 8, w: 22, an: 'float' }, { a: 'cloud', x: 24, y: 4, w: 40, an: 'float' }] },
        { ar: 'تُوتِي تَقُودُ سَيَّارَتَهَا الصَّغِيرَة.', en: 'Toti drives her little car.',
          scene: [{ a: 'car', x: 56, y: 48, w: 90, an: 'bob' }, { a: 'sun', x: 150, y: 2, w: 36, an: 'spin' }, { a: 'cloud', x: 20, y: 8, w: 44, an: 'float' }, { a: 'tree', x: 8, y: 44, w: 40, an: 'sway' }] },
        { ar: 'تُوتِي بِنَظَّارَتِهَا الجَمِيلَة.', en: 'Toti in her pretty glasses.',
          scene: [{ a: 'talia_cheer', x: 70, y: 20, w: 58, an: 'bob' }, { a: 'star', x: 34, y: 14, w: 20, an: 'float' }, { a: 'heart', x: 144, y: 18, w: 16, an: 'float' }, { a: 'flower', x: 140, y: 62, w: 36, an: 'sway' }] }
      ]
    },
    {
      id: 'birthday', art: 'heart', title: { ar: 'عيد ميلاد توتي', en: 'Toti’s Birthday' },
      pages: [
        { ar: 'تُوتِي بِفُسْتَانِهَا الأَحْمَر.', en: 'Toti in her red dress.',
          scene: [{ a: 'talia', x: 72, y: 24, w: 56, an: 'bob' }, { a: 'rose', x: 30, y: 56, w: 34, an: 'sway' }, { a: 'heart', x: 146, y: 16, w: 16, an: 'float' }, { a: 'tulip', x: 140, y: 60, w: 34, an: 'sway' }] },
        { ar: 'تُوتِي جَاهِزَةٌ لِلْحَفْلَة.', en: 'Toti is ready for the party.',
          scene: [{ a: 'talia_cheer', x: 66, y: 22, w: 58, an: 'bob' }, { a: 'balloon', x: 24, y: 6, w: 30, an: 'float' }, { a: 'balloon', x: 148, y: 10, w: 30, an: 'float' }, { a: 'star', x: 110, y: 4, w: 18, an: 'float' }] },
        { ar: 'كَعْكَةٌ جَمِيلَةٌ لِتُوتِي!', en: 'A pretty cake for Toti!',
          scene: [{ a: 'talia_wave', x: 34, y: 26, w: 54, an: 'bob' }, { a: 'star', x: 104, y: 30, w: 20, an: 'float' }, { a: 'heart', x: 128, y: 46, w: 22, an: 'float' }, { a: 'balloon', x: 154, y: 8, w: 30, an: 'float' }, { a: 'star', x: 160, y: 60, w: 18, an: 'float' }] },
        { ar: 'عِيدُ مِيلَادٍ سَعِيد يا تُوتِي!', en: 'Happy birthday, Toti!',
          scene: [{ a: 'rainbow', x: 60, y: 0, w: 80, an: 'float' }, { a: 'talia_cheer', x: 70, y: 34, w: 58, an: 'bob' }, { a: 'balloon', x: 22, y: 30, w: 28, an: 'float' }, { a: 'heart', x: 150, y: 44, w: 18, an: 'float' }] }
      ]
    },
    {
      id: 'butterfly', art: 'butterfly', title: { ar: 'ميمي والفراشة', en: 'Mimi and the Butterfly' },
      pages: [
        { ar: 'تَسْتَيْقِظُ ميمي في الحديقة.', en: 'Mimi the kitten wakes up in the garden.',
          scene: [{ a: 'sun', x: 150, y: 2, w: 36, an: 'spin' }, { a: 'cloud', x: 20, y: 6, w: 40, an: 'float' }, { a: 'tree', x: 140, y: 40, w: 54, an: 'sway' }, { a: 'flower', x: 18, y: 66, w: 34, an: 'sway' }, { a: 'mimi_sleep', x: 70, y: 52, w: 56, an: 'bob' }] },
        { ar: 'تَحُطُّ فَرَاشَةٌ جَمِيلَةٌ على زَهْرَةٍ.', en: 'A pretty butterfly lands on a flower.',
          scene: [{ a: 'sun', x: 150, y: 2, w: 36, an: 'spin' }, { a: 'mimi', x: 24, y: 54, w: 52, an: 'bob' }, { a: 'flower', x: 112, y: 62, w: 38, an: 'sway' }, { a: 'butterfly', x: 114, y: 34, w: 30, an: 'float' }] },
        { ar: 'تَقُولُ ميمي: مَرْحَبًا يا فَرَاشَة!', en: 'Mimi says, “Hello, butterfly!”',
          scene: [{ a: 'cloud', x: 120, y: 4, w: 40, an: 'float' }, { a: 'mimi', x: 36, y: 54, w: 54, an: 'bob' }, { a: 'butterfly', x: 104, y: 38, w: 34, an: 'float' }, { a: 'heart', x: 98, y: 18, w: 14, an: 'float' }] },
        { ar: 'صَارَتَا صَدِيقَتَيْن. ما أَجْمَلَ الصَّدَاقَة!', en: 'They are friends now. Friendship is lovely!',
          scene: [{ a: 'rainbow', x: 108, y: 2, w: 66, an: 'float' }, { a: 'mimi', x: 30, y: 54, w: 54, an: 'bob' }, { a: 'butterfly', x: 96, y: 44, w: 30, an: 'float' }, { a: 'heart', x: 70, y: 16, w: 16, an: 'float' }, { a: 'heart', x: 126, y: 30, w: 12, an: 'float' }] }
      ]
    },
    {
      id: 'garden', art: 'flower', title: { ar: 'توتي تَسْقِي الحديقة', en: 'Toti Waters the Garden' },
      pages: [
        { ar: 'تُحِبُّ توتي حَدِيقَتَهَا.', en: 'Toti loves her garden.',
          scene: [{ a: 'sun', x: 150, y: 2, w: 36, an: 'spin' }, { a: 'flower', x: 100, y: 62, w: 34, an: 'sway' }, { a: 'tulip', x: 136, y: 62, w: 34, an: 'sway' }, { a: 'talia_wave', x: 40, y: 22, w: 56, an: 'bob' }] },
        { ar: 'تَسْقِي الأَزْهَارَ بِالمَاء.', en: 'She gives the flowers some water.',
          scene: [{ a: 'talia', x: 34, y: 22, w: 56, an: 'bob' }, { a: 'water', x: 100, y: 28, w: 14, an: 'float' }, { a: 'water', x: 118, y: 40, w: 12, an: 'float' }, { a: 'flower', x: 100, y: 62, w: 34, an: 'sway' }, { a: 'sunflower', x: 138, y: 58, w: 38, an: 'sway' }] },
        { ar: 'تُشْرِقُ الشَّمْسُ وَتَكْبُرُ الأَزْهَار.', en: 'The sun shines and the flowers grow.',
          scene: [{ a: 'sun', x: 70, y: 0, w: 52, an: 'spin' }, { a: 'flower', x: 20, y: 44, w: 48, an: 'sway' }, { a: 'tulip', x: 76, y: 40, w: 52, an: 'sway' }, { a: 'sunflower', x: 134, y: 36, w: 56, an: 'sway' }, { a: 'butterfly', x: 150, y: 8, w: 24, an: 'float' }] },
        { ar: 'شُكْرًا يا توتي!', en: 'Thank you, Toti!',
          scene: [{ a: 'talia_cheer', x: 70, y: 18, w: 58, an: 'bob' }, { a: 'flower', x: 12, y: 60, w: 38, an: 'sway' }, { a: 'tulip', x: 150, y: 60, w: 38, an: 'sway' }, { a: 'heart', x: 40, y: 20, w: 16, an: 'float' }, { a: 'heart', x: 146, y: 24, w: 14, an: 'float' }, { a: 'bee', x: 140, y: 6, w: 22, an: 'float' }] }
      ]
    },
    {
      id: 'carrot', art: 'carrot', title: { ar: 'الأرنب يُشَارِكُ الجَزَرَة', en: 'Bunny Shares the Carrot' },
      pages: [
        { ar: 'مَعَ الأَرْنَبِ جَزَرَةٌ كَبِيرَة.', en: 'Bunny has a big carrot.',
          scene: [{ a: 'sun', x: 150, y: 2, w: 34, an: 'spin' }, { a: 'rabbit', x: 36, y: 44, w: 62, an: 'bob' }, { a: 'carrot', x: 118, y: 48, w: 44, an: 'sway' }] },
        { ar: 'البَطَّةُ جَائِعَة.', en: 'Duck is hungry.',
          scene: [{ a: 'rabbit', x: 20, y: 46, w: 56, an: 'bob' }, { a: 'duck', x: 112, y: 48, w: 54, an: 'bob' }, { a: 'carrot', x: 80, y: 60, w: 30, an: 'sway' }, { a: 'cloud', x: 140, y: 4, w: 40, an: 'float' }] },
        { ar: 'يَتَقَاسَمُ الأَرْنَبُ جَزَرَتَهُ.', en: 'Bunny shares his carrot.',
          scene: [{ a: 'rabbit', x: 20, y: 46, w: 56, an: 'bob' }, { a: 'carrot', x: 84, y: 40, w: 34, an: 'float' }, { a: 'duck', x: 124, y: 48, w: 52, an: 'bob' }, { a: 'heart', x: 92, y: 12, w: 16, an: 'float' }] },
        { ar: 'المُشَارَكَةُ تُفْرِحُ الجَمِيع!', en: 'Sharing makes everyone happy!',
          scene: [{ a: 'rainbow', x: 60, y: 0, w: 80, an: 'float' }, { a: 'rabbit', x: 24, y: 48, w: 54, an: 'bob' }, { a: 'duck', x: 122, y: 50, w: 50, an: 'bob' }, { a: 'heart', x: 90, y: 56, w: 18, an: 'float' }] }
      ]
    }
  ]
});
