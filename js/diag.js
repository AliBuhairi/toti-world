/* On-screen diagnostics for the packaged TV app.
 * If a script never runs, the status line in index.html stays visible and says so.
 * If a script throws, the real error is printed on the TV instead of a blank screen. */
(function () {
  function el() {
    var d = document.getElementById('boot-status');
    if (!d) {
      d = document.createElement('div');
      d.id = 'boot-status';
      d.style.cssText = 'position:fixed;top:0;left:0;right:0;padding:.8rem;font:600 1.6rem/1.4 sans-serif;color:#7a4a2b;background:#ffe9c7;text-align:center;z-index:9999;word-break:break-word';
      document.body.appendChild(d);
    }
    return d;
  }
  function show(msg) {
    var d = el();
    d.style.color = '#8b0000';
    d.style.background = '#ffdede';
    d.textContent = msg;
  }
  window.addEventListener('error', function (e) {
    var where = (e.filename || '').split('/').slice(-2).join('/');
    show('ERROR: ' + (e.message || 'unknown') + (where ? '  @ ' + where + ':' + (e.lineno || 0) : ''));
  });
  window.addEventListener('unhandledrejection', function (e) {
    var r = e && e.reason;
    show('PROMISE ERROR: ' + ((r && r.message) ? r.message : String(r)));
  });
  window.TOTI_BOOT = function () {
    var d = document.getElementById('boot-status');
    if (d && d.parentNode) d.parentNode.removeChild(d);
  };
})();
