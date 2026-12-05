/* Original flat-cartoon SVG icon library (100x100 viewBox). Every icon is drawn in code, no external images.
 * Usage: TALIA.art.svg('cat'), TALIA.art.svg('sh_circle', {c:'#ff9ebb'}), TALIA.art.node('apple','cls')
 */
(function () {
  var T = window.TALIA = window.TALIA || {};
  var K = '#4b3a57', W = '#ffffff', SKIN = '#ffdcc2';
  var OUT = ' stroke="#e6dcef" stroke-width="2"';

  function C(x, y, r, f, o) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + f + '"' + (o || '') + '/>'; }
  function E(x, y, rx, ry, f, o) { return '<ellipse cx="' + x + '" cy="' + y + '" rx="' + rx + '" ry="' + ry + '" fill="' + f + '"' + (o || '') + '/>'; }
  function R(x, y, w, h, f, rx, o) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (rx || 0) + '" fill="' + f + '"' + (o || '') + '/>'; }
  function P(d, f, o) { return '<path d="' + d + '" fill="' + f + '"' + (o || '') + '/>'; }
  function S(d, col, w, o) { return '<path d="' + d + '" fill="none" stroke="' + col + '" stroke-width="' + w + '" stroke-linecap="round" stroke-linejoin="round"' + (o || '') + '/>'; }
  function rot(a, x, y) { return ' transform="rotate(' + a + ' ' + x + ' ' + y + ')"'; }
  function eyes(x1, x2, y, r) {
    r = r || 4;
    return C(x1, y, r, K) + C(x2, y, r, K) + C(x1 + r * 0.35, y - r * 0.35, r * 0.38, W) + C(x2 + r * 0.35, y - r * 0.35, r * 0.38, W);
  }
  function cheeks(x1, x2, y) { return E(x1, y, 6, 4, '#ff9ebb', ' opacity=".55"') + E(x2, y, 6, 4, '#ff9ebb', ' opacity=".55"'); }
  function smile(x, y, w) { return S('M' + (x - w) + ' ' + y + ' Q' + x + ' ' + (y + w * 0.9) + ' ' + (x + w) + ' ' + y, K, 2.4); }
  function leaf(x, y, a) { return P('M' + x + ' ' + y + ' Q' + (x + 12) + ' ' + (y - 18) + ' ' + (x + 26) + ' ' + (y - 14) + ' Q' + (x + 18) + ' ' + (y + 2) + ' ' + x + ' ' + y + 'Z', '#7ed56f', a || ''); }
  function shine(x, y, rx, ry, a) { return E(x, y, rx, ry, W, ' opacity=".45"' + (a ? rot(a, x, y) : '')); }

  var I = {};

  /* ---------------- animals ---------------- */
  I.cat = function (c) {
    c = c || '#ffb870';
    return P('M22 44 L26 12 L46 30Z', c) + P('M78 44 L74 12 L54 30Z', c) + P('M29 36 L30 22 L40 31Z', '#ffb3c7') + P('M71 36 L70 22 L60 31Z', '#ffb3c7') +
      C(50, 56, 30, c) + S('M44 28 L44 34 M50 26 L50 33 M56 28 L56 34', '#f09340', 2.5) + eyes(38, 62, 52, 4.5) +
      P('M46 61 L54 61 L50 66Z', '#ff8fa8') + S('M50 66 Q44 73 38 69 M50 66 Q56 73 62 69', K, 2) + S('M20 58 L34 61 M20 68 L34 65 M80 58 L66 61 M80 68 L66 65', K, 1.6) + cheeks(30, 70, 66);
  };
  I.dog = function () {
    return E(22, 52, 11, 24, '#9c6a45', rot(12, 22, 52)) + E(78, 52, 11, 24, '#9c6a45', rot(-12, 78, 52)) + C(50, 52, 28, '#e0b184') +
      E(50, 64, 15, 11, '#fff3df') + eyes(38, 62, 46, 4.5) + E(50, 76, 5, 5, '#ff8fa8') + E(50, 58, 6, 4.5, K) + S('M50 62 L50 67 M43 68 Q50 75 57 68', K, 2.2) + cheeks(30, 70, 60);
  };
  I.rabbit = function () {
    return E(36, 26, 9, 22, '#efe6ff') + E(64, 26, 9, 22, '#efe6ff') + E(36, 26, 4.5, 16, '#ffc2d9') + E(64, 26, 4.5, 16, '#ffc2d9') +
      C(50, 62, 27, '#efe6ff') + eyes(40, 60, 58, 4.2) + E(50, 66, 4, 3, '#ff8fa8') + S('M50 69 Q45 75 41 72 M50 69 Q55 75 59 72', K, 2) +
      R(47, 73, 6, 7, W, 2, ' stroke="#e6dcef"') + cheeks(32, 68, 68);
  };
  I.lion = function () {
    return C(50, 52, 40, '#e8913a') + C(24, 26, 9, '#e8913a') + C(76, 26, 9, '#e8913a') + C(50, 54, 27, '#ffd27d') + eyes(40, 60, 50, 4.2) +
      E(50, 60, 5, 3.5, '#a85a2a') + E(50, 68, 13, 8, '#fff0cc') + S('M50 63 L50 67 M44 69 Q50 75 56 69', K, 2) + cheeks(33, 67, 62);
  };
  I.elephant = function () {
    return C(24, 50, 18, '#a9b8de') + C(76, 50, 18, '#a9b8de') + C(24, 50, 10, '#ffc2d9', ' opacity=".7"') + C(76, 50, 10, '#ffc2d9', ' opacity=".7"') +
      C(50, 48, 28, '#bccaeb') + P('M42 60 Q40 94 58 90 Q66 88 62 80 Q56 84 58 62Z', '#bccaeb') + S('M47 72 L55 72 M48 79 L56 79', '#9aa9d3', 2) +
      eyes(40, 60, 44, 4) + P('M38 62 Q33 74 41 79 Q40 70 44 62Z', W) + cheeks(32, 68, 56);
  };
  function bird(b, belly, beak) {
    return P('M18 62 L2 52 L8 72Z', b) + E(50, 60, 30, 26, b) + E(54, 68, 20, 15, belly) + C(62, 42, 17, b) + P('M76 40 L94 46 L76 52Z', beak) +
      C(66, 38, 3.6, K) + C(67, 37, 1.2, W) + E(38, 58, 13, 9, '#000', ' opacity=".12"' + rot(-20, 38, 58)) + S('M42 86 L42 95 M58 86 L58 95', '#ffa94d', 3) + E(70, 46, 4, 2.5, '#ff9ebb', ' opacity=".6"');
  }
  I.bird = function () { return bird('#74c0fc', '#e3f4ff', '#ffa94d'); };
  I.duck = function () { return bird('#ffe066', '#fff3b0', '#ff9a3d'); };
  I.falcon = function () { return bird('#a47551', '#f3e3d0', '#ffd43b') + P('M76 40 L90 44 L82 52Z', '#ffd43b'); };
  I.fox = function () {
    return P('M16 14 L42 34 L18 52Z', '#f08a3c') + P('M84 14 L58 34 L82 52Z', '#f08a3c') + P('M21 26 L34 35 L23 44Z', K) + P('M79 26 L66 35 L77 44Z', K) +
      P('M12 50 Q50 20 88 50 Q82 82 50 92 Q18 82 12 50Z', '#f6993f') + P('M12 54 Q30 70 50 62 Q70 70 88 54 Q82 82 50 92 Q18 82 12 54Z', W) +
      eyes(36, 64, 50, 4) + E(50, 80, 5, 4, K) + smile(50, 84, 6);
  };
  I.camel = function () {
    return R(20, 64, 7, 26, '#c8934f', 3) + R(32, 64, 7, 26, '#c8934f', 3) + R(54, 64, 7, 26, '#c8934f', 3) + R(66, 64, 7, 26, '#c8934f', 3) +
      C(34, 40, 12, '#d9a566') + C(56, 40, 12, '#d9a566') + E(46, 56, 32, 17, '#d9a566') + P('M66 52 Q80 48 80 26 L92 26 L92 36 Q90 58 74 68Z', '#d9a566') +
      E(88, 24, 11, 8, '#d9a566') + C(88, 21, 2.2, K) + S('M96 26 L98 26', K, 2) + S('M16 52 Q8 56 10 68', '#c8934f', 4) + E(88, 30, 3, 2, '#ff9ebb', ' opacity=".7"');
  };
  function horse(face, mane, muzz, stripes) {
    return P('M32 24 L34 6 L46 20Z', mane) + P('M68 24 L66 6 L54 20Z', mane) + P('M30 26 Q20 52 30 82 L38 62Z', mane) + P('M70 26 Q80 52 70 82 L62 62Z', mane) +
      E(50, 56, 20, 32, face) + E(50, 78, 16, 14, muzz) + E(44, 80, 2.5, 3.5, K) + E(56, 80, 2.5, 3.5, K) + eyes(40, 60, 50, 3.6) +
      P('M42 24 Q50 40 58 24 Q50 30 42 24Z', mane) + (stripes ? S('M33 44 L41 46 M32 56 L41 58 M67 44 L59 46 M68 56 L59 58', K, 3.5) : '') + cheeks(34, 66, 64);
  }
  I.horse = function () { return horse('#b97a46', '#4b3a57', '#e6c19c', false); };
  I.zebra = function () { return horse('#ffffff', '#2f2a3a', '#e9e5ee', true); };
  I.sheep = function () {
    return C(26, 50, 16, W, OUT) + C(74, 50, 16, W, OUT) + C(36, 30, 16, W, OUT) + C(64, 30, 16, W, OUT) + C(50, 26, 16, W, OUT) + C(50, 54, 26, W, OUT) +
      E(33, 52, 9, 4.5, K, rot(-25, 33, 52)) + E(67, 52, 9, 4.5, K, rot(25, 67, 52)) + E(50, 60, 15, 19, K) + C(44, 56, 3.6, W) + C(56, 56, 3.6, W) + C(44, 57, 1.8, K) + C(56, 57, 1.8, K) + E(50, 68, 4, 2.6, '#ff9ebb');
  };
  I.bear = function () {
    return C(24, 26, 11, '#a86f4a') + C(76, 26, 11, '#a86f4a') + C(24, 26, 6, '#d9a07a') + C(76, 26, 6, '#d9a07a') + C(50, 54, 32, '#b98058') +
      E(50, 66, 14, 11, '#f2d3b0') + eyes(38, 62, 48, 4.2) + E(50, 60, 5.5, 4, K) + S('M50 64 L50 68 M44 71 Q50 76 56 71', K, 2) + cheeks(30, 70, 60);
  };
  I.frog = function () {
    return E(50, 64, 36, 26, '#7ed56f') + C(30, 36, 13, '#7ed56f') + C(70, 36, 13, '#7ed56f') + C(30, 36, 8, W) + C(70, 36, 8, W) + C(31, 37, 4.5, K) + C(69, 37, 4.5, K) +
      S('M28 68 Q50 88 72 68', K, 3) + E(24, 70, 5, 3.5, '#ff9ebb', ' opacity=".7"') + E(76, 70, 5, 3.5, '#ff9ebb', ' opacity=".7"') + C(44, 58, 1.8, '#4f9b48') + C(56, 58, 1.8, '#4f9b48');
  };
  I.fish = function () {
    return P('M70 50 L96 32 L96 68Z', '#ff9a4d') + E(44, 50, 32, 22, '#ffb86b') + P('M36 30 Q44 18 56 28Z', '#ff9a4d') + S('M52 32 Q58 50 52 68', '#ff8a3d', 3) +
      C(30, 45, 4.5, K) + C(31.5, 43.5, 1.5, W) + S('M22 54 Q27 58 22 62', K, 2) + C(12, 30, 4, '#bfe6ff') + C(7, 18, 3, '#bfe6ff');
  };
  I.pig = function () {
    return P('M24 34 L30 12 L46 28Z', '#ff9ebb') + P('M76 34 L70 12 L54 28Z', '#ff9ebb') + C(50, 54, 32, '#ffb3cc') + eyes(36, 64, 46, 4.2) +
      E(50, 64, 14, 10, '#ff8fb0') + E(45, 64, 2.6, 4, '#b34a73') + E(55, 64, 2.6, 4, '#b34a73') + cheeks(28, 72, 56);
  };

  /* ---------------- food ---------------- */
  I.apple = function () {
    return P('M50 30 C20 20 8 55 25 78 C35 92 45 88 50 86 C55 88 65 92 75 78 C92 55 80 20 50 30Z', '#ff6b6b') + S('M50 30 Q50 20 54 12', '#8d5a3b', 4) + leaf(52, 26) + shine(32, 48, 5, 9, 20);
  };
  I.banana = function () {
    return P('M18 34 Q10 74 52 86 Q80 90 92 66 Q96 60 88 62 Q70 72 52 62 Q32 50 34 30Z', '#ffd95e') + P('M18 34 L34 30 L32 22 L20 24Z', '#8d5a3b') + S('M24 44 Q28 70 56 80', '#f0b429', 3);
  };
  I.orange = function () { return C(50, 58, 32, '#ffa94d') + S('M50 26 Q50 18 54 12', '#8d5a3b', 4) + leaf(52, 28) + shine(34, 48, 5, 9, 20) + C(60, 66, 1.5, '#e8892a') + C(44, 70, 1.5, '#e8892a'); };
  I.lemon = function () { return E(50, 54, 36, 26, '#ffe45c') + C(13, 54, 5, '#ffe45c') + C(87, 54, 5, '#ffe45c') + leaf(56, 30) + shine(36, 44, 6, 10, 70); };
  I.grapes = function () {
    var s = '', pts = [[36, 40], [50, 40], [64, 40], [43, 54], [57, 54], [50, 68]];
    pts.forEach(function (p) { s += C(p[0], p[1], 9.5, '#9b6bd6') + C(p[0] - 3, p[1] - 3, 2.2, W, ' opacity=".6"'); });
    return S('M50 32 Q50 20 58 14', '#8d5a3b', 3.5) + P('M52 22 Q66 10 80 18 Q70 32 52 22Z', '#7ed56f') + s;
  };
  I.watermelon = function () {
    return P('M8 38 A42 42 0 0 0 92 38Z', '#4fbf6a') + P('M15 38 A35 35 0 0 0 85 38Z', '#ff5c7a') + E(38, 56, 2.6, 4, K) + E(52, 62, 2.6, 4, K) + E(64, 54, 2.6, 4, K) + E(46, 48, 2.6, 4, K) + E(58, 70, 2.6, 4, K) + R(8, 35, 84, 5, '#e9ffd9', 2);
  };
  I.pomegranate = function () {
    return C(50, 58, 32, '#e0405a') + P('M38 30 L42 16 L50 26 L58 16 L62 30Z', '#c92f48') + S('M30 62 Q50 72 70 62', '#b82640', 2) + shine(34, 48, 5, 9, 20) + C(58, 70, 2, '#ffb3c0') + C(44, 74, 2, '#ffb3c0');
  };
  I.corn = function () {
    var s = '';
    for (var y = 24; y <= 70; y += 11) for (var x = 43; x <= 57; x += 7) s += C(x, y, 2.4, '#f2b200');
    return P('M50 94 Q18 70 26 36 Q42 60 50 94Z', '#7ed56f') + P('M50 94 Q82 70 74 36 Q58 60 50 94Z', '#6cc45d') + E(50, 48, 15, 34, '#ffd95e') + s;
  };
  I.carrot = function () {
    return P('M38 30 Q50 6 62 30Z', '#7ed56f') + P('M30 32 Q50 24 70 32 Q58 92 50 96 Q42 92 30 32Z', '#ff9a3d') + S('M38 44 L46 46 M54 58 L62 56 M42 68 L50 70', '#e8782a', 2.5);
  };
  I.egg = function () {
    return P('M20 56 Q14 30 44 28 Q70 20 82 42 Q92 66 66 80 Q40 92 24 76 Q18 70 20 56Z', W, ' stroke="#eadfcb" stroke-width="2"') + C(50, 54, 14, '#ffc928') + shine(45, 49, 4, 3, 0);
  };
  I.milk = function () {
    return R(28, 34, 44, 56, W, 4, ' stroke="#d4e6f5" stroke-width="2"') + P('M28 34 L38 14 L62 14 L72 34Z', '#bfe6ff') + R(34, 48, 32, 28, '#ffc2d9', 6) +
      P('M50 70 L42 61 Q40 54 46 54 Q50 54 50 58 Q50 54 54 54 Q60 54 58 61Z', W);
  };
  I.bread = function () {
    return P('M16 52 Q10 24 36 24 Q50 14 64 24 Q90 24 84 52 L84 80 Q84 88 76 88 L24 88 Q16 88 16 80Z', '#e8a860') + S('M38 40 L38 54 M52 36 L52 52 M66 40 L66 54', '#c98a3f', 3.5) + shine(28, 40, 4, 8, 0);
  };
  I.water = function () {
    return P('M50 10 C50 10 20 48 20 64 A30 30 0 0 0 80 64 C80 48 50 10 50 10Z', '#6cc0f5') + shine(38, 60, 5, 10, 15) + eyes(42, 58, 66, 3.2) + smile(50, 74, 5);
  };
  I.icecream = function () {
    return P('M30 52 L70 52 L50 94Z', '#e8b070') + S('M38 56 L52 82 M60 56 L48 82', '#c98a3f', 2) + C(36, 46, 18, '#ffc2d9') + C(64, 46, 18, '#fff3d6', OUT) + C(50, 32, 18, '#bfa6ff') + C(50, 12, 5, '#ff4d6d');
  };
  I.juice = function () {
    return S('M58 40 L66 10 L82 10', '#ff6b8b', 5) + P('M26 24 L74 24 L68 90 L32 90Z', '#ffffff', ' opacity=".8" stroke="#d4e6f5" stroke-width="2"') + P('M29 42 L71 42 L67 88 L33 88Z', '#ffa94d') + C(74, 26, 11, '#ffa94d') + C(74, 26, 6, '#ffd8a0');
  };

  /* ---------------- daily objects & toys ---------------- */
  I.cup = function () {
    return S('M68 46 Q90 44 86 62 Q82 76 66 74', '#ffc2d9', 7) + R(22, 32, 46, 52, '#ffc2d9', 10) + E(45, 34, 23, 6, '#fff3d6') + P('M45 70 L38 62 Q36 56 41 56 Q45 56 45 60 Q45 56 49 56 Q54 56 52 62Z', W);
  };
  I.spoon = function () { return E(50, 28, 17, 21, '#ff9ebb') + R(45, 44, 10, 48, '#ff9ebb', 5) + shine(43, 24, 4, 8, 15); };
  I.bed = function () {
    return R(8, 32, 10, 58, '#c8a27a', 3) + R(82, 50, 10, 40, '#c8a27a', 3) + R(14, 58, 72, 18, '#fff3d6', 4) + E(30, 54, 14, 8, W, OUT) + R(40, 52, 46, 24, '#bfa6ff', 5) + C(52, 62, 3, W) + C(66, 66, 3, W) + C(76, 58, 3, W);
  };
  I.shoe = function () {
    return P('M14 60 L14 36 Q14 28 22 28 L40 28 Q42 46 62 50 Q90 54 90 70 L90 76 L14 76Z', '#ff9ebb') + R(12, 72, 80, 11, W, 5, OUT) + S('M30 38 L40 44 M34 32 L44 40', W, 3) + C(24, 56, 4, W);
  };
  I.toothbrush = function () {
    var b = '';
    for (var x = 70; x <= 84; x += 5) b += R(x, 30, 3, 11, '#6cc0f5', 1);
    return '<g' + rot(-35, 50, 50) + '>' + R(10, 44, 60, 12, '#7fdcb8', 6) + R(66, 40, 22, 20, '#bfa6ff', 4) + b + C(76, 28, 4, W, ' stroke="#d4e6f5"') + '</g>';
  };
  I.ball = function () {
    return C(50, 52, 34, '#ff9ebb') + E(50, 52, 12, 34, '#6cc0f5') + E(50, 52, 34, 10, '#ffd95e') + C(50, 52, 8, W) + shine(34, 36, 5, 9, 40);
  };
  I.doll = function () {
    return C(30, 36, 8, '#7a4a2b') + C(70, 36, 8, '#7a4a2b') + C(50, 28, 20, '#7a4a2b') + E(32, 62, 5, 13, SKIN, rot(14, 32, 62)) + E(68, 62, 5, 13, SKIN, rot(-14, 68, 62)) +
      P('M36 50 L64 50 L78 88 L22 88Z', '#ffb3cc') + C(50, 36, 15, SKIN) + P('M35 32 Q50 14 65 32 Q50 26 35 32Z', '#7a4a2b') + eyes(44, 56, 38, 2.4) + smile(50, 43, 4) + R(42, 88, 6, 8, SKIN, 2) + R(54, 88, 6, 8, SKIN, 2);
  };
  I.car = function () {
    return R(8, 48, 84, 26, '#ff6b8b', 10) + P('M26 48 L36 26 L66 26 L78 48Z', '#ff6b8b') + P('M32 46 L40 30 L50 30 L50 46Z', '#bfe6ff') + P('M54 46 L54 30 L64 30 L72 46Z', '#bfe6ff') +
      C(30, 76, 11, K) + C(70, 76, 11, K) + C(30, 76, 5, '#c9c3d6') + C(70, 76, 5, '#c9c3d6') + C(88, 58, 4, '#ffe066');
  };
  I.blocks = function () {
    return R(14, 56, 34, 34, '#ff9ebb', 4) + R(52, 56, 34, 34, '#6cc0f5', 4) + R(33, 22, 34, 34, '#ffd95e', 4) + C(31, 73, 6, W) + C(69, 73, 6, W) + C(50, 39, 6, W);
  };
  I.balloon = function (c) {
    c = c || '#ff6b8b';
    return E(50, 38, 24, 30, c) + P('M44 66 L50 72 L56 66Z', c) + S('M50 72 Q42 82 50 94', '#8d7a9a', 2) + shine(40, 28, 5, 9, 15);
  };

  /* ---------------- body ---------------- */
  function face(ring) {
    var rings = {
      eye: [36, 44, 12], nose: [50, 56, 10], mouth: [50, 72, 14], ear: [13, 52, 11]
    };
    var r = rings[ring];
    return E(13, 52, 7, 11, '#ffcaa8') + E(87, 52, 7, 11, '#ffcaa8') + C(50, 50, 36, SKIN) + P('M16 44 Q22 12 50 12 Q78 12 84 44 Q66 28 50 30 Q34 28 16 44Z', '#7a4a2b') +
      eyes(36, 64, 44, 4.5) + C(50, 56, 3.5, '#f4a98c') + S('M40 68 Q50 80 60 68', '#d64a6b', 3) + cheeks(26, 74, 62) +
      C(r[0], r[1], r[2], 'none', ' stroke="#ff4d8d" stroke-width="3.5" stroke-dasharray="7 5"');
  }
  I.eye = function () { return face('eye'); };
  I.nose = function () { return face('nose'); };
  I.mouth = function () { return face('mouth'); };
  I.ear = function () { return face('ear'); };
  I.hand = function () {
    return E(34, 38, 6.5, 18, SKIN, rot(-8, 34, 38)) + E(46, 30, 6.5, 21, SKIN) + E(58, 30, 6.5, 21, SKIN) + E(70, 38, 6.5, 18, SKIN, rot(10, 70, 38)) +
      E(22, 62, 6.5, 15, SKIN, rot(-50, 22, 62)) + E(50, 66, 26, 24, SKIN) + S('M44 70 Q50 76 56 70', '#e9b896', 2.5);
  };
  I.foot = function () {
    return P('M34 22 Q50 14 60 28 Q68 50 64 74 Q60 92 44 92 Q26 92 26 74 Q26 46 34 22Z', SKIN) + C(34, 14, 6, SKIN) + C(46, 10, 5.5, SKIN) + C(57, 14, 5, SKIN) + C(65, 22, 4.5, SKIN) + C(24, 24, 5.5, SKIN) + S('M40 70 Q46 78 52 70', '#e9b896', 2.5);
  };

  /* ---------------- nature ---------------- */
  function petals(n, cx, cy, rx, ry, dist, col) {
    var s = '';
    for (var i = 0; i < n; i++) { var a = (360 / n) * i; s += E(cx, cy - dist, rx, ry, col, rot(a, cx, cy)); }
    return s;
  }
  I.flower = function (c) {
    return S('M50 52 L50 95', '#5fcf80', 5) + leaf(50, 82) + P('M50 76 Q32 66 24 74 Q34 86 50 76Z', '#7ed56f') + petals(8, 50, 38, 9, 14, 18, c || '#ff9ebb') + C(50, 38, 11, '#ffd95e') + C(47, 35, 2, W, ' opacity=".7"');
  };
  I.sunflower = function () { return S('M50 52 L50 95', '#5fcf80', 5) + leaf(50, 84) + petals(12, 50, 38, 7, 15, 19, '#ffd43b') + C(50, 38, 14, '#8d5a3b') + C(46, 34, 2, '#b98058') + C(55, 40, 2, '#b98058') + C(48, 44, 2, '#b98058'); };
  I.tulip = function () {
    return S('M50 56 L50 95', '#5fcf80', 5) + P('M50 80 Q30 74 26 56 Q42 62 50 80Z', '#7ed56f') + P('M30 22 Q30 56 50 60 Q70 56 70 22 L58 34 L50 18 L42 34Z', '#ff7aa8') + P('M42 34 L50 18 L58 34 Q50 52 42 34Z', '#ff9ec0');
  };
  I.rose = function () {
    return S('M50 58 L50 95', '#5fcf80', 5) + leaf(50, 84) + C(50, 38, 24, '#e0405a') + S('M50 38 Q60 30 54 22 Q42 18 38 30 Q38 46 56 48', '#b82640', 3) + P('M30 52 Q38 62 50 58 Q42 66 30 52Z', '#7ed56f');
  };
  I.butterfly = function () {
    return E(30, 38, 24, 20, '#ff9ed2', rot(-20, 30, 38)) + E(70, 38, 24, 20, '#ff9ed2', rot(20, 70, 38)) + E(36, 66, 16, 15, '#bfa6ff', rot(20, 36, 66)) + E(64, 66, 16, 15, '#bfa6ff', rot(-20, 64, 66)) +
      C(28, 34, 7, W, ' opacity=".55"') + C(72, 34, 7, W, ' opacity=".55"') + R(46, 28, 8, 48, '#6b4f7a', 4) + C(50, 28, 7, '#6b4f7a') + S('M48 24 Q42 10 34 8 M52 24 Q58 10 66 8', K, 2.5);
  };
  I.tree = function () {
    return R(43, 54, 14, 40, '#a0693d', 4) + C(50, 34, 28, '#6fcf8f') + C(30, 48, 18, '#6fcf8f') + C(70, 48, 18, '#6fcf8f') + C(40, 30, 4, '#ff6b6b') + C(62, 42, 4, '#ff6b6b') + C(34, 50, 4, '#ff6b6b') + C(52, 22, 4, '#ff6b6b');
  };
  I.bee = function () {
    return E(40, 34, 12, 17, '#d6f0ff', rot(-20, 40, 34) + ' opacity=".9"') + E(62, 34, 12, 17, '#d6f0ff', rot(20, 62, 34) + ' opacity=".9"') + E(50, 58, 27, 21, '#ffd95e') +
      S('M40 42 L40 72 M52 38 L52 76 M64 42 L64 72', K, 6) + C(74, 54, 3.4, K) + C(75, 53, 1.1, W) + P('M23 58 L12 62 L23 66Z', K) + S('M70 38 Q72 28 78 26', K, 2) + smile(70, 64, 4);
  };
  I.ladybug = function () {
    return E(50, 58, 30, 28, '#ff5c5c') + P('M34 38 Q50 14 66 38Z', K) + S('M50 36 L50 86', K, 2.5) + C(38, 56, 5, K) + C(62, 56, 5, K) + C(40, 74, 4, K) + C(60, 74, 4, K) + C(44, 30, 2.4, W) + C(56, 30, 2.4, W) + S('M44 20 Q40 10 34 8 M56 20 Q60 10 66 8', K, 2.2);
  };
  I.rainbow = function () {
    var cols = ['#ff6b6b', '#ffa94d', '#ffe066', '#7ed56f', '#6cc0f5', '#a78bfa'], s = '';
    cols.forEach(function (col, i) { var r = 42 - i * 6; s += S('M' + (50 - r) + ' 74 A' + r + ' ' + r + ' 0 0 1 ' + (50 + r) + ' 74', col, 6); });
    return s + C(14, 76, 9, W, OUT) + C(26, 78, 8, W, OUT) + C(86, 76, 9, W, OUT) + C(74, 78, 8, W, OUT);
  };
  I.sun = function () {
    var r = '';
    for (var i = 0; i < 10; i++) r += S('M50 12 L50 22', '#ffb300', 5, rot(i * 36, 50, 50));
    return r + C(50, 50, 26, '#ffd95e') + eyes(42, 58, 48, 3.4) + smile(50, 56, 6) + cheeks(36, 64, 56);
  };
  I.cloud = function () {
    return C(34, 58, 18, '#f4faff', OUT) + C(54, 46, 22, '#f4faff', OUT) + C(72, 58, 16, '#f4faff', OUT) + R(30, 56, 52, 20, '#f4faff', 10) + eyes(44, 62, 58, 3) + smile(53, 65, 5) + cheeks(38, 68, 66);
  };
  I.moon = function () { return P('M64 10 A40 40 0 1 0 90 64 A32 32 0 0 1 64 10Z', '#ffd95e') + C(70, 76, 3, '#ffd95e') + C(84, 32, 3.5, '#ffd95e'); };
  var STAR = 'M50 8 L61 36 L92 38 L68 58 L76 88 L50 72 L24 88 L32 58 L8 38 L39 36Z';
  I.star = function () { return P(STAR, '#ffd95e', ' stroke="#ffc233" stroke-width="3" stroke-linejoin="round"') + eyes(42, 58, 52, 3.2) + smile(50, 60, 5); };
  I.gift = function () {
    return R(18, 42, 64, 46, '#bfa6ff', 5) + R(14, 32, 72, 16, '#a78bfa', 4) + R(45, 32, 10, 56, '#ff9ebb') + E(38, 24, 13, 8, '#ff9ebb', rot(-25, 38, 24)) + E(62, 24, 13, 8, '#ff9ebb', rot(25, 62, 24)) + C(50, 28, 5, '#ff7aa8');
  };
  I.crown = function () {
    return P('M14 70 L14 34 L34 52 L50 26 L66 52 L86 34 L86 70Z', '#ffd95e') + R(14, 70, 72, 13, '#ffc233', 3) + C(14, 34, 5, '#ff6b8b') + C(50, 26, 5, '#6cc0f5') + C(86, 34, 5, '#ff6b8b') + C(32, 77, 3, '#ff6b8b') + C(50, 77, 3, '#6cc0f5') + C(68, 77, 3, '#ff6b8b');
  };
  I.umbrella = function () {
    return S('M50 54 L50 82 Q50 94 38 90', '#8d5a3b', 4.5) + P('M8 54 Q8 14 50 14 Q92 14 92 54 Q80 46 70 54 Q60 46 50 54 Q40 46 30 54 Q20 46 8 54Z', '#ff9ebb') + S('M50 14 L50 52 M28 20 Q24 38 30 52 M72 20 Q76 38 70 52', W, 2.5, ' opacity=".7"');
  };
  I.kite = function () {
    return P('M50 6 L80 38 L50 78 L20 38Z', '#6cc0f5') + P('M50 6 L80 38 L50 38Z', '#ff9ebb') + S('M50 6 L50 78 M20 38 L80 38', W, 1.6) + S('M50 78 Q36 86 50 90 Q64 94 54 98', '#8d7a9a', 2) + C(42, 88, 4, '#ffd95e') + C(60, 94, 4, '#ff9ebb');
  };
  I.nest = function () {
    return E(50, 64, 36, 20, '#7a4a2b') + E(38, 54, 9, 12, '#e8f6ff') + E(62, 54, 9, 12, '#e8f6ff') + E(50, 48, 9, 12, '#e8f6ff') + P('M14 62 Q50 92 86 62 Q86 78 50 86 Q14 78 14 62Z', '#a0693d') + S('M24 70 Q50 84 76 70', '#7a4a2b', 2.5);
  };
  I.hat = function () {
    return E(50, 66, 44, 14, '#ffd95e') + P('M26 66 Q26 24 50 24 Q74 24 74 66Z', '#ffd95e') + R(26, 54, 48, 9, '#ff9ebb') + C(66, 52, 6, '#ffc2d9') + C(66, 52, 2.5, '#ffd95e');
  };
  I.vase = function () {
    return S('M50 42 L50 14 M44 42 L34 20 M56 42 L66 20', '#5fcf80', 3) + C(50, 10, 8, '#ff9ebb') + C(34, 17, 7, '#ffd95e') + C(66, 17, 7, '#bfa6ff') + P('M36 40 Q20 60 34 88 L66 88 Q80 60 64 40Z', '#9ad8ff') + shine(38, 62, 3, 10, 10);
  };
  I.xylophone = function () {
    var cols = ['#ff6b6b', '#ffa94d', '#ffe066', '#7ed56f', '#6cc0f5', '#a78bfa'], s = '';
    cols.forEach(function (col, i) { s += R(10 + i * 14, 18 + i * 5, 11, 66 - i * 9, col, 4); });
    return R(6, 30, 88, 4, '#c8a27a', 2) + R(6, 70, 88, 4, '#c8a27a', 2) + s;
  };
  I.yoyo = function () {
    return S('M50 2 L50 28', '#8d7a9a', 2.5) + C(50, 52, 24, '#ff6b8b') + C(50, 52, 13, '#ffd95e') + C(50, 52, 4.5, W) + shine(38, 40, 4, 8, 30);
  };
  I.plane = function () {
    return P('M14 56 L6 34 L20 38 L28 56Z', '#ff9ebb') + P('M40 56 L24 86 L42 86 L64 56Z', '#9ad8ff') + P('M40 56 L24 26 L42 26 L64 56Z', '#9ad8ff') +
      E(48, 56, 38, 13, '#f4faff', OUT) + C(60, 54, 3.6, '#6cc0f5') + C(70, 54, 3.6, '#6cc0f5') + C(80, 56, 3.6, '#6cc0f5');
  };
  I.envelope = function () {
    return R(10, 26, 80, 54, '#fff3d6', 6, ' stroke="#e6c27a" stroke-width="2"') + S('M12 30 L50 58 L88 30', '#e6c27a', 3) + P('M50 52 L44 46 Q43 42 46.5 42 Q50 42 50 45 Q50 42 53.5 42 Q57 42 56 46Z', '#ff7aa8', ' transform="translate(0 8)"');
  };
  I.book = function () {
    return R(18, 14, 64, 74, '#bfa6ff', 6) + R(18, 14, 11, 74, '#a78bfa', 4) + R(38, 28, 36, 28, '#fff3d6', 4) + P('M56 33 L59 41 L67 42 L61 47 L63 55 L56 51 L49 55 L51 47 L45 42 L53 41Z', '#ffd95e') + R(26, 84, 54, 4, W, 2);
  };
  I.heart = function (c) {
    return P('M50 88 C10 56 6 28 28 20 C40 16 50 26 50 34 C50 26 60 16 72 20 C94 28 90 56 50 88Z', c || '#ff7aa8') + shine(30, 34, 4, 7, 30);
  };
  I.puzzle = function () { return R(14, 14, 72, 72, '#a78bfa', 8) + C(50, 14, 11, '#a78bfa') + C(86, 50, 11, '#a78bfa') + C(14, 50, 11, '#fff3d6') + C(50, 86, 11, '#fff3d6') + shine(32, 32, 5, 9, 30); };

  /* ---------------- shapes (colour-able) ---------------- */
  I.sh_circle = function (c) { return C(50, 50, 38, c || '#ff9ebb'); };
  I.sh_square = function (c) { return R(14, 14, 72, 72, c || '#6cc0f5', 10); };
  I.sh_triangle = function (c) { return P('M50 12 L90 84 L10 84Z', c || '#ffd95e', ' stroke="' + (c || '#ffd95e') + '" stroke-width="8" stroke-linejoin="round"'); };
  I.sh_star = function (c) { return P(STAR, c || '#7ed56f', ' stroke="' + (c || '#7ed56f') + '" stroke-width="6" stroke-linejoin="round"'); };
  I.sh_heart = function (c) { return I.heart(c || '#bfa6ff'); };

  /* ---------------- registry ---------------- */
  var VB = {};
  T.artRegistry = I;
  T.art = {
    names: function () { return Object.keys(I); },
    has: function (n) { return !!I[n]; },
    register: function (name, fn, viewBox) { I[name] = fn; if (viewBox) VB[name] = viewBox; },
    vb: function (n) { return VB[n] || '0 0 100 100'; },
    inner: function (name, c) { var f = I[name]; return f ? f(c) : C(50, 50, 30, '#ddd') + '<text x="50" y="60" text-anchor="middle" font-size="30">?</text>'; },
    svg: function (name, opts) {
      opts = opts || {};
      return '<svg class="art' + (opts.cls ? ' ' + opts.cls : '') + '" viewBox="' + this.vb(name) + '" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false">' + this.inner(name, opts.c) + '</svg>';
    },
    node: function (name, cls, opts) {
      var d = document.createElement('span');
      d.className = 'art-wrap' + (cls ? ' ' + cls : '');
      d.innerHTML = this.svg(name, opts);
      return d;
    },
    /** n copies of an icon in a row (counting game) */
    multi: function (name, n) {
      var s = '', i;
      for (i = 0; i < n; i++) s += '<svg x="' + (i * 100) + '" y="0" width="100" height="100" viewBox="0 0 100 100">' + this.inner(name) + '</svg>';
      return '<svg class="art" viewBox="0 0 ' + (n * 100) + ' 100" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' + s + '</svg>';
    }
  };
  T.art.helpers = { C: C, E: E, R: R, P: P, S: S, eyes: eyes, cheeks: cheeks, smile: smile, rot: rot, K: K, W: W, SKIN: SKIN };
})();
