/* Automatic updates (only when the app is served over http/https, e.g. hosted for the TV).
 * 1. A service worker keeps a copy for offline use and always asks the network first, so new files win.
 * 2. version.json is checked at start and every 30 minutes. When a newer build exists, the app reloads itself
 *    the next time it is on the home screen (never in the middle of a story or game).
 * Nothing here talks to anything except the app's own origin. */
(function () {
  var T = window.TALIA;
  var http = /^https?:$/.test(location.protocol);
  var pending = false, running = T.store.get('build', null);

  function reloadWhenIdle() {
    pending = true;
    var tick = function () {
      if (T.router && T.router.currentName() === 'home') { location.reload(); return; }
      setTimeout(tick, 15000);
    };
    tick();
  }

  function check() {
    if (!http || pending) return;
    try {
      var x = new XMLHttpRequest();
      x.open('GET', 'version.json?t=' + Date.now(), true);
      x.onload = function () {
        try {
          var v = JSON.parse(x.responseText);
          T.buildInfo = v;
          if (!running) { running = v.build; T.store.set('build', v.build); return; }
          if (v.build !== running) { T.store.set('build', v.build); reloadWhenIdle(); }
        } catch (e) {}
      };
      x.send();
    } catch (e) {}
  }

  T.update = { check: check };
  if (!http) return;
  if ('serviceWorker' in navigator) {
    try { navigator.serviceWorker.register('sw.js').then(function (reg) { setInterval(function () { try { reg.update(); } catch (e) {} }, 30 * 60 * 1000); }, function () {}); } catch (e) {}
  }
  setTimeout(check, 3000);
  setInterval(check, 30 * 60 * 1000);
})();
