TALIA.content.add({
  id: 'garden', order: 3, theme: 'mint', tileArt: 'flower', kind: 'garden',
  title: { ar: 'حديقة توتي', en: "Toti's Garden" },
  items: [
    { id: 'flower', ar: 'زَهْرَة', en: 'Flower', art: 'flower' },
    { id: 'butterfly', ar: 'فَرَاشَة', en: 'Butterfly', art: 'butterfly' },
    { id: 'tree', ar: 'شَجَرَة', en: 'Tree', art: 'tree' },
    { id: 'sunflower', ar: 'عَبَّادُ الشَّمْس', en: 'Sunflower', art: 'sunflower' },
    { id: 'tulip', ar: 'تُولِيب', en: 'Tulip', art: 'tulip' },
    { id: 'rose', ar: 'وَرْدَة', en: 'Rose', art: 'rose' },
    { id: 'bee', ar: 'نَحْلَة', en: 'Bee', art: 'bee' },
    { id: 'ladybug', ar: 'دُعْسُوقَة', en: 'Ladybug', art: 'ladybug' },
    { id: 'rainbow', ar: 'قَوْسُ قُزَح', en: 'Rainbow', art: 'rainbow' },
    { id: 'sun', ar: 'شَمْس', en: 'Sun', art: 'sun' },
    { id: 'cloud', ar: 'غَيْمَة', en: 'Cloud', art: 'cloud' }
  ],
  /* the interactive garden: tap a flower to make it bloom and release a butterfly */
  plants: [
    { id: 'flower', art: 'flower', c: '#ff9ebb' },
    { id: 'tulip', art: 'tulip' },
    { id: 'sunflower', art: 'sunflower' },
    { id: 'rose', art: 'rose' },
    { id: 'flower', art: 'flower', c: '#bfa6ff' }
  ]
});
