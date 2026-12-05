/* Family illustrations (generic cartoon people, not real likenesses). */
(function () {
  var T = window.TALIA, H = T.art.helpers;
  var C = H.C, E = H.E, R = H.R, P = H.P, S = H.S, K = H.K;

  function person(o) {
    var s = '';
    if (o.style === 'long') s += E(50, 46, 29, 32, o.hair);
    s += P('M16 100 Q16 66 50 66 Q84 66 84 100Z', o.shirt);
    if (o.collar) s += P('M40 68 L50 82 L60 68Z', '#fff');
    s += R(44, 58, 12, 12, '#ffdcc2', 4) + C(50, 40, 23, '#ffdcc2');
    if (o.style === 'bun') s += C(50, 12, 10, o.hair);
    if (o.style === 'bald') s += E(27, 42, 6, 11, o.hair) + E(73, 42, 6, 11, o.hair);
    if (o.style !== 'bald') s += P('M26 40 Q50 6 74 40 Q62 28 50 30 Q38 28 26 40Z', o.hair);
    if (o.style === 'bald') s += P('M34 22 Q50 14 66 22 Q50 20 34 22Z', o.hair);
    if (o.style === 'baby') s += S('M50 18 Q44 8 52 8', o.hair, 3);
    s += H.eyes(41, 59, 42, o.big ? 3.8 : 3.2) + H.cheeks(33, 67, 50) + H.smile(50, 50, 5);
    if (o.mustache) s += P('M40 49 Q50 43 60 49 Q50 52 40 49Z', o.hair);
    if (o.glasses) s += C(41, 42, 8, 'none', ' stroke="#4b3a57" stroke-width="2"') + C(59, 42, 8, 'none', ' stroke="#4b3a57" stroke-width="2"') + S('M49 42 L51 42', K, 2);
    return s;
  }
  T.art.register('mama', function () { return person({ hair: '#7a4a2b', style: 'long', shirt: '#ff9ebb' }); });
  T.art.register('papa', function () { return person({ hair: '#3d2b2b', style: 'short', shirt: '#6cc0f5', collar: true, mustache: true }); });
  T.art.register('grandma', function () { return person({ hair: '#d9d4e0', style: 'bun', shirt: '#bfa6ff', glasses: true }); });
  T.art.register('grandpa', function () { return person({ hair: '#d9d4e0', style: 'bald', shirt: '#7ed56f', glasses: true, mustache: true }); });
  T.art.register('baby', function () { return person({ hair: '#7a4a2b', style: 'baby', shirt: '#fff3d6', big: true }); });
})();
