/* Learning games. Shapes and numbers are items of this section so they get recordable audio clips like everything else. */
TALIA.content.add({
  id: 'games', order: 8, theme: 'mint', tileArt: 'puzzle', kind: 'games',
  title: { ar: 'ألعاب التعلم', en: 'Learning Games' },
  games: [
    { id: 'color', titleKey: 'games_color', art: 'rainbow', theme: 'pink' },
    { id: 'shape', titleKey: 'games_shape', art: 'sh_star', theme: 'lav' },
    { id: 'animal', titleKey: 'games_animal', art: 'cat', theme: 'mint' },
    { id: 'count', titleKey: 'games_count', art: 'butterfly', theme: 'sky' },
    { id: 'memory', titleKey: 'games_memory', art: 'puzzle', theme: 'cream' }
  ],
  items: [],
  shapes: [
    { id: 'circle', ar: 'دَائِرَة', en: 'Circle', art: 'sh_circle', c: '#ff9ebb' },
    { id: 'square', ar: 'مُرَبَّع', en: 'Square', art: 'sh_square', c: '#6cc0f5' },
    { id: 'triangle', ar: 'مُثَلَّث', en: 'Triangle', art: 'sh_triangle', c: '#ffd95e' },
    { id: 'star', ar: 'نَجْمَة', en: 'Star', art: 'sh_star', c: '#7ed56f' },
    { id: 'heart', ar: 'قَلْب', en: 'Heart', art: 'sh_heart', c: '#bfa6ff' }
  ],
  numbers: [
    { id: 'n1', n: 1, ar: 'وَاحِد', en: 'One' },
    { id: 'n2', n: 2, ar: 'اثْنَان', en: 'Two' },
    { id: 'n3', n: 3, ar: 'ثَلَاثَة', en: 'Three' },
    { id: 'n4', n: 4, ar: 'أَرْبَعَة', en: 'Four' },
    { id: 'n5', n: 5, ar: 'خَمْسَة', en: 'Five' }
  ]
});
/* register shapes+numbers so their clips are listed */
(function () {
  var g = TALIA.content.get('games');
  g.extraItems = g.shapes.concat(g.numbers);
})();
