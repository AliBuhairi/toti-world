/* Keyboard + TV remote (directional) navigation. Pointer (Magic Remote / touch / mouse) works through normal clicks. */
(function () {
  var T = window.TALIA;
  var KEYS = { 37: 'left', 38: 'up', 39: 'right', 40: 'down' };
  var BACK = { 461: 1, 27: 1, 8: 1, 10009: 1 };   // webOS Back, Esc, Backspace, Tizen Back

  function root() { return T.nav.scope || document.getElementById('app'); }

  function visible(el) {
    var r = el.getBoundingClientRect();
    if (r.width < 2 || r.height < 2) return false;
    var cs = window.getComputedStyle(el);
    return cs.visibility !== 'hidden' && cs.display !== 'none';
  }

  function list() {
    var nodes = root().querySelectorAll('button:not([disabled]), [tabindex="0"]');
    return Array.prototype.slice.call(nodes).filter(visible);
  }

  function findNext(from, dir) {
    var r = from.getBoundingClientRect();
    var cx = r.left + r.width / 2, cy = r.top + r.height / 2;
    var best = null, bs = 1e12;
    list().forEach(function (el) {
      if (el === from) return;
      var q = el.getBoundingClientRect();
      var dx = q.left + q.width / 2 - cx, dy = q.top + q.height / 2 - cy;
      var prim, sec;
      if (dir === 'left') { if (dx > -2) return; prim = -dx; sec = Math.abs(dy); }
      else if (dir === 'right') { if (dx < 2) return; prim = dx; sec = Math.abs(dy); }
      else if (dir === 'up') { if (dy > -2) return; prim = -dy; sec = Math.abs(dx); }
      else { if (dy < 2) return; prim = dy; sec = Math.abs(dx); }
      var score = prim + sec * 2.4;
      if (score < bs) { bs = score; best = el; }
    });
    return best;
  }

  T.nav = {
    scope: null,
    usingKeys: false,
    list: list,
    focusFirst: function () {
      var el = root().querySelector('[data-autofocus]');
      if (!el || !visible(el)) el = list()[0];
      if (el) el.focus();
    },
    init: function () {
      document.addEventListener('keydown', function (e) {
        var dir = KEYS[e.keyCode];
        var back = BACK[e.keyCode] || e.key === 'GoBack' || e.key === 'BrowserBack';
        if (dir || e.keyCode === 13 || e.keyCode === 9) { T.nav.usingKeys = true; document.body.classList.add('keys'); }
        if (dir) {
          var cur = document.activeElement;
          if (!cur || cur === document.body || !root().contains(cur)) { T.nav.focusFirst(); e.preventDefault(); return; }
          var nx = findNext(cur, dir);
          if (nx) { nx.focus(); try { nx.scrollIntoView({ block: 'nearest', inline: 'nearest' }); } catch (x) {} }
          e.preventDefault();
        } else if (back) {
          if (T.router.handleBack()) e.preventDefault();
        }
      }, true);
      var off = function () { T.nav.usingKeys = false; document.body.classList.remove('keys'); };
      document.addEventListener('mousedown', off, true);
      document.addEventListener('touchstart', off, true);
    }
  };
})();
