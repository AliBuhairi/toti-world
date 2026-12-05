/* Original mascots: Talia (cartoon girl) and Mimi (kitten). Both are drawn in code and registered as icons so they can appear in stories. */
(function () {
  var T = window.TALIA, H = T.art.helpers;
  var C = H.C, E = H.E, R = H.R, P = H.P, S = H.S, K = H.K, W = H.W, rot = H.rot;
  var SKIN = '#ffdcc2', HAIR = '#7a4a2b';

  function bow(x, y) { return P('M' + (x - 10) + ' ' + (y - 6) + ' L' + x + ' ' + y + ' L' + (x - 10) + ' ' + (y + 6) + 'Z', '#ff7aa8') + P('M' + (x + 10) + ' ' + (y - 6) + ' L' + x + ' ' + y + ' L' + (x + 10) + ' ' + (y + 6) + 'Z', '#ff7aa8') + C(x, y, 3.5, '#ff5c8f'); }

  /** pose: 'wave' | 'idle' | 'cheer' */
  function talia(pose) {
    var arm;
    if (pose === 'wave') arm = '<g class="m-wave" style="transform-origin:90px 104px">' + E(100, 90, 6, 17, SKIN, rot(22, 100, 90)) + C(105, 74, 7, SKIN) + '</g>';
    else if (pose === 'cheer') arm = '<g class="m-cheer">' + E(100, 90, 6, 17, SKIN, rot(35, 100, 90)) + C(108, 76, 7, SKIN) + E(20, 90, 6, 17, SKIN, rot(-35, 20, 90)) + C(12, 76, 7, SKIN) + '</g>';
    else arm = E(94, 118, 6, 17, SKIN, rot(-12, 94, 118));
    return C(20, 62, 16, HAIR) + C(100, 62, 16, HAIR) + bow(22, 42) + bow(98, 42) + C(60, 54, 42, HAIR) +
      R(53, 86, 14, 14, SKIN, 4) + E(26, 118, 6, 17, SKIN, pose === 'cheer' ? '' : rot(12, 26, 118)) +
      P('M34 100 Q60 90 86 100 L102 152 L18 152Z', '#c8b6ff') + C(40, 128, 3.5, W) + C(60, 138, 3.5, W) + C(80, 126, 3.5, W) + C(50, 116, 3.5, W) + C(72, 112, 3.5, W) + bow(60, 104) +
      R(44, 152, 9, 14, SKIN, 3) + R(67, 152, 9, 14, SKIN, 3) + E(48, 168, 10, 5, '#ff7aa8') + E(72, 168, 10, 5, '#ff7aa8') + arm +
      C(60, 58, 35, SKIN) + P('M25 54 Q28 16 60 16 Q92 16 95 54 Q80 34 60 38 Q40 34 25 54Z', HAIR) +
      E(46, 62, 5, 6.5, K) + E(74, 62, 5, 6.5, K) + C(48, 60, 2, W) + C(76, 60, 2, W) + S('M40 53 Q46 50 52 53 M68 53 Q74 50 80 53', HAIR, 2.2) +
      E(38, 73, 7, 4.5, '#ffb3c7', ' opacity=".75"') + E(82, 73, 7, 4.5, '#ffb3c7', ' opacity=".75"') + P('M51 75 Q60 91 69 75Z', '#d64a6b') + E(60, 82, 5, 2.6, '#ff8fa8');
  }
  T.art.register('talia', function () { return talia('idle'); }, '0 0 120 172');
  T.art.register('talia_wave', function () { return talia('wave'); }, '0 0 120 172');
  T.art.register('talia_cheer', function () { return talia('cheer'); }, '0 0 120 172');

  function mimi(sleep) {
    var head = '<g transform="translate(14 -2) scale(.72)">' + T.artRegistry.cat('#ffcf9e') + '</g>';
    if (sleep) head = '<g transform="translate(14 -2) scale(.72)">' + T.artRegistry.cat('#ffcf9e').replace(/<circle cx="(38|62)" cy="52" r="4.5" fill="#4b3a57"\/>/g, '') + S('M32 52 Q38 56 44 52 M56 52 Q62 56 68 52', K, 2.6) + '</g>';
    return S('M72 86 Q98 84 92 56', '#ffcf9e', 9) + E(50, 80, 26, 18, '#ffcf9e') + E(50, 85, 14, 11, '#fff3d6') + E(36, 96, 9, 5, '#ffcf9e') + E(64, 96, 9, 5, '#ffcf9e') + head +
      P('M40 64 L50 70 L40 76Z', '#ff7aa8') + P('M60 64 L50 70 L60 76Z', '#ff7aa8') + C(50, 70, 3.5, '#ff5c8f') + C(50, 77, 3, '#ffd95e');
  }
  T.art.register('mimi', function () { return mimi(false); });
  T.art.register('mimi_sleep', function () { return mimi(true); });
})();
